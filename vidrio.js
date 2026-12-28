// Portada de vidrio: una losa de navegación y un panel partido en cuatro vidrios
// gruesos (resultado, eléctrico, naftero y gráfico),
// con el contenido impreso encima. Módulo ES, depende solo de three (import map).
//
//   const v = await crearVidrio(contenedor, datos, { alCuenta, alFuentes, alEstado, alKm, alMoneda, alElegir });
//   v.actualizar(datos); await v.romper(); await v.armar(); v.destruir();
//   const b = crearVolver(contenedor, { alVolver }); b.mostrar(); b.ocultar(); b.destruir();
//
// Convención: 1 unidad de three = 1 px CSS en z = 0. El diseño se calcula en px «de bloque»
// (origen arriba a la izquierda, y hacia abajo) y recién al construir la geometría se da vuelta la y.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const EV = '#8c7bff', NA = '#e87a38', FONDO = '#050507';
const FUENTE = '"Inter Variable", Inter, system-ui, sans-serif';
const PASOS = 6;            // segmentos de cada esquina redondeada
const BISEL = 3;            // segmentos del bisel
const PUNTOS = 61;          // muestras de cada línea del gráfico
const rad = g => g * Math.PI / 180;
const acotar = (v, a, b) => Math.min(b, Math.max(a, v));
const mezcla = (a, b, t) => a + (b - a) * t;
const suave = t => t * t * (3 - 2 * t);
const atrasElastico = t => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2; // ease-out-back contenido

/* ───────────────────────── Pieza de vidrio ───────────────────────── */

// Material de vidrio ahumado. `luz` son los uniforms del glow del cursor (null = sin glow).
function crearMaterial(entorno, iridiscencia, luz) {
  const m = new THREE.MeshPhysicalMaterial({
    color: '#17171b', roughness: .36, clearcoat: .7, clearcoatRoughness: .12, specularIntensity: .7, specularColor: '#eadcff',
    iridescence: iridiscencia, iridescenceIOR: 1.3, iridescenceThicknessRange: [250, 650],
    envMap: entorno, envMapIntensity: ENTORNO,
  });
  // Filo: el bisel (normal local entre la cara y el canto) atrapa la luz clave, más arriba a la izquierda.
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, luz || { uPuntero: { value: new THREE.Vector3() }, uGlow: { value: 0 }, uRadio: { value: 1 } });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMundo, vNLocal, vNMundo;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vMundo = (modelMatrix * vec4(transformed, 1.)).xyz;
        vNLocal = normal; vNMundo = mat3(modelMatrix) * normal;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMundo, vNLocal, vNMundo;\nuniform vec3 uPuntero;\nuniform float uGlow, uRadio;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float dGlow = distance(vMundo, uPuntero) / uRadio, luzGlow = uGlow * exp(-1.6 * dGlow * dGlow);
        totalEmissiveRadiance += vec3(.42, .37, .62) * .16 * luzGlow;
        float zN = abs(normalize(vNLocal).z), filo = smoothstep(.02, .45, zN) * (1. - smoothstep(.8, .995, zN));
        vec3 nM = normalize(vNMundo);
        float clave = .10 + .75 * pow(max(0., dot(nM, normalize(vec3(-.5, .8, .35)))), 2.) + .28 * pow(max(0., dot(nM, normalize(vec3(.8, -.5, .4)))), 3.);
        totalEmissiveRadiance += mix(vec3(.80, .86, 1.), vec3(.74, .66, 1.), luzGlow) * filo * (clave + .5 * luzGlow);`)
      // en la cara, los reflejos fuertes se comprimen: el texto claro impreso nunca queda sobre blanco
      .replace('#include <opaque_fragment>', `float lumR = max(1e-4, dot(outgoingLight, vec3(.2126, .7152, .0722)));
        outgoingLight *= mix(1., .085 * (1. - exp(-lumR / .085)) / lumR, smoothstep(.9, .999, zN));
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'vidrio';
  return m;
}
const ENTORNO = .42;

// Material de la impresión: el canvas llega con alfa premultiplicado y sale tal cual (sin tone mapping).
function crearTinta(textura) {
  return new THREE.ShaderMaterial({
    uniforms: { mapa: { value: textura } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform sampler2D mapa; varying vec2 vUv; void main(){ gl_FragColor = texture2D(mapa, vUv); }',
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
}

function crearTextura(canvas, gl) {
  const t = new THREE.CanvasTexture(canvas);
  t.premultiplyAlpha = true; t.generateMipmaps = false;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
  return t;
}

// Prisma de polígono redondeado y biselado (equivale a ExtrudeGeometry con esos parámetros, pero
// escribe siempre sobre los mismos buffers: reconstruirlo 45 veces por segundo no genera basura).
class Pieza {
  constructor(esquinas, material, tinta) {
    this.n = esquinas * (PASOS + 1);
    const n = this.n, anillos = (BISEL + 1) * 2;
    this.anillos = anillos;
    this.contorno = new Float32Array(n * 4);           // x, y, normal x, normal y
    this.pos = new Float32Array((anillos * n + 2) * 3);
    this.nor = new Float32Array(this.pos.length);
    this.tpos = new Float32Array((n + 1) * 3);
    this.uv = new Float32Array((n + 1) * 2);
    const ind = [], tind = [], frente = anillos * n, dorso = frente + 1;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      ind.push(frente, j, i, dorso, (anillos - 1) * n + i, (anillos - 1) * n + j);
      for (let k = 0; k < anillos - 1; k++) {
        const a = k * n + i, b = k * n + j, c = a + n, d = b + n;
        ind.push(a, b, c, b, d, c);
      }
      tind.push(n, j, i);
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setIndex(ind);
    this.tgeo = new THREE.BufferGeometry();
    this.tgeo.setAttribute('position', new THREE.BufferAttribute(this.tpos, 3).setUsage(THREE.DynamicDrawUsage));
    this.tgeo.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    this.tgeo.setIndex(tind);
    this.material = material;
    this.malla = new THREE.Mesh(this.geo, material);
    this.texto = new THREE.Mesh(this.tgeo, tinta);
    this.malla.frustumCulled = this.texto.frustumCulled = false;
    this.texto.renderOrder = 2;
    this.grupo = new THREE.Group();
    this.grupo.add(this.malla, this.texto);
    this.cx = this.cy = 0; this.mx = this.my = 1;      // centro y semiejes, en px de bloque
    // resorte del hover: altura (0..1) y ladeos
    this.h = this.vh = this.ax = this.vax = this.ay = this.vay = 0;
    this.e = 0;                                         // 0 = en su lugar, 1 = afuera
  }

  // `pts`: [[x, y]…] en px de bloque, sentido horario en pantalla. `f` = {sep, radio, bisel, prof, w, h}.
  construir(pts, f) {
    const m = pts.length, c = this.contorno, d = f.sep / 2;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, sx = 0, sy = 0;
    // 1. esquinas metidas media separación
    const q = this._q || (this._q = pts.map(() => [0, 0]));
    for (let i = 0; i < m; i++) {
      const a = pts[(i + m - 1) % m], b = pts[i], e = pts[(i + 1) % m];
      let ux = b[0] - a[0], uy = b[1] - a[1], vx = e[0] - b[0], vy = e[1] - b[1];
      const lu = Math.hypot(ux, uy) || 1, lv = Math.hypot(vx, vy) || 1;
      ux /= lu; uy /= lu; vx /= lv; vy /= lv;
      // hacia adentro (y para abajo, horario): (-dy, dx)
      const k = d / Math.max(.35, 1 + ux * vx + uy * vy);
      q[i][0] = b[0] + k * (-uy - vy); q[i][1] = b[1] + k * (ux + vx);
      sx += q[i][0]; sy += q[i][1];
    }
    this.cx = sx / m; this.cy = sy / m;
    // 2. contorno redondeado, ya en coordenadas locales con la y para arriba
    let o = 0;
    for (let i = 0; i < m; i++) {
      const a = q[(i + m - 1) % m], b = q[i], e = q[(i + 1) % m];
      let ux = b[0] - a[0], uy = b[1] - a[1], vx = e[0] - b[0], vy = e[1] - b[1];
      const lu = Math.hypot(ux, uy) || 1, lv = Math.hypot(vx, vy) || 1;
      ux /= lu; uy /= lu; vx /= lv; vy /= lv;
      const giro = Math.acos(acotar(ux * vx + uy * vy, -1, 1));
      const t = Math.min(f.radio * Math.tan(giro / 2), lu * .45, lv * .45);
      const w = Math.cos(giro / 2);                    // Bézier racional: arco de círculo exacto
      for (let k = 0; k <= PASOS; k++, o += 4) {
        const s = k / PASOS, p0 = (1 - s) ** 2, p1 = 2 * s * (1 - s) * w, p2 = s * s, den = p0 + p1 + p2;
        const x = b[0] + (p2 * vx - p0 * ux) * t / den, y = b[1] + (p2 * vy - p0 * uy) * t / den;
        let nx = mezcla(uy, vy, s), ny = mezcla(-ux, -vx, s);
        const ln = Math.hypot(nx, ny) || 1;
        c[o] = x - this.cx; c[o + 1] = this.cy - y; c[o + 2] = nx / ln; c[o + 3] = -ny / ln;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
    this.mx = (x1 - x0) / 2; this.my = (y1 - y0) / 2;
    // 3. anillos: bisel de adelante, canto, bisel de atrás
    const { pos, nor, tpos, uv, n } = this, b = f.bisel;
    let p = 0;
    for (let r = 0; r < this.anillos; r++) {
      const atras = r > BISEL, ang = (atras ? r - BISEL - 1 : r) / BISEL * Math.PI / 2;
      const sen = atras ? Math.cos(ang) : Math.sin(ang), cos = atras ? Math.sin(ang) : Math.cos(ang);
      const afuera = b * (sen - 1), z = atras ? -b - f.prof - b * cos : b * (cos - 1), nz = atras ? -cos : cos;
      for (let i = 0; i < n; i++, p += 3) {
        const j = i * 4;
        pos[p] = c[j] + c[j + 2] * afuera; pos[p + 1] = c[j + 1] + c[j + 3] * afuera; pos[p + 2] = z;
        nor[p] = c[j + 2] * sen; nor[p + 1] = c[j + 3] * sen; nor[p + 2] = nz;
        if (r === 0) {
          tpos[p] = pos[p]; tpos[p + 1] = pos[p + 1]; tpos[p + 2] = .35;
          uv[i * 2] = (pos[p] + this.cx) / f.w; uv[i * 2 + 1] = 1 - (this.cy - pos[p + 1]) / f.h;
        }
      }
    }
    pos[p] = pos[p + 1] = pos[p + 2] = 0; nor[p + 2] = 1;
    pos[p + 5] = -2 * b - f.prof; nor[p + 5] = -1;
    tpos[n * 3 + 2] = .35; uv[n * 2] = this.cx / f.w; uv[n * 2 + 1] = 1 - this.cy / f.h;
    for (const g of [this.geo.attributes.position, this.geo.attributes.normal, this.tgeo.attributes.position, this.tgeo.attributes.uv]) g.needsUpdate = true;
  }

  destruir() { this.grupo.removeFromParent(); this.geo.dispose(); this.tgeo.dispose(); this.material.dispose(); }
}

// Renderer, entorno de estudio y luz clave, compartido por la portada y la esquirla «Volver».
function crearEstudio(canvas, alfa) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: alfa, powerPreference: 'high-performance' });
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.setClearColor(FONDO, alfa ? 0 : 1);
  const pm = new THREE.PMREMGenerator(gl), sala = new RoomEnvironment();
  // Franjas de estudio al ras del vidrio: la cara no las refleja, los biseles sí (de ahí el filo brillante).
  const franjas = [[0, 9, 1, 13, 1.6, 26, '#eef2ff'], [-11, 1, 1, 1.2, 9, 15, '#dfe6ff'], [11, 0, 0, .9, 8, 8, '#cfc4ff'], [0, 7, -7, 9, 2, 8, '#d9dcff']].map(([x, y, z, a, b, i, col]) => {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
    f.position.set(x, y, z); f.lookAt(0, 0, 0); sala.add(f); return f;
  });
  const blanco = pm.fromScene(sala, .015);
  for (const f of franjas) { f.geometry.dispose(); f.material.dispose(); }
  sala.dispose?.(); pm.dispose();
  const escena = new THREE.Scene();
  const clave = new THREE.DirectionalLight('#dfe8ff', 1.5);
  clave.position.set(-.55, .8, .75); escena.add(clave);
  const camara = new THREE.PerspectiveCamera(30, 1, 10, 9000);
  return { gl, escena, camara, entorno: blanco.texture, cerrar() { blanco.dispose(); gl.dispose(); gl.forceContextLoss(); } };
}

function encuadrar(camara, w, h) {
  const z = h / 2 / Math.tan(rad(15));
  camara.aspect = w / h; camara.position.set(0, 0, z); camara.near = z * .08; camara.far = z * 5;
  camara.updateProjectionMatrix(); camara.updateMatrixWorld();
}

/* ───────────────────────── Tipografía en canvas ───────────────────────── */

const lienzoMedida = document.createElement('canvas').getContext('2d');
const conEspaciado = 'letterSpacing' in lienzoMedida;
const fuente = (tam, peso) => `${peso} ${tam}px ${FUENTE}`;
function medir(t, tam, peso, tr = 0) {
  lienzoMedida.font = fuente(tam, peso);
  if (conEspaciado) lienzoMedida.letterSpacing = '0px';
  return lienzoMedida.measureText(t).width + tr * tam * [...t].length;
}
function trazar(c, t, x, y, tam, peso, tr) {
  c.font = fuente(tam, peso);
  if (!tr) { if (conEspaciado) c.letterSpacing = '0px'; c.fillText(t, x, y); return; }
  if (conEspaciado) { c.letterSpacing = tr * tam + 'px'; c.fillText(t, x, y); return; }
  // navegador sin letterSpacing en canvas: letra por letra, respetando el kerning
  let antes = '';
  for (const l of t) { c.fillText(l, x + c.measureText(antes + l).width - c.measureText(l).width + tr * tam * [...antes].length, y); antes += l; }
}
// Corta en líneas; con `parejo` achica el ancho mientras no sume líneas (como text-wrap: balance).
function cortar(t, ancho, tam, peso, tr, parejo) {
  const palabras = String(t).split(/[ \n]+/);
  const hacer = w => {
    const ls = []; let l = '';
    for (const p of palabras) {
      const con = l ? l + ' ' + p : p;
      if (l && medir(con, tam, peso, tr) > w) { ls.push(l); l = p; } else l = con;
    }
    if (l) ls.push(l);
    return ls;
  };
  const base = hacer(ancho);
  if (!parejo || base.length < 2) return base;
  let a = ancho * .5, b = ancho;
  for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (hacer(m).length > base.length || hacer(m).some(l => medir(l, tam, peso, tr) > m)) a = m; else b = m; }
  return hacer(b);
}

/* ───────────────────────── Diseño ───────────────────────── */

const BLANCO = '#ededf1', SEC = 'rgba(255,255,255,.72)', TENUE = 'rgba(255,255,255,.66)';

// Devuelve todo lo que depende del tamaño y los datos: bloque, vértices, celdas, textos y gráfico.
function disenar(W, H, d) {
  const vertical = W / H < 1, chico = W < 600, dedo = vertical || matchMedia('(pointer: coarse)').matches;
  const mx = chico ? 16 : W * .055, my = chico ? 16 : H * .085;
  const w = W - 2 * mx, h = H - 2 * my, S = w / 1730;
  const doble = w < 620;                                   // navegación en dos renglones
  const sep = Math.max(14 * S, chico ? 4.5 : vertical ? 5.5 : 7);
  const navH = doble ? 96 : Math.max(h * .108, 56);
  const L = { W, H, w, h, S, vertical, sep, x: mx, y: my, items: [],
    forma: { sep, radio: Math.max(20 * S, 9), bisel: Math.max(2.6 * S, chico ? 1.8 : 2.2), prof: Math.max(13 * S, 7), w, h },
    nav: { x: 0, y: 0, w, h: navH }, panel: { x: 0, y: navH, w, h: h - navH } };
  const P = L.panel;

  // agrega un bloque de texto; devuelve la y de la última línea de base
  const texto = (id, lineas, x, y, tam, o = {}) => {
    if (!Array.isArray(lineas)) lineas = [lineas];
    const it = { id, tag: 'p', peso: 400, tr: 0, color: SEC, lh: 1.42, ali: 'i', ...o, x, y, tam };
    it.lineas = lineas.map((t, i) => {
      const an = medir(t, tam, it.peso, it.tr);
      return { t, w: an, x: it.ali === 'd' ? x - an : it.ali === 'c' ? x - an / 2 : x, y: y + i * tam * it.lh };
    });
    it.w = Math.max(...it.lineas.map(l => l.w)); it.izq = Math.min(...it.lineas.map(l => l.x));
    if (it.accion) {
      const alto = it.alto || (dedo ? 44 : 32), cy = (y - tam * .36 + it.lineas.at(-1).y - tam * .36) / 2, px = it.px ?? 8;
      it.caja = { x: it.izq - px, y: cy - alto / 2, w: it.w + 2 * px, h: alto };
    }
    L.items.push(it);
    return it.lineas.at(-1).y;
  };

  /* — Navegación — */
  const nt = acotar(19 * S, 14, 18), pn = chico ? 16 : Math.max(P.w * .03, 20);
  const fila1 = doble ? 27 : navH / 2, base = nt * .36;
  const marca = Math.round(nt * 1.15);
  L.marca = { x: pn, y: fila1 - marca / 2, l: marca };
  texto('marca', '¿Eléctrico o nafta?', pn + marca + 10, fila1 + base, nt, { capa: 'nav', peso: 600, color: BLANCO, tr: -.015 });
  let der = w - pn;
  for (const [m, t] of [['UYU', 'Pesos'], ['USD', 'Dólares']]) {
    const act = d.moneda === m;
    texto('mon-' + m, t, der, fila1 + base, nt - (doble ? 1 : 0), { capa: 'nav', tag: 'button', ali: 'd', peso: 500, color: act ? '#fff' : TENUE, activo: act, accion: ['moneda', m], alto: 42, px: doble ? 6 : 9, claro: true });
    der -= L.items.at(-1).w + (doble ? 14 : 22);
  }
  L.items.push(L.items.splice(-2, 1)[0]);               // orden de tabulación: Dólares, Pesos
  // km por mes: un renglón propio en el celular, al centro en pantallas anchas
  const kt = d.km + ' km por mes', ka = medir(d.kmLargo + ' km por mes', nt, 600), lado = doble ? 40 : Math.min(38, navH * .62), yk = doble ? 70 : fila1;
  const tk0 = ka + 2 * (lado + 14), kx = doble ? w / 2 - tk0 / 2 : acotar(w / 2 - tk0 / 2, pn + marca + 10 + medir('¿Eléctrico o nafta?', nt, 600) + 26, der - tk0 - 26);
  const redondo = (id, t, x, dir, voz, tope) => {
    texto(id, t, x + lado / 2, yk + (nt + 5) * .36, nt + 5, { capa: 'nav', tag: 'button', ali: 'c', peso: 500, color: tope ? 'rgba(255,255,255,.3)' : '#fff', accion: ['km', dir], voz, pastilla: { x, y: yk - lado / 2, w: lado, h: lado, r: lado / 2, fondo: 'rgba(255,255,255,.13)', fondoSobre: 'rgba(255,255,255,.3)' } });
    L.items.at(-1).caja = { x: x - 3, y: yk - 22, w: lado + 6, h: 44 };
  };
  redondo('km-menos', '−', kx, -1, 'Menos km por mes', d.kmTope < 0);
  texto('km-valor', kt, kx + tk0 / 2, yk + base, nt, { capa: 'nav', ali: 'c', peso: 600, color: '#fff' });
  redondo('km-mas', '+', kx + tk0 - lado, 1, 'Más km por mes', d.kmTope > 0);

  const Y = f => P.y + f * P.h, X = f => f * w;
  // Tarjeta de un auto: nombre, precio y «Cambiar» arriba; gasto por mes y reventa abajo
  let corto = false;                                       // en pantallas muy bajas se saca el renglón de la reventa
  const medidas = (a, ancho, tn, ts, tg, junto = true) => {
    const sangria = tn * .56 + 8, ls = cortar(a.nombre, ancho - sangria, tn, 500, -.01), meta = a.edad ? `${a.precio}, ${a.edad}` : a.precio, fila = Math.max(ts * 2, 28);
    const aparte = medir(meta, ts, 400) + 14 + medir('Cambiar', ts, 500) > ancho, lm = aparte ? cortar(meta, ancho, ts, 400, 0) : [meta];
    while (tg > 16 && medir(a.mes, tg, 500, -.045) > ancho) tg -= .5;
    const lado = junto && medir(a.mes, tg, 500, -.045) + tg * .2 + medir('por mes', ts + 1, 400) <= ancho, lq = corto ? [] : cortar(a.queda, ancho, ts, 400, 0, true);
    const arriba = ls.length * tn * 1.2 + (lm.length + (aparte ? 1 : 0)) * ts * 1.6 + fila + ts * .9, abajo = tg * .8 + (lado ? 0 : ts * 1.6) + (corto ? 0 : ts * .5) + lq.length * ts * 1.42;
    return { ls, lm, aparte, fila, tg, lado, lq, arriba, abajo, alto: arriba + abajo };
  };
  const tarjeta = (cual, a, x, y0, y1, ancho, tn, ts, tg, junto) => {
    const f = medidas(a, ancho, tn, ts, tg, junto), r = tn * .28, y = y0 + tn * .86;
    let b = texto('nom-' + cual, f.ls, x + r * 2 + 8, y, tn, { peso: 500, color: BLANCO, tr: -.01, lh: 1.2, punto: { x: x + r, y: y - tn * .36, r, col: cual === 'ev' ? EV : NA } });
    b = texto('pre-' + cual, f.lm, x, b + ts * 1.7, ts, { lh: 1.5 });
    const e = L.items.at(-1);
    if (f.aparte) b += ts * 1.7;
    texto('cam-' + cual, 'Cambiar', f.aparte ? x : e.izq + e.w + 14, b, ts, { tag: 'button', peso: 500, color: '#cfc7ff', sub: true, accion: ['elegir', cual], alto: dedo ? 42 : 30, voz: `Cambiar ${a.nombre}` });
    // 0 km o usado
    const yf = b + ts * .9, op = a.soloUsado ? [['1', 'Solo usado']] : [['0', '0 km'], ['1', 'Usado']];
    let xo = x;
    for (const [v, t] of op) {
      const act = (v === '1') === a.usado, an = medir(t, ts, 600) + ts * 1.5;
      texto(`est-${cual}-${v}`, t, xo + an / 2, yf + f.fila / 2 + ts * .36, ts, { tag: a.soloUsado ? 'p' : 'button', ali: 'c', peso: 600, color: act ? '#0b0b0e' : 'rgba(255,255,255,.88)', elegido: act, voz: a.soloUsado ? undefined : `${a.nombre}: ${t}`,
        accion: a.soloUsado ? undefined : ['estado', cual, v === '1'], pastilla: { x: xo, y: yf, w: an, h: f.fila, r: 8, fondo: act ? '#e8e8ec' : 'rgba(255,255,255,.12)', fondoSobre: act ? '#fff' : 'rgba(255,255,255,.26)' } });
      if (!a.soloUsado) L.items.at(-1).caja = { x: xo, y: yf - 2, w: an, h: f.fila + (dedo ? 12 : 4) };
      xo += an + 6;
    }
    b = y1 - f.abajo + f.tg * .78;
    texto('mes-' + cual, a.mes, x - f.tg * .03, b, f.tg, { peso: 500, tr: -.045, color: BLANCO });
    const g = L.items.at(-1);
    if (!f.lado) b += ts * 1.6;
    texto('por-' + cual, 'por mes', f.lado ? g.izq + g.w + f.tg * .2 : x, b, ts + 1, { color: 'rgba(255,255,255,.88)' });
    if (f.lq.length) texto('que-' + cual, f.lq, x, b + ts * 1.85, ts, {});
  };
  const boton = (x, y, tam, alto, ancho) => {
    texto('cuenta', 'Hacer mi cuenta  →', x + ancho / 2, y + alto / 2 + tam * .36, tam, { tag: 'button', ali: 'c', peso: 600, tr: -.01, color: '#0b0b0e', voz: 'Hacer mi cuenta', accion: ['cuenta'], pastilla: { x, y, w: ancho, h: alto, r: Math.min(12, alto * .2) } });
    L.items.at(-1).caja = { x, y, w: ancho, h: alto };
  };
  const FU = 'De dónde salen los números →', AN = 'URUGUAY, DICIEMBRE DE 2026', vt = {};
  const v = (id, x, y, ax, ay) => { vt[id] = { x, y, ax, ay, i: Object.keys(vt).length }; };
  v('TL', 0, 0, 0, 0); v('TR', 1, 0, 0, 0); v('BR', 1, 1, 0, 0); v('BL', 0, 1, 0, 0);
  // Cuatro vidrios con una función cada uno: R resultado, V eléctrico, N naftero, G gráfico.
  // Los cortes separan esos bloques: ningún texto ni línea del gráfico los cruza.
  let G;

  if (!vertical) {
    v('tL', .39, 0, 1, 0); v('tM', .705, 0, 1, 0); v('J0', .37, .515, 1, 1); v('J1', .664, .5, 1, 1); v('rJ', 1, .483, 0, 1); v('bL', .35, 1, 1, 0);
    L.celdas = { R: 'TL tL J0 bL BL', V: 'tL tM J1 J0', N: 'tM TR rJ J1', G: 'J0 J1 rJ BR bL' };
    L.cortes = ['tL J0', 'J0 bL', 'tM J1', 'J0 J1', 'J1 rJ'];
    L.deriva = [.005, .006]; L.empuje = .007;
    const pad = Math.max(X(.024), 16), alto = Math.max(Math.min(P.h * .062, X(.03)), 13), m = pad * 1.15, sec = acotar(16 * S, 12.5, 18), nota = Math.max(12, 11 * S);
    // resultado
    const la = X(.35) - pad - m, fondo = P.y + P.h - alto * 1.2;
    let tr = .2; while (tr > 0 && medir(AN, nota, 500, tr) > la) tr -= .01;
    texto('ante', cortar(AN, la, nota, 500, tr), m, P.y + alto * 1.2 + nota * .8, nota, { tr, color: TENUE, peso: 500, lh: 1.4 });
    const yT = L.items.at(-1).lineas.at(-1).y + Math.max(P.h * .045, 12), ft = acotar(16 * S, 13, 18), bt = acotar(20 * S, 14, 22);
    const bh = Math.max(74 * S, 48), by = fondo - bh - ft * 2.4;             // el botón ocupa todo el ancho del vidrio
    let tam = Math.min(92 * S, P.h * .15), ls, baj;
    for (; tam > 20; tam -= 1) {
      ls = cortar(d.titular, la, tam, 500, -.045, true); baj = cortar(d.bajada, la, bt, 400, 0);
      if (ls.every(l => medir(l, tam, 500, -.045) <= la) && yT + ls.length * tam + bt * 1.7 + baj.length * bt * 1.42 + bt * .8 < by) break;
    }
    let y = texto('titular', ls, m - tam * .04, yT + tam * .8, tam, { tag: 'h1', peso: 500, tr: -.045, lh: 1, color: 'grad' });
    const cabe = Math.max(0, Math.floor((by - bt * .8 - y - bt * 1.1 - tam * .24) / (bt * 1.42)));
    if (cabe >= baj.length) texto('bajada', baj, m, y + bt * 2 + tam * .24, bt, {});
    boton(m, by, acotar(26 * S, 17, 30), bh, la);
    texto('fuentes', FU, m, by + bh + ft * 2.1, ft, { tag: 'button', peso: 500, color: 'rgba(255,255,255,.8)', accion: ['fuentes'], subHover: true, claro: true });
    // autos: las mismas medidas en los dos, así se comparan de un vistazo
    const x1 = X(.39) + pad, a1 = X(.664) - pad - x1, x2 = X(.705) + pad, a2 = w - pad - x2, y0 = P.y + alto * 1.2, y1 = Y(.483) - alto * 1.2;
    const alto2 = () => Math.max(medidas(d.ev, a1, ...tk(), false).alto, medidas(d.na, a2, ...tk(), false).alto) + 6;
    let k = 1; const tk = () => [Math.max(Math.max(24 * S, 15) * k, 13), Math.max(sec * k, 12), Math.min(76 * S, P.h * .15) * k];
    while (k > .5 && alto2() > y1 - y0) k -= .03;
    if (alto2() > y1 - y0) { corto = true; k = 1; while (k > .5 && alto2() > y1 - y0) k -= .03; }
    const T = tk(); T[2] = Math.min(medidas(d.ev, a1, ...T).tg, medidas(d.na, a2, ...T).tg);
    T.push(medidas(d.ev, a1, ...T).lado && medidas(d.na, a2, ...T).lado);
    tarjeta('ev', d.ev, x1, y0, y1, a1, ...T); tarjeta('na', d.na, x2, y0, y1, a2, ...T);
    // gráfico
    const xf = w - pad - medir('Eléctrico', sec, 600) - 9;
    G = { x0: X(.37) + pad * 1.1, x1: xf, y0: Y(.515) + alto * 1.7, y1: fondo - sec * 1.4, t: sec, piso: .2, leyendaX: xf };
  } else {
    /* — Vertical: resultado, los dos autos lado a lado y el gráfico — */
    const k = acotar(w / 358, 1, 1.6), m = chico ? 16 : w * .05, util = w - 2 * m, lean = .014;
    const sec = 13 * Math.min(k, 1.25), bt = 15 * Math.min(k, 1.3), ft = 14 * Math.min(k, 1.25), tn = 15 * Math.min(k, 1.4), tg = 40 * k;
    const col2 = w * (.5 + lean) + sep / 2 + 12, a1 = w * (.5 - lean) - sep / 2 - 10 - m, a2 = w - m - col2, bh = 52 * Math.min(k, 1.3), pie = 34;
    const g = 15 * k, tick = sec + 9;
    const tgF = Math.min(medidas(d.ev, a1, tn, sec, tg).tg, medidas(d.na, a2, tn, sec, tg).tg);
    const junto = medidas(d.ev, a1, tn, sec, tgF).lado && medidas(d.na, a2, tn, sec, tgF).lado;
    const medirAutos = () => Math.max(medidas(d.ev, a1, tn, sec, tgF, junto).alto, medidas(d.na, a2, tn, sec, tgF, junto).alto) + g * .8;
    let plan, altoAutos;
    // se van quitando cosas en orden de prioridad hasta que entra
    buscar: for (const q of [{ ante: 1, baj: 1 }, { baj: 1 }, {}, { corto: 1 }]) {
      corto = !!q.corto; altoAutos = medirAutos();
      for (let tam = Math.min(46 * k, w * .125); tam >= 25; tam -= 1) {
        const ls = cortar(d.titular, util, tam, 500, -.045, true);
        if (ls.some(l => medir(l, tam, 500, -.045) > util)) continue;
        const baj = q.baj ? cortar(d.bajada, util, bt, 400, 0) : [];
        const resto = P.h - (g * 1.2 + (q.ante ? sec + g * .7 : 0) + ls.length * tam + g * .7 + (q.baj ? baj.length * bt * 1.4 + g * .8 : 0) + bh + pie + g * 1.9 + altoAutos + g * 2.4 + tick + g);
        if (resto >= (chico ? 92 : 100) * k) { plan = { q, tam, ls, baj, resto }; break buscar; }
      }
    }
    if (!plan) plan = { q: {}, tam: 25, ls: cortar(d.titular, util, 25, 500, -.045, true), baj: [], resto: 0 };
    const { q, tam, ls, baj } = plan, extra = Math.max(0, plan.resto - 230 * k) / 5;    // aire de más, repartido
    let y = P.y + g * 1.2 + extra * .6;
    if (q.ante) { texto('ante', AN, m, y + sec * .8, Math.max(12, sec * .92), { tr: .1, color: TENUE, peso: 500 }); y += sec + g * .7; }
    texto('titular', ls, m - tam * .03, y + tam * .78, tam, { tag: 'h1', peso: 500, tr: -.045, lh: 1, color: 'grad' });
    y += ls.length * tam + g * .7 + extra * .5;
    if (q.baj) { texto('bajada', baj, m, y + bt * .9, bt, { lh: 1.4 }); y += baj.length * bt * 1.4 + g * .8 + extra * .5; }
    boton(m, y, 18 * Math.min(k, 1.3), bh, util);
    texto('fuentes', FU, m, y + bh + pie / 2 + ft * .5, ft, { tag: 'button', alto: 34, peso: 500, color: 'rgba(255,255,255,.8)', accion: ['fuentes'], subHover: true, claro: true });
    y += bh + pie + g * .8 + extra * .5; const c1 = y; y += g * 1.1;
    tarjeta('ev', d.ev, m, y, y + altoAutos + extra, a1, tn, sec, tgF, junto); tarjeta('na', d.na, col2, y, y + altoAutos + extra, a2, tn, sec, tgF, junto);
    y += altoAutos + extra + g * 1.1; const c2 = y;
    const xf = w - m - medir('Eléctrico', sec, 600) - 9;
    G = { x0: m, x1: xf, y0: y + g * 1.3, y1: P.y + P.h - g - tick + sec * .3, t: sec, piso: chico ? .3 : .24, leyendaX: xf };
    const fy = yy => (yy - P.y) / P.h;
    v('I1', 0, fy(c1), 0, 1); v('J1', .5 + lean, fy(c1), 1, 1); v('D1', 1, fy(c1), 0, 1); v('I2', 0, fy(c2), 0, 1); v('J2', .5 - lean, fy(c2), 1, 1); v('D2', 1, fy(c2), 0, 1);
    L.celdas = { R: 'TL TR D1 J1 I1', V: 'I1 J1 J2 I2', N: 'J1 D1 D2 J2', G: 'I2 J2 D2 BR BL' };
    L.cortes = ['I1 J1', 'J1 D1', 'J1 J2', 'I2 J2', 'J2 D2'];
    L.deriva = [.004, .003]; L.empuje = .005;
  }
  for (const k in L.celdas) L.celdas[k] = L.celdas[k].split(' ');
  L.vt = vt;
  graficar(L, G, d, texto);
  // a qué esquirla pertenece cada texto (para que su capa DOM la siga cuando se levanta)
  for (const it of L.items) if (!it.capa) {
    const c = it.caja || { x: it.izq, y: it.lineas[0].y - it.tam, w: it.w, h: it.lineas.at(-1).y - it.lineas[0].y + it.tam };
    const px = (c.x + c.w / 2) / P.w, py = (c.y + c.h / 2 - P.y) / P.h;
    it.capa = Object.keys(L.celdas).find(k => dentro(L.celdas[k].map(i => [vt[i].x, vt[i].y]), px, py)) || 'base';
  }
  return L;
}

const dentro = (pts, x, y) => {
  let r = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) r = !r;
  }
  return r;
};

const muestrear = (s, n) => Array.from({ length: n }, (_, i) => {
  const t = i / (n - 1) * (s.length - 1), a = Math.floor(t);
  return mezcla(s[a], s[Math.min(a + 1, s.length - 1)], t - a);
});

// Series en 0..1 (0 abajo, 1 arriba) y posición del cruce.
function normalizar(G, d) {
  const todos = [...d.serieEv, ...d.serieNa], lo = Math.min(...todos), hi = Math.max(...todos), al = (hi - lo) || 1;
  const nor = s => muestrear(s, PUNTOS).map(v => G.piso + (1 - G.piso) * (v - lo) / al);
  G.ev = nor(d.serieEv); G.na = nor(d.serieNa);
  const meses = d.serieEv.length - 1;
  G.cruce = d.cruce == null || d.cruce > meses ? null : d.cruce / meses;
}

// Rótulos del gráfico.
function graficar(L, G, d, texto) {
  L.g = G;
  normalizar(G, d);
  const px = t => mezcla(G.x0, G.x1, t), py = v => mezcla(G.y1, G.y0, v);
  // eje: años
  const paso = d.ejeAnios > 6 ? 2 : 1;
  G.marcas = [];
  texto('eje-0', 'Hoy', G.x0, G.y1 + G.t + 6, G.t, { mudo: true });
  for (let a = paso; a <= d.ejeAnios; a += paso) {
    G.marcas.push(a / d.ejeAnios);
    texto('eje-' + a, a + (paso === 1 && a === 1 && G.x1 - G.x0 > 320 ? ' año' : a === d.ejeAnios ? (a === 1 ? ' año' : ' años') : ''), px(a / d.ejeAnios), G.y1 + G.t + 6, G.t, { ali: 'c', mudo: true });
  }
  // rótulos en el extremo de cada línea, separados si terminan juntas
  let ye = py(G.ev.at(-1)), yn = py(G.na.at(-1)); const sepR = G.t * 1.3;
  if (Math.abs(ye - yn) < sepR) { const c = (ye + yn) / 2, s = ye > yn ? 1 : -1; ye = c + s * sepR / 2; yn = c - s * sepR / 2; }
  texto('fin-ev', 'Eléctrico', G.x1 + 9, ye + G.t * .36, G.t, { peso: 600, color: '#b3a7ff', mudo: true });
  texto('fin-na', 'Nafta', G.x1 + 9, yn + G.t * .36, G.t, { peso: 600, color: NA, mudo: true });
  const ley = `Gasto acumulado, en ${d.moneda === 'UYU' ? 'pesos' : 'dólares'}`;
  const ocupados = [];
  // la primera variante que no pisa la marca del cruce
  const cr = G.cruce == null ? 1e9 : px(G.cruce), corto = 'Gasto acumulado', al = t => medir(t, G.t, 400);
  const [tl, izq] = [[ley, 1], [corto, 1], [ley, 0], [corto, 0]].find(([t, i]) => i ? G.x0 + al(t) + 10 < cr : G.leyendaX - al(t) - 10 > cr) || [corto, 0];
  if (G.y1 - G.y0 > 64) texto('leyenda', tl, izq ? G.x0 + 2 : G.leyendaX, G.y1 - 9, G.t, { ali: izq ? 'i' : 'd', mudo: true });
  for (const it of L.items) if (/^(fin|leyenda)/.test(it.id)) ocupados.push([it.izq, it.lineas[0].y - it.tam, it.izq + it.w, it.lineas.at(-1).y + it.tam * .3]);
  G.voz = `Gráfico: gasto acumulado del eléctrico y del auto a nafta en ${d.ejeAnios} años. ` + (G.cruce == null ? 'Las líneas no se cruzan.' : `Se cruzan en ${d.cruceTexto}.`);
  if (G.cruce == null) return;
  // rótulo del cruce: el lugar más despejado de líneas, cortes y otros textos
  const i = G.cruce * (PUNTOS - 1), a = Math.floor(i), en = s => mezcla(s[a], s[Math.min(a + 1, PUNTOS - 1)], i - a);
  const cx = px(G.cruce), cy = py((en(G.ev) + en(G.na)) / 2), t2 = G.t + 1.5;
  const an = Math.max(medir('Se cruzan en', G.t, 400), medir(d.cruceTexto, t2, 600)), al2 = G.t * 2.6;
  const P = L.panel, pts = [];
  for (let k = 0; k < PUNTOS; k++) pts.push([px(k / (PUNTOS - 1)), py(G.ev[k]), 5], [px(k / (PUNTOS - 1)), py(G.na[k]), 5]);
  for (let y = cy; y < G.y1; y += 5) pts.push([cx, y, 4]);
  const margen = L.vertical ? 7 : P.w * .022;
  for (const c of L.cortes) {
    const [p, q] = c.split(' ').map(n => L.vt[n]);
    for (let k = 0; k <= 60; k++) pts.push([mezcla(p.x, q.x, k / 60) * P.w, P.y + mezcla(p.y, q.y, k / 60) * P.h, margen]);
  }
  let mejor = null;
  for (let dy = -120; dy <= 90; dy += 8) for (let dx = -an - 80; dx <= 90; dx += 10) {
    const r = [cx + dx, cy + dy, cx + dx + an, cy + dy + al2];
    if (r[0] < G.x0 || r[2] > P.w - G.x0 * (L.vertical ? 1 : .1) || r[1] < G.y0 - 24 || r[3] > G.y1 - 5) continue;
    const ddx = Math.max(r[0] - cx, 0, cx - r[2]), ddy = Math.max(r[1] - cy, 0, cy - r[3]), dist = Math.hypot(ddx, ddy);
    let pena = dist + (dist < 9 ? 200 : 0) + (dy > 0 ? 14 : 0);
    for (const [x, y, mg] of pts) if (x > r[0] - mg && x < r[2] + mg && y > r[1] - mg && y < r[3] + mg) pena += mg <= 5 ? 40 : 25;
    for (const o of ocupados) if (r[0] < o[2] + 8 && r[2] > o[0] - 8 && r[1] < o[3] + 6 && r[3] > o[1] - 6) pena += 900;
    if (!mejor || pena < mejor.pena) mejor = { pena, x: r[0], y: r[1], izq: ddx > 0 && r[2] < cx };
  }
  if (!mejor) return;
  const xx = mejor.izq ? mejor.x + an : mejor.x, ali = mejor.izq ? 'd' : 'i';
  texto('cruce1', 'Se cruzan en', xx, mejor.y + G.t * .95, G.t, { ali, mudo: true });
  texto('cruce2', d.cruceTexto, xx, mejor.y + G.t * .95 + t2 * 1.3, t2, { ali, peso: 600, color: '#fff', mudo: true });
}

/* ───────────────────────── Impresión ───────────────────────── */

function pintarItem(c, it, encima) {
  const sobre = encima === it.id;
  if (it.pastilla) {
    const b = it.pastilla;
    c.save(); if (!b.fondo) { c.shadowColor = sobre ? 'rgba(54,214,126,.55)' : 'rgba(255,255,255,.34)'; c.shadowBlur = b.h * .9; }
    c.fillStyle = sobre ? b.fondoSobre || '#36d67e' : b.fondo || '#fff'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, b.r); c.fill(); c.restore();
  }
  if (it.punto) { c.fillStyle = it.punto.col; c.beginPath(); c.arc(it.punto.x, it.punto.y, it.punto.r, 0, 7); c.fill(); }
  if (it.color === 'grad') {
    const g = c.createLinearGradient(0, it.lineas[0].y - it.tam * .75, 0, it.lineas.at(-1).y);
    g.addColorStop(0, '#dcdce0'); g.addColorStop(1, '#bdbdc3'); c.fillStyle = g;
  } else c.fillStyle = sobre && it.claro ? '#fff' : it.color;
  for (const l of it.lineas) trazar(c, l.t, l.x, l.y, it.tam, it.peso, it.tr);
  if (it.sub || (it.subHover && sobre)) {
    c.globalAlpha *= sobre ? 1 : .55;
    for (const l of it.lineas) c.fillRect(l.x, l.y + it.tam * .24, l.w, Math.max(1, it.tam * .07));
  }
  if (it.activo) { const l = it.lineas[0]; c.fillStyle = '#fff'; c.fillRect(l.x, l.y + it.tam * .55, l.w, 1.5); }
}

function pintarGrafico(c, G, H, f) {
  // f: avance de la animación entre el gráfico anterior (H) y el actual (G)
  const px = t => mezcla(G.x0, G.x1, t), py = v => mezcla(G.y1, G.y0, v);
  const ser = k => H ? G[k].map((v, i) => mezcla(H[k][i], v, f)) : G[k];
  const ev = ser('ev'), na = ser('na'), n = PUNTOS - 1;
  c.fillStyle = 'rgba(255,255,255,.26)'; c.fillRect(G.x0, G.y1, G.x1 - G.x0, 1);
  c.fillStyle = 'rgba(255,255,255,.09)';
  for (const t of G.marcas) c.fillRect(px(t) - .5, G.y0, 1, G.y1 - G.y0);
  // la ventaja, sombreada con el color del que va gastando menos
  for (const [s, o, col] of [[ev, na, '140,123,255'], [na, ev, '232,122,56']]) {
    c.save(); c.beginPath(); c.moveTo(px(0), py(1.2));
    for (let i = 0; i <= n; i++) c.lineTo(px(i / n), py(o[i]));
    c.lineTo(px(1), G.y1); c.lineTo(px(0), G.y1); c.closePath(); c.clip();
    c.beginPath(); c.moveTo(px(0), py(o[0]) - 999);
    c.lineTo(px(1), py(o[n]) - 999);
    for (let i = n; i >= 0; i--) c.lineTo(px(i / n), py(s[i]));
    c.closePath(); c.fillStyle = `rgba(${col},.13)`; c.fill(); c.restore();
  }
  c.lineCap = c.lineJoin = 'round';
  const gr = acotar((G.x1 - G.x0) / 170, 2.4, 3.6);
  for (const [s, col] of [[na, NA], [ev, EV]]) {
    c.beginPath(); for (let i = 0; i <= n; i++) c[i ? 'lineTo' : 'moveTo'](px(i / n), py(s[i]));
    c.strokeStyle = col; c.lineWidth = gr; c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(px(1), py(s[n]), gr * 1.35, 0, 7); c.fill();
  }
  const ca = H ? H.cruce : G.cruce, cb = G.cruce;
  if (ca == null && cb == null) return;
  const t = ca == null ? cb : cb == null ? ca : mezcla(ca, cb, f), alfa = ca == null ? f : cb == null ? 1 - f : 1;
  const i = t * n, a = Math.floor(i), b = Math.min(a + 1, n), en = s => mezcla(s[a], s[b], i - a);
  const x = px(t), y = py((en(ev) + en(na)) / 2);
  c.save(); c.globalAlpha *= alfa;
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.setLineDash([3, 4]);
  c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x, G.y1); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#101014'; c.strokeStyle = '#fff'; c.lineWidth = 2.2; c.beginPath(); c.arc(x, y, 5.5, 0, 7); c.fill(); c.stroke();
  c.restore();
}

// L = diseño actual, A = anterior (o null), f = avance 0..1 de la transición
function pintar(c, L, A, f, encima) {
  c.clearRect(0, 0, L.w, L.h);
  const k = L.marca;
  c.fillStyle = '#ededf1'; c.beginPath(); c.roundRect(k.x, k.y, k.l, k.l, k.l * .24); c.fill();
  c.fillStyle = '#15151a'; c.beginPath();                      // rayo, medio enchufe medio gota
  for (const [x, y] of [[.56, .16], [.27, .56], [.47, .56], [.42, .85], [.73, .43], [.52, .43]]) c.lineTo(k.x + x * k.l, k.y + y * k.l);
  c.fill();
  pintarGrafico(c, L.g, A && A.g, suave(f));
  const viejos = new Map(A ? A.items.map(i => [i.id, i]) : []), ig = i => JSON.stringify([i.lineas, i.tam, i.color, i.activo, i.pastilla]);
  const sale = 1 - suave(acotar(f / .35, 0, 1)), entra = suave(acotar((f - .25) / .45, 0, 1));
  for (const it of L.items) {
    const v = viejos.get(it.id), igual = !A || (v && ig(v) === ig(it));
    viejos.delete(it.id);
    if (!igual && v && sale > 0) { c.save(); c.globalAlpha = sale; pintarItem(c, v, encima); c.restore(); }
    c.save(); c.globalAlpha = igual ? 1 : entra; pintarItem(c, it, encima); c.restore();
  }
  for (const v of viejos.values()) if (sale > 0) { c.save(); c.globalAlpha = sale; pintarItem(c, v, encima); c.restore(); }
}

/* ───────────────────────── Estilos de la capa DOM ───────────────────────── */

function ponerEstilos() {
  if (document.getElementById('vidrio-css')) return;
  const s = document.createElement('style'); s.id = 'vidrio-css';
  s.textContent = `
.vd{position:relative;width:100%;height:100%;overflow:hidden;background:${FONDO};font-family:${FUENTE}}
.vd>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.vd-capa{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
.vd-capa>*{position:absolute;margin:0;padding:0;border:0;background:none;color:transparent;font-family:inherit;text-align:left;text-transform:none;max-width:none;min-height:0}
.vd-capa span{position:absolute;white-space:pre;color:transparent;font-kerning:auto}
.vd-capa button{cursor:pointer;border-radius:6px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.vd-capa button:focus{outline:none}
.vd-capa button:focus-visible{outline:2px solid #b9abff;outline-offset:2px}
.vd-capa ::selection{background:rgba(140,123,255,.45);color:transparent}
.vd-volver{position:relative;width:150px;height:56px;padding:0;border:0;background:none;color:transparent;cursor:pointer;font:500 16px/56px ${FUENTE};border-radius:14px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.vd-volver[hidden]{display:none}
.vd-volver canvas{position:absolute;left:-20px;top:-20px;width:190px;height:96px;pointer-events:none}
.vd-volver:focus{outline:none}.vd-volver:focus-visible{outline:2px solid #b9abff;outline-offset:3px}
.vd-volver.plano{color:#ededf1;background:#1b1b20;box-shadow:inset 0 0 0 1px #ffffff2e}.vd-volver.plano:hover{color:#b9abff}`;
  document.head.append(s);
}
const cargarFuente = () => Promise.race([
  Promise.all([400, 500, 600].map(p => document.fonts.load(`${p} 20px Inter`, 'aéñ¿→'))),
  new Promise(r => setTimeout(r, 2500)),
]).catch(() => {});

/* ───────────────────────── Portada ───────────────────────── */

/**
 * @param opciones.alCuenta/alFuentes/alEstado/alKm/alMoneda/alElegir  acciones de los botones
 * @param opciones.alFallar  (opcional) se perdió el contexto WebGL: mostrar la versión estática
 * @param opciones.adaptar   (opcional, true) bajar la resolución si va lento
 */
export async function crearVidrio(contenedor, datos, opciones = {}) {
  const raiz = document.createElement('div'); raiz.className = 'vd';
  const lienzo = document.createElement('canvas'); lienzo.setAttribute('aria-hidden', 'true');
  raiz.append(lienzo);
  let est;
  try { est = crearEstudio(lienzo, false); } catch (e) { throw new Error('Sin WebGL: ' + e.message); }
  ponerEstilos();
  await cargarFuente();
  contenedor.append(raiz);
  const { gl, escena, camara, entorno } = est;

  const mundo = new THREE.Group(); escena.add(mundo);
  const luz = { uPuntero: { value: new THREE.Vector3() }, uGlow: { value: 0 }, uRadio: { value: 300 } };
  const papel = document.createElement('canvas'), ctx = papel.getContext('2d');
  let textura = crearTextura(papel, gl);
  const tinta = crearTinta(textura);

  let L, piezas = [], capas = new Map(), elementos = new Map();
  let dpr = Math.min(window.devicePixelRatio || 1, 2), dprT = 1;
  let anterior = null, inicioCambio = 0, encima = null, sucio = true;
  let visible = true, vivo = true, roto = false, trans = null, cuadro = 0, antes = 0, reloj = 0, acumulado = 1;
  let lentos = 0, medidos = 0;
  const raton = { dentro: false, x: 0, y: 0, px: 0, py: 0, sx: 0, sy: 0 };   // px de pantalla y suavizado −1..1
  const vtx = {};                                                             // vértices vivos: {p:[x,y], ox, oy}

  /* — tamaño y diseño — */
  function medirTodo() {
    const W = raiz.clientWidth, H = raiz.clientHeight;
    if (W < 50 || H < 50) return false;
    L = disenar(W, H, datos); anterior = null;
    gl.setPixelRatio(dpr); gl.setSize(W, H, false);
    encuadrar(camara, W, H);
    luz.uRadio.value = Math.max(300 * L.S, 130);
    dprT = Math.min(Math.max(1.5, window.devicePixelRatio || 1), 2.5, gl.capabilities.maxTextureSize / Math.max(L.w, L.h));
    papel.width = Math.round(L.w * dprT); papel.height = Math.round(L.h * dprT);
    textura.dispose(); textura = crearTextura(papel, gl); tinta.uniforms.mapa.value = textura;
    armarPiezas(); ponerCapas(); sucio = true; acumulado = 1;
    return true;
  }

  function armarPiezas() {
    const lista = [['nav', 4], ...Object.entries(L.celdas).map(([k, v]) => [k, v.length])];
    const firma = lista.join('|');
    if (armarPiezas.firma !== firma) {
      const e = piezas[0]?.e ?? 1;
      for (const p of piezas) p.destruir();
      piezas = lista.map(([id, n]) => {
        const p = new Pieza(n, crearMaterial(entorno, .55, luz), tinta);
        const tinte = { V: EV, N: NA }[id]; if (tinte) { p.material.emissive.set(tinte); p.material.emissiveIntensity = .032; }
        p.id = id; p.e = e; p.pts = Array.from({ length: n }, () => [0, 0]); mundo.add(p.grupo);
        // recorrido de la rotura
        p.eje = new THREE.Vector3(Math.random() - .5, Math.random() - .5, (Math.random() - .5) * .7).normalize();
        p.giro = 2 + Math.random() * 1.6; p.az = 420 + Math.random() * 380; p.a1 = Math.random(); p.a2 = Math.random();
        p.capa = null; return p;
      });
      armarPiezas.firma = firma;
      for (const k in vtx) delete vtx[k];
      for (const k in L.vt) vtx[k] = { p: [0, 0], ox: 0, oy: 0 };
    }
    const n = L.nav, s = L.sep / 2;
    // la mitad de la separación queda del lado de afuera del bloque, así el vidrio llega al margen pedido
    n.pts = [[-s, -s], [n.w + s, -s], [n.w + s, n.h], [-s, n.h]];
  }

  /* — capa DOM: texto transparente, botones reales — */
  function ponerCapas() {
    const usados = new Set(), orden = ['nav', 'base', ...Object.keys(L.celdas)];
    for (const id of orden) if (!capas.has(id)) {
      const c = document.createElement('div'); c.className = 'vd-capa'; capas.set(id, c); raiz.append(c);
    }
    for (const [id, c] of capas) if (!orden.includes(id)) { c.remove(); capas.delete(id); }
    const foco = document.activeElement;
    const pedir = (id, tag, capa) => {
      let el = elementos.get(id);
      if (!el || el.tagName !== tag.toUpperCase()) {
        el?.remove(); el = document.createElement(tag); el.dataset.vd = id;
        if (tag === 'button') {
          el.type = 'button';
          el.addEventListener('click', () => actuar(id));
          el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') sobrevolar(id); });
          el.addEventListener('pointerleave', () => sobrevolar(null));
        }
        elementos.set(id, el);
      }
      usados.add(id);
      if (el.parentNode !== capas.get(capa)) capas.get(capa).append(el);
      return el;
    };
    for (const it of L.items) {
      const el = pedir(it.id, it.tag, it.capa), c = it.caja || { x: it.izq, y: it.lineas[0].y - it.tam, w: it.w, h: it.lineas.at(-1).y - it.lineas[0].y + it.tam * 1.3 };
      el.style.cssText = `left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;font-size:${it.tam}px;font-weight:${it.peso};letter-spacing:${it.tr}em;line-height:1.2`;
      if (it.mudo) el.setAttribute('aria-hidden', 'true');
      if (it.voz) el.setAttribute('aria-label', it.voz);
      if (it.accion && /moneda|estado/.test(it.accion[0])) el.setAttribute('aria-pressed', !!(it.activo || it.elegido));
      // Inter: ascendente .969 y descendente .241 → la línea de base cae a (1.2 − 1.21)/2 + .969 del tope
      while (el.childNodes.length > it.lineas.length) el.lastChild.remove();
      it.lineas.forEach((l, i) => {
        const s = el.childNodes[i] || el.appendChild(document.createElement('span'));
        const t = l.t + (i < it.lineas.length - 1 ? ' ' : ''); if (s.textContent !== t) s.textContent = t;
        s.style.left = l.x - c.x + 'px'; s.style.top = l.y - c.y - it.tam * .964 + 'px';
      });
    }
    const g = pedir('grafico', 'div', 'base');
    g.setAttribute('role', 'img'); g.setAttribute('aria-label', L.g.voz);
    g.style.cssText = `left:${L.g.x0}px;top:${L.g.y0}px;width:${L.g.x1 - L.g.x0}px;height:${L.g.y1 - L.g.y0}px;pointer-events:none`;
    for (const [id, el] of elementos) if (!usados.has(id)) { el.remove(); elementos.delete(id); }
    if (foco && raiz.contains(foco) && document.activeElement !== foco) foco.focus({ preventScroll: true });
    for (const c of capas.values()) c._m = '';
  }
  function actuar(id) {
    if (roto || trans?.tipo === 'romper') return;
    const a = L.items.find(i => i.id === id)?.accion; if (!a) return;
    ({ cuenta: opciones.alCuenta, fuentes: opciones.alFuentes, estado: opciones.alEstado, km: opciones.alKm, moneda: opciones.alMoneda, elegir: opciones.alElegir })[a[0]]?.(a[1], a[2]);
  }
  function sobrevolar(id) { if (encima !== id) { encima = id; sucio = true; } }
  const mostrarCapas = si => { for (const c of capas.values()) c.style.visibility = si ? '' : 'hidden'; };

  /* — puntero (pasivo: nunca frena el scroll) — */
  const mover = e => {
    const r = raiz.getBoundingClientRect();
    raton.px = e.clientX - r.left; raton.py = e.clientY - r.top; raton.dentro = true;
    raton.x = acotar(raton.px / r.width * 2 - 1, -1, 1); raton.y = acotar(raton.py / r.height * 2 - 1, -1, 1);
  };
  const salir = () => { raton.dentro = false; raton.x = raton.y = 0; };
  const soltar = e => { if (e.pointerType !== 'mouse') salir(); };
  const oye = [['pointermove', mover], ['pointerdown', mover], ['pointerleave', salir], ['pointercancel', salir], ['pointerup', soltar]];
  for (const [t, f] of oye) raiz.addEventListener(t, f, { passive: true });

  /* — cuadro a cuadro — */
  const rayo = new THREE.Raycaster(), v2 = new THREE.Vector2(), plano = new THREE.Plane(), toque = new THREE.Vector3(), nz = new THREE.Vector3();
  const M = new THREE.Matrix4(), PV = new THREE.Matrix4(), local = { x: 0, y: 0 };

  function vertices(dt) {
    const P = L.panel, d = L.deriva, hx = local.x / P.w, hy = (local.y - P.y) / P.h, act = raton.dentro && !trans;
    const suavizar = 1 - Math.exp(-dt / .25), s = L.sep / 2;
    for (const k in L.vt) {
      const o = L.vt[k], v = vtx[k], f1 = o.i * 1.7, w1 = Math.PI * 2 / (10 + (o.i * 3.7) % 10), w2 = Math.PI * 2 / (10 + (o.i * 5.3 + 4) % 10);
      let ex = 0, ey = 0;
      if (act && (o.ax || o.ay)) {
        const dx = o.x - hx, dy = o.y - hy, l = Math.hypot(dx, dy);
        if (l < .6 && l > 1e-4) { const f = L.empuje * (1 - l / .6) ** 1.5; ex = dx / l * f; ey = dy / l * f; }
      }
      v.ox += (ex * Math.min(1, o.ax) - v.ox) * suavizar; v.oy += (ey * Math.min(1, o.ay) - v.oy) * suavizar;
      let x = o.x + o.ax * d[0] * Math.sin(reloj * w1 + f1) + v.ox, y = o.y + o.ay * d[1] * Math.sin(reloj * w2 + f1 * 2.3) + v.oy;
      v.p[0] = x * P.w + (o.x === 0 ? -s : o.x === 1 ? s : 0);
      v.p[1] = P.y + y * P.h + (o.y === 0 ? 0 : o.y === 1 ? s : 0);
    }
  }

  function colocar(p, dt) {
    const S = L.S, nav = p.id === 'nav', sobre = p === piezaEncima;
    // resorte k170 c19, en pasos chicos para que sea estable con pocos cuadros
    const tz = sobre ? 1 : 0, dx = acotar((local.x - p.cx) / p.mx, -1, 1), dy = acotar((local.y - p.cy) / p.my, -1, 1);
    const lad = nav ? .05 : .24, tx = sobre ? -dy * (nav ? .16 : lad) : 0, ty = sobre ? -dx * lad : 0;   // el lado del mouse viene hacia adelante
    let q = Math.min(dt, .1);
    while (q > 0) {
      const h = Math.min(q, 1 / 120); q -= h;
      p.vh += ((tz - p.h) * 170 - p.vh * 19) * h; p.h += p.vh * h;
      p.vax += ((tx - p.ax) * 170 - p.vax * 19) * h; p.ax += p.vax * h;
      p.vay += ((ty - p.ay) * 170 - p.vay * 19) * h; p.ay += p.vay * h;
    }
    const hov = acotar(p.h, 0, 1);
    p.material.iridescence = mezcla(.55, 1, hov);
    p.material.envMapIntensity = ENTORNO * mezcla(1, 1.9, hov);
    const g = p.grupo, x = p.cx - L.w / 2, y = L.h / 2 - p.cy;
    g.position.set(x, y, p.h * (nav ? 34 : 62) * Math.max(S, .4));
    g.rotation.set(p.ax, p.ay, 0);
    if (p.e) {
      const e = p.e, lado = x / (L.w / 2) || (p.a1 - .5) * .6, U = Math.max(L.W, 700), V = L.H;
      g.position.x += e * (lado * (.75 + p.a1 * .35) + (p.a2 - .5) * .35) * U;
      g.position.y += e * ((nav ? .32 : .12) + p.a2 * .16) * V - e * Math.abs(e) * (nav ? 1.35 : 1.5) * V * (1 + (y + L.h / 2) / L.h * .55);
      g.position.z += e * p.az * Math.max(S, .5) * 1.25;
      g.rotateOnAxis(p.eje, e * p.giro);
    }
    g.visible = p.e < .999;
  }

  let piezaEncima = null;
  function apuntar() {
    piezaEncima = null;
    if (!raton.dentro) return;
    v2.set(raton.px / L.W * 2 - 1, 1 - raton.py / L.H * 2); rayo.setFromCamera(v2, camara);
    nz.set(0, 0, 1).applyQuaternion(mundo.quaternion); plano.setFromNormalAndCoplanarPoint(nz, mundo.position);
    if (!rayo.ray.intersectPlane(plano, toque)) return;
    luz.uPuntero.value.copy(toque);
    mundo.worldToLocal(toque);
    local.x = toque.x + L.w / 2; local.y = L.h / 2 - toque.y;
    if (trans || roto) return;
    piezaEncima = piezas.find(p => dentro(p.pts, local.x, local.y)) || null;
  }

  // Homografía: (x, y) de la capa → pantalla, tomada directo de proyección·vista·mundo.
  function homografia(capa, obj, cx, cy) {
    M.multiplyMatrices(PV, obj.matrixWorld);
    const e = M.elements, W = L.W / 2, H = L.H / 2;
    const fila = i => { const a = e[i], b = -e[4 + i], z = .35; return [a, b, e[12 + i] + e[8 + i] * z - a * cx - b * cy]; };
    const X = fila(0), Yy = fila(1), Q = fila(3), s = 1 / Q[2];
    const r = n => (n * s).toFixed(8);
    const m = `matrix3d(${r(W * (X[0] + Q[0]))},${r(H * (Q[0] - Yy[0]))},0,${r(Q[0])},${r(W * (X[1] + Q[1]))},${r(H * (Q[1] - Yy[1]))},0,${r(Q[1])},0,0,1,0,${r(W * (X[2] + Q[2]))},${r(H * (Q[2] - Yy[2]))},0,1)`;
    if (capa._m !== m) { capa._m = m; capa.style.transform = m; }
  }

  function dibujar(ahora) {
    cuadro = 0;
    if (!activo()) return;
    const bruto = antes ? (ahora - antes) / 1000 : 1 / 60, dt = Math.min(bruto, .1);
    antes = ahora; reloj += dt; acumulado += dt;
    // ritmo: si promedia menos de 30 por segundo durante 2 s, baja la resolución
    if (opciones.adaptar !== false && !trans && bruto < 1) {
      lentos += bruto; if (++medidos && lentos > 2) {
        if (lentos / medidos > 1 / 30 && dpr > .8) { dpr = Math.max(.8, dpr * .8); gl.setPixelRatio(dpr); gl.setSize(L.W, L.H, false); }
        lentos = medidos = 0;
      }
    }
    // inclinación global
    const k = 1 - Math.exp(-dt / .3);
    raton.sx += (raton.x - raton.sx) * k; raton.sy += (raton.y - raton.sy) * k;
    mundo.rotation.set(rad(-raton.sy * 5.5 - .8), rad(-raton.sx * 7 - 1.2), 0);
    mundo.updateMatrixWorld();
    luz.uGlow.value += ((raton.dentro && !trans ? 1 : 0) - luz.uGlow.value) * (1 - Math.exp(-dt / .18));
    if (trans) avanzar(ahora);
    apuntar();
    // geometría, a lo sumo 45 veces por segundo
    if (acumulado >= 1 / 45) {
      vertices(Math.min(acumulado, .1)); acumulado = 0;
      for (const p of piezas) {
        const ids = p.id === 'nav' ? null : L.celdas[p.id];
        for (let i = 0; i < p.pts.length; i++) { const o = ids ? vtx[ids[i]].p : L.nav.pts[i]; p.pts[i][0] = o[0]; p.pts[i][1] = o[1]; }
        p.construir(p.pts, L.forma);
      }
    }
    for (const p of piezas) colocar(p, dt);
    mundo.updateMatrixWorld(true);
    // impresión
    if (anterior || sucio) {
      const f = anterior ? acotar((ahora - inicioCambio) / 800, 0, 1) : 1;
      ctx.setTransform(dprT, 0, 0, dprT, 0, 0);
      pintar(ctx, L, f < 1 ? anterior : null, f, encima);
      if (f >= 1) anterior = null;
      textura.needsUpdate = true; sucio = false;
    }
    if (!trans && !roto) {
      PV.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse);
      homografia(capas.get('base'), mundo, L.w / 2, L.h / 2);
      for (const p of piezas) homografia(capas.get(p.id), p.grupo, p.cx, p.cy);
    }
    gl.render(escena, camara);
    pedir();
  }

  /* — rotura y vuelta — */
  function avanzar(ahora) {
    const T = trans; let listo = true;
    if (T.t0 == null) T.t0 = ahora;
    piezas.forEach((p, i) => {
      const t = acotar((ahora - T.t0 - i * 30) / 720, 0, 1);
      if (t < 1) listo = false;
      p.e = T.tipo === 'romper' ? mezcla(T.desde[i] ?? 0, 1, t ** 3) : (T.desde[i] ?? 1) * (1 - atrasElastico(t));
    });
    if (listo) terminar();
  }
  function terminar() {
    const T = trans; if (!T) return; trans = null;
    for (const p of piezas) p.e = T.tipo === 'romper' ? 1 : 0;
    if (T.tipo === 'romper') {
      roto = true;
      for (const p of piezas) { p.grupo.visible = false; p.h = p.vh = p.ax = p.vax = p.ay = p.vay = 0; }
      gl.render(escena, camara);       // último cuadro: solo el fondo
      cancelAnimationFrame(cuadro); cuadro = 0;
    } else mostrarCapas(true);
    T.listo();
  }
  function transicion(tipo) {
    const previa = trans;
    if (previa) { trans = null; previa.listo(); }
    return new Promise(listo => {
      trans = { tipo, listo, t0: null, desde: piezas.map(p => p.e) };
      roto = false; mostrarCapas(false); sobrevolar(null);
      // con la pestaña oculta no hay cuadros: se salta al final
      if (document.hidden) terminar(); else { visible = true; antes = 0; pedir(); }
    });
  }

  /* — encendido y apagado — */
  const activo = () => vivo && L && visible && !document.hidden && !(roto && !trans);
  function pedir() { if (!cuadro && activo()) cuadro = requestAnimationFrame(dibujar); }
  function revisar() { if (activo()) { if (!cuadro) antes = 0; pedir(); } else { cancelAnimationFrame(cuadro); cuadro = 0; if (trans) terminar(); } }
  const io = new IntersectionObserver(es => { visible = es.at(-1).isIntersecting; revisar(); });
  let pendiente = false;
  const ro = new ResizeObserver(() => {
    if (L && raiz.clientWidth === L.W && raiz.clientHeight === L.H) return;
    if (roto) { pendiente = true; return; }
    // se redibuja en el acto para que no se vea un cuadro estirado
    if (medirTodo()) { cancelAnimationFrame(cuadro); cuadro = 0; if (activo()) dibujar(performance.now()); }
  });
  const perdido = e => { e.preventDefault(); if (vivo) { visible = false; revisar(); opciones.alFallar?.(); } };
  lienzo.addEventListener('webglcontextlost', perdido);
  document.addEventListener('visibilitychange', revisar);

  medirTodo();
  io.observe(raiz); ro.observe(raiz);
  for (const p of piezas) p.e = 1;
  if (L) transicion('armar');            // entrada: las piezas llegan volando
  else { roto = false; }

  return {
    actualizar(nuevos) {
      datos = { ...datos, ...nuevos };
      if (!L || roto) { pendiente = true; return; }
      const viejo = L; L = disenar(viejo.W, viejo.H, datos);
      armarPiezas();
      // en vertical los cortes dependen del texto: se deslizan hasta su lugar nuevo
      if (L.vertical) for (const k in L.vt) { const a = viejo.vt[k], b = L.vt[k]; if (a && b) { vtx[k].ox += a.x - b.x; vtx[k].oy += a.y - b.y; } }
      anterior = viejo; inicioCambio = performance.now(); ponerCapas(); pedir();
    },
    romper() { return roto && !trans ? Promise.resolve() : transicion('romper'); },
    armar() {
      if (!roto && !trans) return Promise.resolve();
      if (pendiente || !L) { pendiente = false; medirTodo(); for (const p of piezas) p.e = 1; }
      return transicion('armar');
    },
    destruir() {
      if (!vivo) return; vivo = false;
      cancelAnimationFrame(cuadro); io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', revisar);
      if (trans) { const t = trans; trans = null; t.listo(); }
      for (const p of piezas) p.destruir();
      tinta.dispose(); textura.dispose(); est.cerrar(); raiz.remove();
    },
  };
}

/* ───────────────────────── Esquirla «← Volver» ───────────────────────── */

export function crearVolver(contenedor, { alVolver } = {}) {
  ponerEstilos();
  const boton = document.createElement('button');
  boton.type = 'button'; boton.className = 'vd-volver'; boton.hidden = true; boton.textContent = '← Volver';
  boton.addEventListener('click', () => alVolver?.());
  contenedor.append(boton);
  const W = 190, H = 96, w = 150, h = 56;             // canvas (con lugar para el bamboleo) y botón
  // contorno del pedido, llevado a la proporción del botón para que entre el texto
  const contorno = [[2, 20], [112, 0], [150, 50], [6, 56]];
  let e = null, cuadro = 0, antes = 0, reloj = 0, meta = 0, escala = 0, espera = 0, encima = false, rx = 0, ry = 0, tx = 0, ty = 0;

  function encender() {                                // el contexto WebGL se crea recién al usarla
    const lienzo = document.createElement('canvas'); lienzo.setAttribute('aria-hidden', 'true');
    let est; try { est = crearEstudio(lienzo, true); } catch { boton.classList.add('plano'); return; }
    est.gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); est.gl.setSize(W, H, false); encuadrar(est.camara, W, H);
    const papel = document.createElement('canvas'), dt = Math.max(2, devicePixelRatio || 1);
    papel.width = w * dt; papel.height = h * dt;
    const c = papel.getContext('2d'), textura = crearTextura(papel, est.gl), tinta = crearTinta(textura);
    const pieza = new Pieza(4, crearMaterial(est.entorno, .35, null), tinta);
    pieza.construir(contorno, { sep: 0, radio: 9, bisel: 1.5, prof: 5, w, h });
    est.escena.add(pieza.grupo); boton.append(lienzo);
    e = { ...est, pieza, tinta, textura, pintar() {
      c.setTransform(dt, 0, 0, dt, 0, 0); c.clearRect(0, 0, w, h);
      c.fillStyle = encima ? '#b9abff' : '#ededf1';
      const t = '← Volver'; trazar(c, t, 72 - medir(t, 16, 500) / 2, 39, 16, 500, 0); textura.needsUpdate = true;
    } };
    e.pintar(); cargarFuente().then(() => { if (e) { e.pintar(); pedir(); } });
  }
  const activo = () => e && !document.hidden && !boton.hidden;
  const pedir = () => { if (!cuadro && activo()) cuadro = requestAnimationFrame(dibujar); };
  function dibujar(ahora) {
    cuadro = 0; if (!activo()) return;
    const dt = antes ? Math.min((ahora - antes) / 1000, .1) : 1 / 60; antes = ahora; reloj += dt;
    if (espera > 0) espera -= dt;
    else escala = acotar(escala + dt / (meta ? .42 : .24) * (meta ? 1 : -1), 0, 1);
    if (!meta && escala === 0) { boton.hidden = true; e.gl.clear(); return; }   // oculta: cero GPU
    const k = 1 - Math.exp(-dt / .12); rx += (tx - rx) * k; ry += (ty - ry) * k;
    const g = e.pieza.grupo, s = meta ? atrasElastico(escala) : suave(escala);
    g.position.set(e.pieza.cx - w / 2, h / 2 - e.pieza.cy, 0); g.scale.setScalar(Math.max(s, .001));
    g.rotation.set(.08 + Math.sin(reloj * 6.1) * .03 + rx, -.16 + Math.sin(reloj * 5.2 + 1) * .04 + ry, 0);
    e.gl.render(e.escena, e.camara); pedir();
  }
  const pintarEncima = v => { if (encima !== v) { encima = v; e?.pintar(); } };
  boton.addEventListener('pointermove', ev => {
    if (ev.pointerType === 'touch') return;
    const r = boton.getBoundingClientRect(); ty = ((ev.clientX - r.left) / r.width * 2 - 1) * .14; tx = ((ev.clientY - r.top) / r.height * 2 - 1) * .14;
  }, { passive: true });
  boton.addEventListener('pointerenter', ev => { if (ev.pointerType !== 'touch') pintarEncima(true); });
  boton.addEventListener('pointerleave', () => { tx = ty = 0; pintarEncima(false); });
  const revisar = () => { antes = 0; if (document.hidden) { cancelAnimationFrame(cuadro); cuadro = 0; } else pedir(); };
  document.addEventListener('visibilitychange', revisar);

  return {
    boton,
    mostrar() { if (!e && !boton.classList.contains('plano')) encender(); boton.hidden = false; boton.disabled = false; meta = 1; espera = escala ? 0 : .3; antes = 0; pedir(); },
    ocultar() {
      meta = 0; espera = 0; boton.disabled = true; tx = ty = 0; pintarEncima(false);
      if (!e || document.hidden) { escala = 0; boton.hidden = true; } else pedir();
    },
    destruir() {
      cancelAnimationFrame(cuadro); document.removeEventListener('visibilitychange', revisar);
      if (e) { e.pieza.destruir(); e.tinta.dispose(); e.textura.dispose(); e.cerrar(); e = null; }
      boton.remove();
    },
  };
}
