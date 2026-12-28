{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const quieto = matchMedia('(prefers-reduced-motion:reduce)');
const N0 = new Intl.NumberFormat('es-UY', { maximumFractionDigits: 0, useGrouping: 'always' });
const num = (x, d = 0) => new Intl.NumberFormat('es-UY', { maximumFractionDigits: d, useGrouping: 'always' }).format(x);
const CLAVE = 'electrico-o-nafta-2027-libre';
const COL = { ev: 'var(--ev)', na: 'var(--na)' };
const QUIEN = { ev: 'Eléctrico', na: 'Nafta' };

/* ---------- estado ---------- */
const buscar = (k, id) => AUTOS[k].find(a => a.id === id);
const datosDe = (k, id) => { const a = buscar(k, id); return { id, nombre: a.nombre, precio0: a.precio, ciudad: a.ciudad, ruta: a.ruta, kwh: a.kwh || 0, cubierta: a.cubierta, usados: a.usados || null }; };
// Un auto que ya no se vende 0 km va siempre como usado, y solo de los años que tienen precio
const edades = a => a.usados ? [ANIO_HOY - a.usados[a.usados.length - 1][0], ANIO_HOY - a.usados[0][0]] : [1, 15];
const ajustarEdad = a => { if (a.usados) { const [mi, ma] = edades(a); a.usado = true; a.edad = Math.min(ma, Math.max(mi, a.edad)); } return a; };
const conEstado = (k, a, usado) => conTasa(k, a, { ...a, usado, kmPrevios: null, precio: a.id === 'otro' ? a.precio : null, seguro: null, patente: null, mantenimiento: null, reventa: null, gastosCompra: null });
const PASOS_KM = [100, 250, 500, 750, 1000, 1250, 1500, 2000, 2500, 3000, 4000, 5000, 6000];
const autoInicial = (k, id) => ajustarEdad({ ...datosDe(k, id), usado: false, edad: 3, kmPrevios: null, precio: null,
  pago: 'contado', entrega: 20, entregaPlata: null, entregaMon: 'USD', moneda: 'USD', plazo: 60, tasa: G.tasas[k].USD, gastos: 3.05, vida: 0.1,
  seguro: null, patente: null, mantenimiento: null, reventa: null, gastosCompra: null });
const inicial = () => ({ ver: 'USD', vista: 'sin', ...BASE, ev: autoInicial('ev', PARES[0].ev), na: autoInicial('na', PARES[0].na) });
let S = inicial();
const tasaDe = (k, a) => (a.usado ? G.usado.tasas : G.tasas[k])[a.moneda];
// Al cambiar de auto se conserva cómo se paga, y lo cargado a mano para el auto anterior vuelve a automático
const conAuto = (k, a, id, usado = a.usado) => { const n = { ...a, usado, precio: null, kmPrevios: null, seguro: null, patente: null, mantenimiento: null, reventa: null, gastosCompra: null };
  if (id === 'otro') Object.assign(n, { id, nombre: '', precio: precioDe(k, a, G), usados: null }); else ajustarEdad(Object.assign(n, datosDe(k, id)));
  return conTasa(k, a, n); };
const conTasa = (k, antes, n) => { if (antes.tasa === tasaDe(k, antes)) n.tasa = tasaDe(k, n); return n; };
const conPar = (e, p) => ({ ...e, ev: conAuto('ev', e.ev, p.ev, false), na: conAuto('na', e.na, p.na, false) });
const INTACTO = ['ciudad', 'ruta', 'kwh', 'precio', 'seguro', 'patente', 'mantenimiento', 'reventa', 'gastosCompra'];
const esPar = p => ['ev', 'na'].every(k => { const o = autoInicial(k, p[k]); return S[k].id === p[k] && !S[k].usado && INTACTO.every(c => S[k][c] === o[c]); });
// En un auto cargado a mano, el 0 km se deduce del precio que se puso
const cuidarOtro = k => { const a = S[k]; if (a.id === 'otro') a.precio0 = a.usado ? a.precio * G.usado.descuento / curvaEn(G.curvas[k].base, a.edad * 12) : a.precio; };
const garantiaBat = () => { const t = buscar('ev', S.ev.id)?.garantiaBat || '8 años o 150.000 km', n = t.match(/[\d.]+/g).map(x => +x.replace(/\./g, '')); return { an: n[0], km: n[1] ?? Infinity, texto: t }; };
const nombreDe = k => S[k].nombre.trim() || (k === 'ev' ? 'Tu eléctrico' : 'Tu naftero');
function restaurar(d) {
  const b = inicial();
  if (!d || typeof d !== 'object' || typeof d.ev !== 'object' || typeof d.na !== 'object' || !d.ev || !d.na) return b;
  const copia = (o, x) => { for (const k in o) if (k !== 'ev' && k !== 'na' && k in x && (x[k] === null ? k in AUTOS_NULOS : o[k] === null ? typeof x[k] === 'number' : typeof x[k] === typeof o[k])) o[k] = x[k]; return o; };
  const r = copia(b, d); r.ev = copia(b.ev, d.ev); r.na = copia(b.na, d.na);
  if (!G.tarifas[r.horario]) r.horario = 'valle';
  if (!G.curvas.ev[r.curva]) r.curva = 'base';
  for (const k of ['ev', 'na']) { const a = r[k];
    if (a.id !== 'otro') { if (!buscar(k, a.id)) r[k] = autoInicial(k, PARES[0][k]); }
    else if (a.precio == null) a.precio = a.precio0;
    if (!G.tasas[k][r[k].moneda]) r[k].moneda = 'USD';
    if (r[k].entregaMon !== 'UYU') r[k].entregaMon = 'USD';
    r[k].entrega = r[k].entrega >= 0 && r[k].entrega <= 100 ? r[k].entrega : 20; }
  const t = r; // los números guardados se limitan a los topes de cada campo
  document.querySelectorAll('input[type=number][data-r]').forEach(i => { const p = i.dataset.r.split('.'), u = p.pop(), o = p.length ? t[p[0]] : t;
    const [mi, ma] = i.dataset.inv ? [alReves(+i.max), alReves(+i.min)] : [+i.min, +i.max];
    if (typeof o[u] === 'number') { o[u] = isFinite(o[u]) ? Math.min(ma, Math.max(mi, o[u])) : mi; if (/anios|plazo|bateriaAnio|edad/.test(u)) o[u] = Math.round(o[u]); } });
  for (const k of ['ev', 'na']) { r[k].usados = buscar(k, r[k].id)?.usados || null; ajustarEdad(r[k]); }
  if (r.casa + r.lenta + r.rapida !== 100) Object.assign(r, { casa: BASE.casa, lenta: BASE.lenta, rapida: BASE.rapida });
  return r;
}
const AUTOS_NULOS = { entregaPlata: 1, precio: 1, kmPrevios: 1, seguro: 1, patente: 1, mantenimiento: 1, reventa: 1, gastosCompra: 1, cargador: 1, bateriaCosto: 1 };
const leer = r => r.split('.').reduce((o, k) => o[k], S);
// El consumo se guarda cada 100 km y se muestra al revés: km por litro o km por kWh
const alReves = v => 100 / v;
const poner = (r, v) => { const p = r.split('.'), u = p.pop(); p.reduce((o, k) => o[k], S)[u] = v; };

/* ---------- textos ---------- */
const tiempo = m => { const a = Math.floor(m / 12), r = m % 12, A = a ? `${a} año${a > 1 ? 's' : ''}` : '', M = r ? `${r} mes${r > 1 ? 'es' : ''}` : ''; return A && M ? A + ' y ' + M : A || M; };
const aLos = m => m === 1 ? 'al primer mes' : m === 12 ? 'al año' : m > 12 && m < 24 ? 'al ' + tiempo(m).slice(2) : 'a los ' + tiempo(m);
const num2 = x => new Intl.NumberFormat('es-UY', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(x);
const usd = x => `USD\u00a0${N0.format(Math.round(x))}`, pes = x => `$\u00a0${N0.format(Math.round(x * S.tc / 100) * 100)}`;
const plata = x => S.ver === 'USD' ? usd(x) : pes(x), otra = x => S.ver === 'USD' ? pes(x) : usd(x);
const chico = x => S.ver === 'USD' ? `USD\u00a0${num2(x)}` : `$\u00a0${num(x * S.tc, 1)}`;
const eqCorto = r => r.sinReventa === 0 ? 'Desde el día 1' : r.sinReventa ? tiempo(r.sinReventa) : `No en ${tiempo(r.N)}`;

/* ---------- controles ---------- */
const rango = (id, ruta, txt, min, max, paso, uni, ayuda = '', tope = max) => `<div class="fila"><label for="${id}">${txt}</label><span class="caja"><input type="number" inputmode="decimal" id="${id}" data-r="${ruta}" min="${min}" max="${tope}" step="any">${uni}</span><input type="range" id="${id}R" data-r="${ruta}" min="${min}" max="${max}" step="${paso}" aria-label="${txt}">${ayuda ? `<small id="${id}H">${ayuda}</small>` : ''}</div>`;
const caja = (id, ruta, txt, min, max, uni, auto = 0, inv = 0) => `<label class="campo" for="${id}"><span>${txt}</span><span class="caja"><input type="number" inputmode="decimal" id="${id}" data-r="${ruta}" min="${min}" max="${max}" step="any"${auto ? ' data-auto="1"' : ''}${inv ? ' data-inv="1"' : ''}>${uni}</span></label>`;
const lista = (id, ruta, txt, ops) => `<label class="campo" for="${id}"><span>${txt}</span><span class="caja"><select id="${id}" data-r="${ruta}">${ops.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></span></label>`;
// La entrega se pone en plata. Vacía, toma el porcentaje de partida
const entregaCampo = k => `<div class="campo"><label for="${k}_entrega">Entrega</label><span class="caja"><select id="${k}_entregaMon" data-r="${k}.entregaMon" aria-label="Moneda de la entrega"><option value="USD">USD</option><option value="UYU">$</option></select><input type="number" inputmode="decimal" id="${k}_entrega" data-r="${k}.entregaPlata" data-auto="1" min="0" max="60000000" step="any" aria-describedby="${k}_entregaH"></span><small id="${k}_entregaH"></small></div>`;
const enMon = (k, usd) => S[k].entregaMon === 'UYU' ? usd * S.tc : usd;
const entregaUSD = k => R[k].fin ? R[k].fin.entrega : R[k].precio * S[k].entrega / 100;
const dosCol = f => `<div class="pagos">${['ev', 'na'].map(k => `<div><p class="cual" style="--c:${COL[k]}"><span data-nom="${k}"></span></p>${f(k)}</div>`).join('')}</div>`;
const plegar = (id, t, h) => `<details id="${id}"><summary>${t}</summary><div class="adentro">${h}</div></details>`;

$('gUso').innerHTML = rango('km', 'km', 'Km por mes', 100, 6000, 50, 'km', '', 15000) + rango('ciudad', 'ciudad', 'Parte en ciudad', 0, 100, 5, '%', 'El resto es ruta.') + rango('anios', 'anios', 'Años que lo vas a tener', 1, 10, 1, 'años');
$('gCarga').innerHTML = rango('casa', 'casa', 'En casa', 0, 100, 5, '%') + rango('lenta', 'lenta', 'En la calle, carga lenta', 0, 100, 5, '%') + rango('rapida', 'rapida', 'En la calle, carga rápida', 0, 100, 5, '%', 'Los tres siempre suman 100%. Si movés uno, los otros se acomodan.')
  + lista('horario', 'horario', 'Horario de carga en casa', Object.entries(G.tarifas).map(([k, t]) => [k, `$ ${num(t.precio, 2)} el kWh: ${t.nombre}`]))
  + '<p class="nota" style="margin-top:8px">La tarifa horaria vale para toda la casa: en la punta, la luz sale más cara para todo lo demás también.</p>';
$('gPago').innerHTML = ['ev', 'na'].map(k => `<div><p class="cual" style="--c:${COL[k]}">${QUIEN[k]}</p><span class="dos" role="radiogroup" aria-label="Pago del ${QUIEN[k]}">${[['contado', 'Contado'], ['prestamo', 'Préstamo']].map(([v, t]) => `<label><input type="radio" name="pago_${k}" id="pago_${k}_${v}" data-r="${k}.pago" value="${v}">${t}</label>`).join('')}</span>
 <div id="prest_${k}">${lista(k + '_moneda', k + '.moneda', 'Moneda del préstamo', [['USD', 'Dólares'], ['UYU', 'Pesos'], ['UI', 'UI']])}${entregaCampo(k)}${caja(k + '_plazo', k + '.plazo', 'Plazo', 1, 120, 'meses')}${caja(k + '_tasa', k + '.tasa', 'Tasa anual <i>(TEA, sin IVA)</i>', 0, 200, '%')}</div></div>`).join('');
$('avanzado').innerHTML =
  plegar('dConsumo', 'Consumo en la calle', rango('ajusteConsumo', 'ajusteConsumo', 'Los dos gastan más que en la prueba', 0, 40, 5, '%', 'Los consumos vienen de pruebas de prensa. En la calle suele ser hasta 20% más.'))
  + plegar('dEnergia', 'Precio de la nafta y de la luz', rango('nafta', 'nafta', 'Nafta Súper 95', 50, 150, 1, '$ el litro', '', 500) + rango('alzaNafta', 'alzaNafta', 'Aumento anual de la nafta', -5, 20, .5, '%', '', 100) + rango('alzaLuz', 'alzaLuz', 'Aumento anual de la electricidad', -5, 20, .5, '%', '', 100) + `<div class="pagos">${caja('precioLenta', 'precioLenta', 'Carga lenta en la calle', 0, 100, '$/kWh')}${caja('precioRapida', 'precioRapida', 'Carga rápida en la calle', 0, 100, '$/kWh')}</div>` + caja('perdidaCasa', 'perdidaCasa', 'Energía que se pierde al cargar en casa', 0, 50, '%'))
  + plegar('dFijos', 'Seguro, patente y mantenimiento', dosCol(k => caja(k + '_seguro', k + '.seguro', 'Seguro por año', 0, 20000, 'USD', 1) + caja(k + '_patente', k + '.patente', 'Patente por año', 0, 20000, 'USD', 1) + caja(k + '_mantenimiento', k + '.mantenimiento', 'Mantenimiento por año', 0, 30000, 'USD', 1) + caja(k + '_gastosCompra', k + '.gastosCompra', 'Gastos de compra', 0, 20000, 'USD', 1)) + '<p class="nota" style="margin-top:12px">El seguro es total, estimado en 4,5% del precio, y contra terceros en usados de más de 10 años. Mantenimiento junta service, cubiertas, frenos y batería de 12&nbsp;V. Lo que ves de patente y mantenimiento es del primer año. Después la patente baja con el valor del auto y el service sube con los km. Si escribís un valor, queda fijo todos los años. Si lo borrás, vuelve al cálculo automático.</p>')
  + plegar('dBateria', 'Cargador y batería', caja('cargador', 'cargador', 'Cargador más instalación', 0, 20000, 'USD', 1) + '<p class="nota" style="margin-top:6px">Si vas a cargar con el cable portátil en un enchufe común, poné 0. Si no cargás nada en casa, no lo sumamos.</p><div class="campo"><span>Batería principal</span><span class="dos" role="radiogroup" aria-label="Batería principal"><label><input type="radio" name="bat" id="batNo" value="no">Sin cambiarla</label><label><input type="radio" name="bat" id="batSi" value="si">La cambio</label></span></div><div class="pagos" id="cambio">' + caja('bateriaAnio', 'bateriaAnio', 'En el año', 1, 10, '') + caja('bateriaCosto', 'bateriaCosto', 'Costo', 0, 60000, 'USD', 1) + '</div>')
  + plegar('dReventa', 'Lo que te dan al vender', lista('curva', 'curva', 'Cuánto valor mantienen', [['base', 'Intermedio'], ['optimista', 'Se venden bien'], ['pesimista', 'Se venden mal']]) + dosCol(k => caja(k + '_reventa', k + '.reventa', 'Valor al venderlo', 0, 100, '% del precio', 1)) + '<p class="nota" style="margin-top:12px">Es el dato más incierto. En Uruguay casi no hay eléctricos usados de más de 4 años para comparar. El porcentaje es sobre lo que pagaste.</p>')
  + plegar('dDolar', 'Dólar, inflación y gastos del préstamo', `<div class="pagos">${caja('tc', 'tc', 'Dólar hoy', 10, 200, '$')}${caja('dolar', 'dolar', 'Suba anual del dólar', -20, 100, '%')}${caja('inflacion', 'inflacion', 'Inflación anual', -5, 100, '%')}</div>` + dosCol(k => caja(k + '_gastos', k + '.gastos', 'Gastos del préstamo', 0, 20, '% una vez') + caja(k + '_vida', k + '.vida', 'Seguro de vida', 0, 2, '% por mes')));

$('escenarios').innerHTML = ESCENARIOS.map(e => `<button type="button" id="esc_${e.id}"><strong>${e.nombre}</strong>${e.txt}</button>`).join('');
$('pares').innerHTML = PARES.map((p, i) => `<button type="button" id="par_${i}" data-par="${i}"><strong>${p.titulo}</strong><span>${buscar('ev', p.ev).nombre} y ${buscar('na', p.na).nombre}</span><em class="num" id="res_${i}"></em></button>`).join('');
for (const k of ['ev', 'na']) {
  const un = k === 'ev' ? 'km por kWh' : 'km por litro', mi = k === 'ev' ? 1.5 : 2.5, mx = k === 'ev' ? 20 : 60;
  $('auto_' + k).innerHTML = `<div class="cab"><p class="cual">${QUIEN[k]}</p><span class="dos" role="radiogroup" aria-label="${QUIEN[k]}: 0 km o usado"><label><input type="radio" name="${k}_usado" id="${k}_nuevo" value="0">0 km</label><label><input type="radio" name="${k}_usado" id="${k}_esUsado" value="1">Usado</label></span></div>
  <button type="button" class="elige" id="elige_${k}" data-elige="${k}" aria-haspopup="dialog"><b id="nom_${k}"></b><span>Cambiar</span></button>
  <label class="campo" for="${k}_nombre" id="cn_${k}"><span>Nombre del auto</span><span class="caja"><input type="text" id="${k}_nombre" maxlength="40" placeholder="Marca y modelo" autocomplete="off"></span></label>
  <div class="tres"><div>${caja(k + '_precio', k + '.precio', 'Precio', 500, 300000, 'USD', 1)}</div><div class="siUsado">${caja(k + '_edad', k + '.edad', 'Antigüedad', 1, 15, 'años')}</div><div class="siUsado">${caja(k + '_kmPrevios', k + '.kmPrevios', 'Km que ya tiene', 0, 600000, 'km', 1)}</div></div>
  <p class="nota" id="pista_${k}"></p><p class="nota" id="ojo_${k}"></p>
  ${plegar('dc_' + k, k === 'ev' ? 'Consumo y batería' : 'Consumo', `<div class="tres">${caja(k + '_ciudad', k + '.ciudad', `En ciudad, <i>${un}</i>`, mi, mx, '', 0, 1)}${caja(k + '_ruta', k + '.ruta', `En ruta, <i>${un}</i>`, mi, mx, '', 0, 1)}${k === 'ev' ? caja('ev_kwh', 'ev.kwh', 'Batería, <i>kWh</i>', 5, 200, '') : ''}</div>`)}`;
}

/* ---------- cálculo y pintura ---------- */
let R, vidrio = null, anim = 1, idAnim = 0;
document.addEventListener('keydown', e => {
  if (e.target.id === 'eBusca' && e.key === 'Enter') { e.preventDefault(); if (e.target.value.trim()) $('eLista').querySelector('button')?.click(); }
  const i = e.target, d = { ArrowUp: 1, ArrowDown: -1 }[e.key];
  if (i.type !== 'number' || !d) return;
  e.preventDefault(); const v = +i.value || 0, p = i.id === 'km' ? 50 : /kmPrevios/.test(i.id) ? 1000 : /_precio$/.test(i.id) ? 100 : /_entrega$/.test(i.id) ? (S[i.id.slice(0, 2)].entregaMon === 'UYU' ? 1000 : 100) : i.dataset.inv ? (i.id[0] === 'e' ? .1 : .5) : 1;
  i.value = Math.min(+i.max, Math.max(+i.min, +(v + d * p).toFixed(3))); i.dispatchEvent(new Event('input', { bubbles: true }));
});
function reparto(cual, v) {
  const o = ['casa', 'lenta', 'rapida'].filter(k => k !== cual), resto = 100 - v, s = S[o[0]] + S[o[1]];
  S[cual] = v; S[o[0]] = s ? Math.round(resto * S[o[0]] / s) : o[0] === 'casa' ? resto : Math.round(resto / 2); S[o[1]] = resto - S[o[0]];
}
function autos() { // valores automáticos que se muestran en los campos vacíos
  return { 'ev.seguro': R.ev.seguroAnual, 'na.seguro': R.na.seguroAnual, 'ev.patente': R.ev.patente1, 'na.patente': R.na.patente1, 'ev.mantenimiento': R.ev.mantAnual, 'na.mantenimiento': R.na.mantAnual,
    'ev.precio': R.ev.precio, 'na.precio': R.na.precio, 'ev.kmPrevios': R.ev.previos, 'na.kmPrevios': R.na.previos, 'ev.gastosCompra': R.ev.gastosCompra, 'na.gastosCompra': R.na.gastosCompra,
    'ev.reventa': R.ev.pctFinal * 100, 'na.reventa': R.na.pctFinal * 100, 'ev.entregaPlata': enMon('ev', entregaUSD('ev')), 'na.entregaPlata': enMon('na', entregaUSD('na')), cargador: R.ev.cargador, bateriaCosto: S.ev.kwh * G.bateriaKwh };
}
function pintarControles(activo) {
  const A = autos();
  document.querySelectorAll('[data-r]').forEach(i => {
    const v = leer(i.dataset.r);
    if (i.type === 'radio') { i.checked = i.value === v; return; }
    if (i.type === 'range') { i.value = v; i.style.setProperty('--p', Math.max(0, Math.min(100, (v - i.min) / (i.max - i.min) * 100)) + '%'); return; }
    if (!activo && i === document.activeElement && i.type === 'number') return;
    i.value = v == null ? Math.round(A[i.dataset.r]) : i.tagName === 'SELECT' ? v : i.dataset.inv ? +alReves(v).toFixed(1) : +(+v).toFixed(3);
  });
  document.querySelectorAll('[data-nom]').forEach(e => e.textContent = nombreDe(e.dataset.nom));
  for (const k of ['ev', 'na']) { const f = R[k].fin; $('prest_' + k).hidden = !f;
    if (f) $(k + '_entregaH').textContent = f.capital < 1 ? 'Cubre todo el precio: no necesitás préstamo.' : `Es el ${num(f.entrega / R[k].precio * 100)}% del precio. Te prestan ${S[k].entregaMon === 'UYU' ? pes(f.capital) : usd(f.capital)}.`; }
  $('cambio').hidden = !S.cambiaBateria; $(S.cambiaBateria ? 'batSi' : 'batNo').checked = true;
  $('verUSD').checked = S.ver === 'USD'; $('verUYU').checked = S.ver === 'UYU';
  $('vistaSin').checked = S.vista === 'sin'; $('vistaCon').checked = S.vista === 'con';
  $('horario').disabled = S.casa === 0;
  for (const e of ESCENARIOS) $('esc_' + e.id).setAttribute('aria-pressed', escenario() === e.id);
  PARES.forEach((p, i) => { $('par_' + i).setAttribute('aria-pressed', esPar(p)); $('res_' + i).textContent = eqCorto(calcular(conPar(S, p), G)); });
  for (const k of ['ev', 'na']) pintarAuto(k);
  $('pieTc').textContent = num2(S.tc) + (S.tc === G.tc ? ' (BCU, 24/12/2026)' : ' (lo cambiaste vos)');
}
const escenario = () => ESCENARIOS.find(e => Object.entries(e.set).every(([c, v]) => S[c] === v))?.id ?? null;
const estadoDe = k => S[k].usado ? `Usado, ${S[k].edad} año${S[k].edad > 1 ? 's' : ''}` : '0 km';
function pintarAuto(k) {
  const a = S[k], x = R[k], otro = a.id === 'otro', cat = buscar(k, a.id), P = $('auto_' + k);
  $('nom_' + k).textContent = otro ? nombreDe(k) : a.nombre;
  $(a.usado ? k + '_esUsado' : k + '_nuevo').checked = true;
  $(k + '_nuevo').disabled = !!a.usados; [$(k + '_edad').min, $(k + '_edad').max] = edades(a);
  P.querySelectorAll('.siUsado').forEach(d => d.hidden = !a.usado);
  $('cn_' + k).hidden = !otro; if ($(k + '_nombre') !== document.activeElement) $(k + '_nombre').value = a.nombre;
  const sug = otro ? null : precioDe(k, { ...a, precio: null }, G), viejo = a.usado && a.kmPrevios == null ? ` Los km son un supuesto: ${num(G.usado.kmAnio)} por año.` : '';
  let t = otro ? 'Poné el precio que te piden y el consumo.' : a.precio != null ? (a.usado ? `Precio que pusiste vos. ${a.usados ? `Los avisos de ${ANIO_HOY - a.edad} andan en` : 'Lo esperable para esa edad es'} ${usd(sug)}.` : `Precio que pusiste vos. El de lista es ${usd(sug)}.`)
    : a.usados ? `Ya no se vende 0 km. ${a.usados.some(x => x[0] === ANIO_HOY - a.edad) ? `Es lo que piden por un ${ANIO_HOY - a.edad} en los avisos` : `No hay avisos de un ${ANIO_HOY - a.edad}: lo calculamos con los años vecinos`}. Poné el del que estés mirando.`
    : a.usado ? `Precio estimado por la edad: 0 km sale ${usd(a.precio0)}. Poné el del aviso que estés mirando.` : 'Precio de lista.';
  if (k === 'ev') t += ` Con la batería llena hace unos ${num(Math.round(x.autonomia / 10) * 10)} km.`;
  else if (cat?.hibrido) t += ' Es híbrido: se carga solo, con nafta.';
  $('pista_' + k).textContent = t + viejo;
  const o = [];
  if (a.usado && k === 'ev') { const q = garantiaBat(), kmQ = q.km - x.previos, an = q.an - a.edad;
    o.push(kmQ <= 0 || an <= 0 ? `La garantía de la batería ya estaría vencida: ${otro ? 'suele ser' : 'es'} de ${q.texto}.` : `A la batería le quedaría${an > 1 || kmQ < Infinity ? 'n' : ''} hasta ${an} año${an > 1 ? 's' : ''}${kmQ < Infinity ? ` o ${num(kmQ)} km` : ''} de garantía. Pedí por escrito que pasa al segundo dueño.`); }
  else if (cat?.aviso) o.push(cat.aviso);
  if (a.usado && a.pago === 'prestamo' && a.edad > 6 && (x.fin.entrega < x.precio / 2 - 1 || a.plazo > 36)) o.push('Con más de 6 años, BBVA financia hasta la mitad y en 36 meses.');
  if (a.usado && x.kmAlVender > 250000) o.push(`Cuando lo vendas va a tener ${num(x.kmAlVender)} km. Puede necesitar arreglos grandes que no sumamos.`);
  $('ojo_' + k).textContent = o.join(' '); $('ojo_' + k).hidden = !o.length;
}
const titulo = () => { const casi = Math.abs(R.ahorro) < R.na.total * .01, gana = !casi && R.ahorro > 0, pierde = !casi && R.ahorro < 0;
  if (R.sinReventa === 0) return pierde ? 'El eléctrico arranca más barato, pero termina costando más' : 'El eléctrico conviene desde el día 1';
  if (R.sinReventa) return `El eléctrico se paga en ${tiempo(R.sinReventa)}${pierde ? ', pero al venderlo terminás gastando más' : ''}`;
  return `El eléctrico no se paga en ${tiempo(R.N)}${gana ? ', pero al venderlo terminás gastando menos' : ''}`; };
function titular() {
  const N = tiempo(R.N), ah = R.ahorro, casi = Math.abs(ah) < R.na.total * .01;
  const t = titulo();
  const b = casi ? `En ${N}, los dos salen casi lo mismo: la diferencia es de ${plata(Math.abs(ah))}, contando lo que te dan al vender cada auto.`
    : `En ${N} gastás <strong>${plata(Math.abs(ah))}</strong> (${otra(Math.abs(ah))}) ${ah > 0 ? 'menos' : 'más'} que con el naftero, contando lo que te dan al vender cada auto.`;
  const con = R.conReventa === 0 ? 'el eléctrico va adelante desde el primer día.' : R.conReventa ? `el eléctrico queda adelante ${aLos(R.conReventa)}.` : `el eléctrico no queda adelante en ${N}.`;
  let c;
  if (R.sinReventa != null) c = `${R.sinReventa === 0 ? 'Sin contar la reventa, el eléctrico va adelante desde el primer día.' : 'Ese plazo no cuenta la reventa.'} Si la contás, ${con}`;
  else {
    const n = R.N, porDeuda = R.ev.acum[n] < R.na.acum[n];
    c = (porDeuda ? 'Sin contar la reventa venía gastando menos, pero al vender tenés que cancelar la deuda. ' : R.masAlla ? `Sin contar la reventa, recién se pagaría ${aLos(R.masAlla)}. ` : R.arrancaAbajo ? 'Sin contar la reventa, arranca gastando menos y después lo pasa. ' : 'Sin contar la reventa, tampoco se paga en 10 años. ') + 'Si la contás, ' + con;
  }
  $('titular').textContent = t; $('baja').innerHTML = b; $('baja2').textContent = c;
  const corto = `<b>${R.sinReventa === 0 ? 'Conviene desde el día 1' : R.sinReventa ? 'Se paga en ' + tiempo(R.sinReventa) : 'No se paga en ' + N}</b><span>${casi ? 'Salen casi lo mismo' : `${plata(Math.abs(ah))} ${ah > 0 ? 'menos' : 'más'} en ${N}`}</span>`;
  $('barraTxt').innerHTML = corto; $('vivo').innerHTML = corto;
  $('hTit').textContent = t; $('hBaja').textContent = paraVidrio().bajada;
  $('hAutos').innerHTML = ['ev', 'na'].map(k => `<span class="ley" style="--c:${COL[k]}">${esc(nombreDe(k))}, ${estadoDe(k)}, ${plata(R[k].precio)}: gastás ${plata(gastoMes(k))} por mes</span>`).join('');
}
const paraVidrio = () => { const ah = R.ahorro;
  const N = tiempo(R.N), P = patrimonio(R.N / 12), casi = Math.abs(ah) < R.na.total * .01;
  const auto = k => ({ nombre: nombreDe(k), precio: plata(R[k].precio), usado: S[k].usado, soloUsado: !!S[k].usados, edad: S[k].usado ? `${S[k].edad} año${S[k].edad > 1 ? 's' : ''}` : '', mes: plata(gastoMes(k)),
    queda: P[k].total < 0 ? `Al venderlo en ${N} te faltan ${plata(-P[k].total)} para cancelar el préstamo` : `Al venderlo en ${N} te quedan ${plata(P[k].total)}` });
  return { titular: titulo(), bajada: `Con ${num(S.km)} km por mes, en ${N} ${casi ? 'los dos salen casi lo mismo' : `gastás ${plata(Math.abs(ah))} ${ah > 0 ? 'menos' : 'más'} con el eléctrico`}, contando lo que te dan al venderlos.`,
    ev: auto('ev'), na: auto('na'),
    serieEv: R.serieEv, serieNa: R.serieNa, cruce: R.sinReventa || null, cruceTexto: R.sinReventa ? tiempo(R.sinReventa) : '', ejeAnios: S.anios, km: num(S.km), kmLargo: S.km >= 10000 ? '00.000' : '0.000', kmTope: S.km <= PASOS_KM[0] ? -1 : S.km >= PASOS_KM.at(-1) ? 1 : 0, moneda: S.ver }; };

/* gráfico */
const paso = (r, n) => { const b = r / n, p = 10 ** Math.floor(Math.log10(b)), f = b / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
let geo;
function grafico() {
  const c = $('graf'), W = c.clientWidth; if (!W) return;
  const H = c.clientHeight, n = R.N, con = S.vista === 'con', k = S.ver === 'USD' ? 1 : S.tc;
  const E = (con ? R.ev.neto.slice(0, n + 1) : R.serieEv).map(v => v * k), A = (con ? R.na.neto.slice(0, n + 1) : R.serieNa).map(v => v * k), be = con ? R.conReventa : R.sinReventa;
  let lo = Math.min(...E, ...A), hi = Math.max(...E, ...A); const st = paso(hi - lo || 1, 4); lo = Math.floor(lo / st) * st; hi = Math.ceil(hi / st) * st;
  const iz = 62, de = 92, ar = 30, ab = 32, X = m => iz + m / n * (W - iz - de), Y = v => ar + (hi - v) / (hi - lo) * (H - ar - ab);
  const eje = v => Math.abs(v) >= 1e6 ? num(v / 1e6, 2) + ' M' : num(v / 1000, 1) + ' mil';
  let g = ''; for (let v = lo; v <= hi + st / 2; v += st) g += `<path d="M${iz} ${Y(v)}H${W - de}" stroke="var(--linea)"/><text x="${iz - 8}" y="${Y(v) + 5}" text-anchor="end">${Math.abs(v) < 1e-6 ? 0 : eje(v)}</text>`;
  const cada = n / 12 > 6 && W < 520 ? 2 : 1;
  for (let a = 0; a <= n / 12; a += cada) g += `<text x="${X(a * 12)}" y="${H - 8}" text-anchor="middle">${a === 0 ? 'Hoy' : W < 520 ? a : 'Año ' + a}</text>`;
  const f = Math.max(0, Math.min(1, anim)) * n, i = Math.floor(f), r = f - i, en = s => s[i] + ((s[i + 1] ?? s[i]) - s[i]) * r;
  const linea = s => 'M' + s.slice(0, i + 1).map((v, m) => `${X(m).toFixed(1)} ${Y(v).toFixed(1)}`).join('L') + `L${X(f).toFixed(1)} ${Y(en(s)).toFixed(1)}`;
  let yE = Y(en(E)), yA = Y(en(A)); const d = 44 - Math.abs(yE - yA); let tE = yE, tA = yA; if (d > 0) { const u = yE <= yA ? -1 : 1; tE += u * d / 2; tA -= u * d / 2; }
  const brecha = `<path d="${linea(A)}L${linea(E).slice(1).split('L').reverse().join('L')}Z" fill="#fff" fill-opacity=".035"/>`;
  const mini = (col, x, y) => `<g transform="translate(${x + 5} ${y - 11}) scale(.95)"><path d="M1 14q-1-6 5-7L11 2q1-1 3-1h9q3 0 5 3l3 4q4 1 4 5v3H1z" fill="${col}"/><path d="M10 7l3-4h5v4zM20 3h3l4 4h-7z" fill="var(--bg)"/><circle cx="8" cy="17" r="3.6" fill="var(--ink)"/><circle cx="28" cy="17" r="3.6" fill="var(--ink)"/></g>`;
  const rot = (q, y) => `<text class="t" x="${X(f) + 6}" y="${y + 22}" style="font-size:13px">${QUIEN[q]}</text>`;
  let cruce = '';
  if (be != null && f >= be) { const x = X(be), y = Y(E[be]), izq = x > W * .5, lb = be === 0 ? 'Desde el día 1' : tiempo(be);
    cruce = `<path d="M${x} ${y}V${H - ab}" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="4 5"/><circle class="pulso" cx="${x}" cy="${y}" r="9" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="8" fill="#0b0b0e" stroke="#fff" stroke-width="2.5"/><text class="t" x="${izq ? x - 8 : x + 8}" y="${H - ab - 10}" text-anchor="${izq ? 'end' : 'start'}">${lb}</text>`; }
  c.querySelector('svg')?.remove();
  c.insertAdjacentHTML('afterbegin', `<svg role="img" aria-label="Gasto acumulado en ${tiempo(n)}. ${be === 0 ? 'El eléctrico va por debajo desde el primer día.' : be ? 'El eléctrico queda por debajo ' + aLos(be) + '.' : 'El eléctrico no queda por debajo.'}">${g}${brecha}<path d="${linea(A)}" fill="none" stroke="var(--na)" stroke-width="3.5" stroke-linejoin="round"/><path d="${linea(E)}" fill="none" stroke="var(--ev)" stroke-width="3.5" stroke-linejoin="round"/>${cruce}<path id="guia" stroke="var(--ink)" stroke-width="1.5"/>${mini('var(--na)', X(f), tA)}${rot('na', tA)}${mini('var(--ev)', X(f), tE)}${rot('ev', tE)}</svg>`);
  geo = { iz, W, de, n, E, A, X, H, ab, k };
}
function animar() {
  cancelAnimationFrame(idAnim);
  if (quieto.matches) { anim = 1; grafico(); return; }
  const t0 = performance.now(), dur = 1700;
  const t = now => { const p = Math.min(1, (now - t0) / dur); anim = p < .5 ? 2 * p * p : 1 - ((-2 * p + 2) ** 2) / 2; grafico(); if (p < 1) idAnim = requestAnimationFrame(t); };
  idAnim = requestAnimationFrame(t);
}
const tip = document.createElement('div'); tip.id = 'tip'; tip.hidden = true; $('graf').append(tip);
const mirar = e => {
  const b = $('graf').getBoundingClientRect(), g = geo, m = Math.round((e.clientX - b.left - g.iz) / (g.W - g.iz - g.de) * g.n);
  if (m < 0 || m > g.n) { tip.hidden = true; $('guia')?.removeAttribute('d'); return; }
  const d = (g.A[m] - g.E[m]) / g.k; tip.hidden = false;
  tip.innerHTML = `<b>${m ? tiempo(m) : 'El día de la compra'}</b><br>Eléctrico: ${plata(g.E[m] / g.k)}<br>Nafta: ${plata(g.A[m] / g.k)}<br>El eléctrico va ${plata(Math.abs(d))} ${d >= 0 ? 'abajo' : 'arriba'}`;
  tip.style.left = Math.max(0, Math.min(b.width - tip.offsetWidth, g.X(m) + (g.X(m) > g.W / 2 ? -tip.offsetWidth - 12 : 12))) + 'px';
  $('guia')?.setAttribute('d', `M${g.X(m)} 20V${g.H - g.ab}`);
};
const cerrarTip = () => { tip.hidden = true; $('guia')?.removeAttribute('d'); };
$('graf').addEventListener('pointermove', mirar); $('graf').addEventListener('pointerdown', mirar);
$('graf').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') cerrarTip(); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('#graf')) cerrarTip(); });

function resumen() {
  $('leyEv').textContent = nombreDe('ev'); $('leyNa').textContent = nombreDe('na');
  $('notaGraf').textContent = S.vista === 'sin' ? 'Todo lo que pusiste hasta cada mes, sin restar lo que valen los autos. Más abajo es más barato.' : 'Lo que te habría costado cada auto si lo vendieras ese mes. Más abajo es más barato.';
  $('cifras').innerHTML = `<div><span>Cada km en eléctrico</span><b class="num">${chico(R.ev.porKm)}</b><span>todo incluido, con la reventa</span></div><div><span>Cada km a nafta</span><b class="num">${chico(R.na.porKm)}</b><span>todo incluido, con la reventa</span></div>`;
  const av = [], kmT = R.ev.kmAlVender, antes = R.ev.previos, q = garantiaBat(), edad = S.ev.usado ? S.ev.edad : 0;
  if (kmT > q.km && antes < q.km && edad < q.an && !S.cambiaBateria) av.push(`<div class="aviso">${antes ? 'El eléctrico va a llegar a' : 'Vas a hacer'} ${num(kmT)} km. La garantía de la batería ${S.ev.id === 'otro' ? 'suele cubrir' : 'cubre'} ${num(q.km)}, y llegás a eso ${aLos(Math.max(1, Math.floor((q.km - antes) / S.km)))}. No sumamos un cambio de batería.<br><button type="button" class="btn" id="sumarBat">Sumar el cambio al llegar a los ${num(q.km)} km</button></div>`);
  if (S.cambiaBateria && S.bateriaAnio * 12 > R.N) av.push(`<div class="aviso">El cambio de batería cae en el año ${S.bateriaAnio}, después de que vendés el auto. No entra en la cuenta.</div>`);
  if (S.cambiaBateria && S.bateriaAnio * 12 === R.N) av.push(`<div class="aviso">El cambio de batería cae justo cuando vendés el auto. Lo sumamos igual, aunque capaz que no llegás a pagarlo.</div>`);
  if (S.cambiaBateria && S.km * R.N - S.bateriaAnio * 12 * S.km > q.km) av.push(`<div class="aviso">Después de cambiar la batería vas a hacer ${num(S.km * R.N - S.bateriaAnio * 12 * S.km)} km más, por encima de los ${num(q.km)} que cubriría la garantía. Sumamos un solo cambio.</div>`);
  const aut = R.ev.autonomia;
  if (S.km / 25 > aut * .8) av.push(`<div class="aviso">Son unos ${num(S.km / 25)} km por día, contando 25 días por mes. Este eléctrico hace cerca de ${num(aut)} km con la batería llena, así que ${S.km / 25 > aut ? 'vas a tener que cargarlo más de una vez por día' : 'vas a llegar muy justo'}.</div>`);
  $('avisos').innerHTML = av.join('');
  const filas = []; for (let a = 0; a <= R.N / 12; a++) { const m = a * 12; filas.push(`<tr><td>${a ? 'Año ' + a : 'Hoy'}</td>${[R.serieEv[m], R.serieNa[m], R.ev.neto[m], R.na.neto[m]].map(v => `<td class="der">${plata(v)}</td>`).join('')}</tr>`); }
  $('tablaAnios').innerHTML = `<thead><tr><th>Al final de</th><th class="der">Eléctrico, sin reventa</th><th class="der">Nafta, sin reventa</th><th class="der">Eléctrico, con reventa</th><th class="der">Nafta, con reventa</th></tr></thead><tbody>${filas.join('')}</tbody>`;
}
// Al final del año a: lo que vale cada auto, la deuda pendiente y lo que te queda en la mano al venderlo.
// «sobra» es lo que se gastó de menos frente al otro: se muestra aparte, nunca sumado.
function patrimonio(a) {
  const m = a * 12, f = k => { const x = R[k], deuda = x.fin ? x.fin.saldos[m] : 0, neto = x.neto[m]; return { valor: x.acum[m] + deuda - neto, deuda, gastado: x.acum[m] }; };
  const e = f('ev'), n = f('na'), mayor = Math.max(e.gastado, n.gastado);
  for (const x of [e, n]) { x.sobra = mayor - x.gastado; x.total = x.valor - x.deuda; }
  return { ev: e, na: n };
}
function queda() {
  const N = R.N / 12, P = patrimonio(N), d = P.ev.total - P.na.total, T = tiempo(R.N), deben = P.ev.deuda > 1 || P.na.deuda > 1;
  $('hPat').textContent = `Lo que te queda si lo vendés en ${T}`;
  $('patTxt').textContent = Math.abs(d) < 100 ? 'Al venderlo te queda casi lo mismo con los dos.' : `Al venderlo te queda más con el ${d > 0 ? 'eléctrico' : 'naftero'}: ${plata(Math.abs(d))} de diferencia${deben ? ', después de cancelar lo que debas' : ''}.`;
  $('queda').innerHTML = ['ev', 'na'].map(k => { const x = P[k], falta = x.total < 0;
    return `<div style="--c:${COL[k]}"><p class="cual">${esc(nombreDe(k))}</p><b class="num">${plata(Math.abs(x.total))}</b><p class="nota">${falta ? 'te faltan: vendiéndolo no alcanza para cancelar el préstamo' : 'te quedan al venderlo, estimado'}</p>
    ${x.deuda > 1 ? `<dl><div><dt>Te dan por el auto</dt><dd>${plata(x.valor)}</dd></div><div><dt>Menos lo que todavía debés</dt><dd>−${plata(x.deuda)}</dd></div></dl>` : ''}
    <p class="nota">Hoy lo pagás ${plata(R[k].precio)}. Pierde ${plata(R[k].precio - x.valor)} de valor, el ${num((1 - x.valor / R[k].precio) * 100)}%.</p></div>`; }).join('');
  const menos = P.ev.sobra > P.na.sobra ? 'ev' : 'na', s = P[menos].sobra;
  $('quedaAparte').innerHTML = `<strong>Aparte, lo que gastaste.</strong> ${s < 100 ? `En ${T} pusiste casi la misma plata con los dos.` : `En ${T} pusiste ${plata(s)} menos con el ${menos === 'ev' ? 'eléctrico' : 'naftero'}, contando ${R.ev.fin || R.na.fin ? 'lo que pagaste del auto y del préstamo' : 'la compra'} y todos los gastos de uso.`} No está sumado arriba.`;
  const años = Array.from({ length: N + 1 }, (_, a) => a), V = años.map(patrimonio), mx = Math.max(...V.flatMap(v => [v.ev.valor, v.na.valor]));
  const corto = v => { const x = S.ver === 'USD' ? v : v * S.tc; return x >= 1e6 ? num(x / 1e6, 2) + ' M' : num(x / 1000, 1) + ' mil'; };
  $('valores').innerHTML = `<div class="cols" style="--n:${N + 1}" role="img" aria-label="Valor de cada auto por año. Al final, eléctrico ${plata(P.ev.valor)} y nafta ${plata(P.na.valor)}.">${V.map((v, a) => `<div><div class="par">${['ev', 'na'].map(k => `<span style="--c:${COL[k]};--h:${(v[k].valor / mx * 100).toFixed(1)}%" title="${QUIEN[k]}: ${plata(v[k].valor)}"><em>${corto(v[k].valor)}</em><i></i></span>`).join('')}</div><small>${a ? 'Año ' + a : 'Hoy'}</small></div>`).join('')}</div>`;
  $('patNota').textContent = `En ${S.ver === 'USD' ? 'dólares' : 'pesos de hoy'}. Es lo que te darían por cada auto ese año, no lo que se pide en un aviso. Usamos el mismo porcentaje para todos los eléctricos y otro para todos los nafteros e híbridos. Una marca nueva o poco vendida puede perder más valor. Se ajusta en «Lo que te dan al vender».`;
}
// Gasto mensual: promedio de usar el auto en todo el período, más la primera cuota si hay préstamo
const cuotaMes = k => R[k].fin ? R[k].fin.cuota + R[k].fin.vida[1] : 0, gastoMes = k => R[k].usoMes + cuotaMes(k);
function porMes() {
  const e = gastoMes('ev'), n = gastoMes('na'), d = n - e, hayCuota = cuotaMes('ev') || cuotaMes('na');
  $('mesTxt').innerHTML = Math.abs(d) < 5 ? 'Por mes gastás casi lo mismo con los dos.' : `Con el ${d > 0 ? 'eléctrico' : 'naftero'} gastás <strong>${plata(Math.abs(d))} menos por mes</strong>.`;
  const L = [['energia', { ev: 'Electricidad', na: 'Nafta' }], ['seguro', 'Seguro'], ['patente', 'Patente'], ['mantenimiento', 'Service, cubiertas y frenos']];
  $('porMes').innerHTML = ['ev', 'na'].map(k => { const x = R[k], una = x.gastosCompra + x.cargador + (x.fin ? x.fin.gastos : 0);
    return `<div style="--c:${COL[k]}"><p class="cual">${esc(nombreDe(k))}</p><b class="num">${plata(gastoMes(k))}</b><p class="nota">por mes (${otra(gastoMes(k))})</p>
    <dl>${L.map(([c, t]) => `<div><dt>${t[k] || t}</dt><dd>${plata(x.partes[c] / R.N)}</dd></div>`).join('')}${x.fin ? `<div><dt>Cuota del préstamo y seguro de vida, ${S[k].plazo} meses</dt><dd>${plata(cuotaMes(k))}</dd></div>` : ''}</dl>
    <p class="nota">Aparte, una sola vez: ${x.fin ? `${plata(x.fin.entrega)} de entrega` : `${plata(x.precio)} del auto`} y ${plata(una)} de ${x.cargador ? 'cargador y ' : ''}gastos de compra${x.fin ? ' y del préstamo' : ''}.</p></div>`; }).join('');
  $('mesNota').textContent = `Es el promedio de ${tiempo(R.N)} haciendo ${num(S.km)} km por mes. La patente y el seguro se pagan por año o en cuotas, acá van repartidos por mes.${hayCuota ? ' La cuota es la primera.' : ''}${S.cambiaBateria ? ' El cambio de batería no está incluido.' : ''}`;
}
/* ---------- qué trae, autonomía y batería ---------- */
const SEGURIDAD = [['esc', 'Control de estabilidad'], ['aeb', 'Frenado automático de emergencia'], ['lka', 'Ayuda para mantener el carril'], ['acc', 'Crucero adaptativo'], ['bsm', 'Aviso de punto ciego']];
const COMODIDAD = [['cp', 'Apple CarPlay'], ['techo', 'Techo panorámico o solar'], ['alea', 'Llantas de aleación'], ['sens', 'Sensores de estacionamiento']];
const minus = t => /^Apple/.test(t) ? t : t[0].toLowerCase() + t.slice(1);
const ficha = k => buscar(k, S[k].id) || {};
const ORG = { L: 'Latin NCAP', E: 'Euro NCAP' };
const estrellas = n => `<span class="estr" role="img" aria-label="${n} de 5 estrellas">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
function fuertes(k) {
  const o = k === 'ev' ? 'na' : 'ev', A = ficha(k), B = ficha(o), a = A.eq, b = B.eq, L = [];
  const dp = R[o].precio - R[k].precio, dm = gastoMes(o) - gastoMes(k);
  if (dp > R[o].precio * .03) L.push(`Sale ${plata(dp)} menos al comprarlo.`);
  if (dm >= 10) L.push(`Gastás ${plata(dm)} menos por mes.`);
  if (A.nc && B.nc && A.nc.o === B.nc.o && A.nc.a >= 2020 && B.nc.a >= 2020 && A.nc.e[0] > B.nc.e[0]) L.push(`Sacó más estrellas en ${ORG[A.nc.o]}: ${A.nc.e[0]} contra ${B.nc.e[0]}.`);
  if (a && b) {
    if (a.a > b.a) L.push(`Trae ${a.a} airbags. El otro, ${b.a}.`);
    const mas = X => X.filter(([c]) => a.s.includes(c) && !b.s.includes(c)).map(x => minus(x[1])), s = mas(SEGURIDAD), c = mas(COMODIDAD);
    if (a.s.includes('c360') && !b.s.includes('c360')) c.unshift('cámara 360°'); else if (a.s.includes('cam') && !b.s.includes('cam')) c.unshift('cámara de retroceso');
    if (s.length) L.push(`En seguridad suma ${enLista(s)}.`);
    if (c.length) L.push(`En comodidad suma ${enLista(c)}.`);
    if (typeof a.b === 'number' && typeof b.b === 'number' && a.b - b.b >= 20) L.push(`Tiene ${num(a.b - b.b)} litros más de baúl.`);
    if (a.p && b.p && a.p - b.p >= 1) L.push(`Pantalla más grande: ${num(a.p, 1)} pulgadas contra ${num(b.p, 1)}.`);
  }
  return L;
}
const enLista = l => l.length < 2 ? l[0] : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
function trae() {
  const E = { ev: ficha('ev'), na: ficha('na') };
  $('fuertes').innerHTML = ['ev', 'na'].map(k => { const l = fuertes(k);
    return `<div style="--c:${COL[k]}"><p class="cual">${esc(nombreDe(k))}</p>${l.length ? `<ul>${l.map(t => `<li>${t}</li>`).join('')}</ul>` : '<p class="nota">Con estos datos no encontramos algo en lo que le gane al otro.</p>'}</div>`; }).join('');
  const fila = (t, f) => `<tr><th scope="row">${t}</th>${['ev', 'na'].map(k => `<td>${f(E[k], k)}</td>`).join('')}</tr>`;
  const sd = '<span class="sd">Sin dato</span>', si = c => x => !x.eq ? sd : x.eq.s.includes(c) ? 'Sí' : '<span class="sd">No figura</span>';
  const nc = x => { const n = x.nc; if (!n) return `<span class="sd">${x.usados ? 'Sin dato' : 'Sin prueba'}</span>`;
    const dif = n.n != null && x.eq && n.n !== x.eq.a ? ` Probaron uno con ${n.n} airbags y este trae ${x.eq.a}.` : '', viejo = n.o === 'L' && n.a < 2020 ? ' Prueba vieja, menos exigente.' : '', eu = n.o === 'E' ? ' El de acá puede venir distinto.' : '';
    return `${estrellas(n.e[0])}${n.e.length > 1 ? `<small>Adultos ${n.e[0]}, niños ${n.e[1]}</small>` : ''}<small><a href="${esc(n.u)}" target="_blank" rel="noopener">${ORG[n.o]}, ${n.a}</a>.${eu}${n.t ? ' ' + esc(n.t) : ''}${dif}${viejo}</small>`; };
  const g = t => `<tr class="gr"><th colspan="3" scope="colgroup">${t}</th></tr>`;
  $('equipo').innerHTML = `<table class="equi"><colgroup><col><col><col></colgroup><thead><tr><td></td>${['ev', 'na'].map(k => `<th scope="col"><span class="ley" style="--c:${COL[k]}">${esc(nombreDe(k))}</span></th>`).join('')}</tr></thead><tbody>`
    + g('Seguridad') + fila('Estrellas en choques', nc) + fila('Airbags', x => x.eq ? x.eq.a : sd) + SEGURIDAD.map(([c, t]) => fila(t, si(c))).join('')
    + g('Espacio y comodidad') + fila('Baúl', x => x.eq?.b ? `${typeof x.eq.b === 'number' ? num(x.eq.b) : x.eq.b} litros` : sd) + fila('Pantalla', x => x.eq?.p ? `${num(x.eq.p, 2)} pulgadas` : !x.eq ? sd : '<span class="sd">No figura</span>')
    + fila('Cámara', x => !x.eq ? sd : x.eq.s.includes('c360') ? '360°' : x.eq.s.includes('cam') ? 'De retroceso' : '<span class="sd">No figura</span>') + COMODIDAD.map(([c, t]) => fila(t, si(c))).join('')
    + fila('De dónde sale', x => x.eq ? `<a href="${esc(x.eq.u)}" target="_blank" rel="noopener">Autoblog, ${esc(fecha(x.eq.f))}</a>${x.eq.v ? `<small>${esc(x.eq.v)}</small>` : ''}` : sd) + '</tbody></table>';
  const us = ['ev', 'na'].some(k => S[k].usado);
  $('equipoNota').textContent = `«No figura» quiere decir que la nota de lanzamiento no lo nombra. Puede traerlo igual: confirmalo con el vendedor. Latin NCAP y Euro NCAP prueban distinto, así que sus estrellas no se comparan entre sí.${us ? ' Es el equipamiento del 0 km. Un usado puede traer otra cosa.' : ''}`;
}
// Porcentaje de batería que quedaría. Los ritmos son los que midió Geotab
function salud() {
  const a = S.ev, N = S.anios, edad = a.usado ? a.edad : 0;
  const mezcla = (a.ciudad * S.ciudad + a.ruta * (100 - S.ciudad)) / 100 * (1 + S.ajusteConsumo / 100), dia = S.km / 30.4 * mezcla / a.kwh;
  const caso = S.rapida > 12 ? 'rapida' : dia < 15 ? 'poco' : 'medio', ritmo = G.usado.degradacion;
  const hoy = Math.max(0, 100 - G.usado.degradacion * edad), cambio = S.cambiaBateria && S.bateriaAnio <= N ? S.bateriaAnio : null;
  const en = (y, r = ritmo) => Math.max(0, cambio && y >= cambio ? 100 - r * (y - cambio) : hoy - r * y);
  return { caso, ritmo, hoy, edad, cambio, en, N, mezcla };
}
function bateria() {
  const a = S.ev, A = ficha('ev'), h = salud(), aj = 1 + S.ajusteConsumo / 100, km = (c, p = h.hoy) => a.kwh * p / 100 / c * 100, r10 = x => num(Math.round(x / 5) * 5);
  const ci = km(a.ciudad * aj), ru = km(a.ruta * aj), mi = km(h.mezcla), dec = A.dec && a.kwh === A.kwh ? A.dec : [];
  const mx = Math.max(ci, ru, mi, ...dec.map(d => d[0])), bar = (t, s, v, c) => `<div><p>${t}<small>${s}</small></p><div class="bar" style="--c:${c}"><i style="width:${(v / mx * (innerWidth < 760 ? 58 : 72)).toFixed(1)}%"></i>${r10(v)} km</div></div>`;
  $('autTxt').innerHTML = `${esc(nombreDe('ev'))}: con tu mezcla de ciudad y ruta haría unos <strong>${r10(mi)} km</strong> con la batería llena${dec.length ? `. La marca declara ${enLista(dec.map(d => `${num(d[0])} km${d[1] ? ' en ciclo ' + d[1] : ''}`))}` : ''}.`;
  const prop = a.ciudad !== A.ciudad || a.ruta !== A.ruta, base = a.id === 'otro' || prop ? 'Con el consumo que pusiste vos' : { este: 'Medido en una prueba de prensa', otra: 'Medido en otra versión de este auto', est: 'Estimado, no hay medición de este auto' }[A.cm];
  $('autonomia').innerHTML = (dec.length ? dec.map(([v, c]) => bar('Lo que declara la marca', c ? 'Ciclo ' + c : 'Ciclo no confirmado', v, '#8d8d99')).join('') : `<div><p>Lo que declara la marca</p><p class="nota">Sin dato para esta batería</p></div>`)
    + bar('En ciudad', `${num(alReves(a.ciudad * aj), 1)} km por kWh`, ci, COL.ev) + bar('En ruta', `${num(alReves(a.ruta * aj), 1)} km por kWh`, ru, COL.ev) + bar('Con tu mezcla', `${num(S.ciudad)}% ciudad y ${num(100 - S.ciudad)}% ruta`, mi, COL.ev);
  $('autNota').textContent = `${base}. Es de llena a vacía: en la práctica se usa menos, porque casi nadie la vacía. Con frío, aire acondicionado o a más de 110 km/h baja. ${dec.some(d => d[1]) ? 'La marca mide en laboratorio: CLTC es el ciclo chino y NEDC uno viejo, los dos dan de más. WLTP es el que más se acerca.' : ''}${h.edad ? ` Ya descuenta los ${h.edad} año${h.edad > 1 ? 's' : ''} que tiene la batería.` : ''}`;
  const fin = h.en(h.N), lo = h.en(h.N, 3), hi = h.en(h.N, 1.5), tot = h.edad + h.N, T = tiempo(h.N * 12);
  $('batTxt').innerHTML = `En ${T} le quedaría cerca del <strong>${num(fin)}%</strong>, entre ${num(lo)}% y ${num(hi)}%. Con eso haría unos ${r10(km(h.mezcla, fin))} km con tu mezcla.`;
  $('batAnios').innerHTML = `<div class="cols una" style="--n:${h.N + 1}" role="img" aria-label="Batería que quedaría por año. Al final, ${num(fin)}%.">${Array.from({ length: h.N + 1 }, (_, y) => `<div><div class="par"><span style="--c:${COL.ev};--h:${h.en(y).toFixed(1)}%"><em>${num(h.en(y))}%</em><i></i></span></div><small>${y ? 'Año ' + y : 'Hoy'}</small></div>`).join('')}</div>`;
  const q = garantiaBat();
  $('batNota').innerHTML = `Es una estimación, no un dato de este auto. Sale de <a href="https://www.geotab.com/blog/ev-battery-health/" target="_blank" rel="noopener">lo que midió Geotab</a> en 22.700 eléctricos, con pocas marcas chinas. `
    + `Usamos el promedio, ${num(h.ritmo, 1)}% menos por año. ${{ rapida: `Con ${num(S.rapida)}% de carga rápida tirarías a la parte baja: a los que la usan seguido les midieron hasta 3% por año.`, poco: 'Con tus km y poca carga rápida tirarías a la parte alta: a los que la usan poco les midieron 1,5% por año.', medio: 'Lo que más la gasta es la carga rápida: a los que la usan seguido les midieron hasta 3% por año. Hacer más km también suma, pero menos.' }[h.caso]}`
    + `${tot > 8 ? ' Pasados los 8 años hay pocos datos.' : ''}${h.cambio ? ` Cuenta el cambio de batería en el año ${h.cambio}.` : ''} La garantía de la batería ${a.id === 'otro' ? 'suele ser' : 'es'} de ${esc(q.texto)}.`;
}
function desglose() {
  const a = R.ev, b = R.na, hay = k => Math.abs(a.partes[k]) + Math.abs(b.partes[k]) > .5;
  const F = [['compra', 'El auto', 'Lo que pagás por cada uno'], ['financ', 'Costo del préstamo', 'Intereses con IVA, gastos y seguro de vida'], ['energia', 'Energía', 'Luz o nafta'], ['seguro', 'Seguro', 'Total, o contra terceros en los más viejos'], ['patente', 'Patente', 'Con 20% de descuento por contado'], ['mantenimiento', 'Mantenimiento', 'Service, cubiertas, frenos y batería de 12\u00a0V'], ['cargador', 'Cargador', 'Equipo e instalación en casa'], ['gastosCompra', 'Gastos de compra', 'Matrícula, o transferencia si es usado'], ['bateria', 'Cambio de batería', 'La batería principal']].filter(f => hay(f[0]));
  const mx = Math.max(a.total, b.total, ...F.flatMap(f => [a.partes[f[0]], b.partes[f[0]]]));
  const bar = (v, k, resta) => `<div class="bar${resta ? ' resta' : ''}" style="--c:${COL[k]}"><i style="width:${Math.max(0, Math.abs(v) / mx * (innerWidth < 600 ? 58 : 68)).toFixed(2)}%"></i>${resta ? '−' : v < -.5 ? '−' : ''}${plata(Math.abs(v))}</div>`;
  $('hDes').textContent = `En qué se va la plata en ${tiempo(R.N)}`;
  $('desglose').innerHTML = `<p><span class="ley" style="--c:var(--ev)">Eléctrico</span><span class="ley" style="--c:var(--na)">Nafta</span></p>` + F.map(([k, t, s]) => `<div><p>${t}<small>${s}</small></p><div>${bar(a.partes[k], 'ev')}${bar(b.partes[k], 'na')}</div></div>`).join('')
    + `<div><p>Lo que te dan al venderlo<small>Se resta: ${num(a.pctFinal * 100)}% y ${num(b.pctFinal * 100)}% del precio</small></p><div>${bar(a.reventa, 'ev', 1)}${bar(b.reventa, 'na', 1)}</div></div><div class="total"><p>Total</p><div>${bar(a.total, 'ev')}${bar(b.total, 'na')}</div></div>`;
  const con = ['ev', 'na'].filter(k => R[k].fin); $('prestamo').hidden = !con.length;
  if (!con.length) return;
  const mon = (k, x, d) => S[k].moneda === 'USD' ? 'USD ' + num(x, d) : S[k].moneda === 'UYU' ? '$ ' + num(x * S.tc) : num(x * S.tc / G.ui) + ' UI';
  const K = calcular(S, G, { contado: true }), x = R.sinReventa, y = K.sinReventa, T = v => v === 0 ? 'desde el día 1' : 'en ' + tiempo(v);
  const at = x == null && y == null ? 'Ni al contado ni con préstamo se paga en el plazo elegido.' : x == null ? `Al contado conviene ${T(y)}. Con préstamo no llega a pagarse en ${tiempo(R.N)}.` : y == null ? `Con préstamo conviene ${T(x)}. Al contado no llega a pagarse en ${tiempo(R.N)}.` : x === y ? `Da lo mismo: también al contado conviene ${T(y)}.` : `Al contado conviene ${T(y)}. Con préstamo, ${T(x)}.`;
  const cab = x != null && y != null && x !== y ? (x > y ? 'Se atrasa ' : 'Se adelanta ') + tiempo(Math.abs(x - y)) : x == null && y != null ? 'Lo atrasa fuera del plazo' : y == null && x != null ? 'Lo adelanta' : 'No lo mueve';
  $('prestamo').innerHTML = con.map(k => { const f = R[k].fin; return `<div><p class="cual" style="--c:${COL[k]}">Cuota del ${k === 'ev' ? 'eléctrico' : 'naftero'}</p><b class="num">${mon(k, f.cuota)}</b><p class="nota">por mes, ${S[k].plazo} meses. ${S[k].moneda === 'UI' ? `Hoy son $ ${num(f.cuota * S.tc)} y suben con la inflación. ` : ''}Entrega: ${plata(f.entrega)}. Intereses con IVA en todo el préstamo: ${mon(k, f.interesTotal)}.${R[k].saldoFinal > 1 ? ` Al vender el auto cancelás ${plata(R[k].saldoFinal)} que todavía debés.` : ''}</p></div>`; }).join('') + `<div><p style="font-weight:800;margin-bottom:8px">Pagar con préstamo, ¿cuánto mueve el equilibrio?</p><b>${cab}</b><p class="nota">${at}</p></div>`;
}
function sensibilidad() {
  const c = (o) => { const e = { ...S, ev: { ...S.ev }, na: { ...S.na } }; o(e); return calcular(e, G); };
  const calle = v => e => { const s = S.lenta + S.rapida; e.casa = 100 - v; e.lenta = s ? v * S.lenta / s : v / 2; e.rapida = v - e.lenta; };
  const algun = S.ev.pago === 'prestamo' || S.na.pago === 'prestamo';
  const tasa = d => e => { for (const k of ['ev', 'na']) { if (!algun) e[k].pago = 'prestamo'; e[k].tasa = Math.max(0, e[k].tasa + d); } };
  // Cada fila: qué cambia, un detalle y cómo queda la cuenta. Las que ya son tu caso no se muestran
  const L = [
    [[`Si hacés la mitad de km`, `${num(S.km / 2)} por mes`, c(e => e.km = S.km / 2)], [`Si hacés el doble de km`, `${num(S.km * 2)} por mes`, c(e => e.km = S.km * 2)]],
    [['Si la nafta baja 20%', `$ ${num(S.nafta * .8, 1)} el litro`, c(e => e.nafta *= .8)], ['Si la nafta sube 20%', `$ ${num(S.nafta * 1.2, 1)} el litro`, c(e => e.nafta *= 1.2)]],
    [S.casa < 100 && ['Si cargás siempre en casa', '', c(calle(0))], S.casa > 0 && ['Si cargás siempre en la calle', R.ev.cargador ? 'La luz sale más cara, pero no comprás cargador' : 'La luz sale más cara', c(calle(100))]],
    algun && [['Si la tasa del préstamo baja 3 puntos', '', c(tasa(-3))], ['Si la tasa del préstamo sube 3 puntos', '', c(tasa(3))]],
    [['Si conseguís el eléctrico 10% más barato', usd(R.ev.precio * .9), c(e => e.ev.precio = R.ev.precio * .9)], ['Si el eléctrico te sale 10% más caro', usd(R.ev.precio * 1.1), c(e => e.ev.precio = R.ev.precio * 1.1)]],
    [['Si vendés mal el eléctrico', '', c(e => { e.ev.reventa = conserva('ev', S.ev, 'pesimista', R.N, G) * 100; })], ['Si vendés bien el eléctrico', '', c(e => { e.ev.reventa = conserva('ev', S.ev, 'optimista', R.N, G) * 100; })]]
  ].filter(Boolean).map(g => g.filter(Boolean));
  const mueve = g => Math.max(...g.map(f => Math.abs(f[2].ahorro - R.ahorro)));
  L.sort((a, b) => mueve(b) - mueve(a));
  const T = tiempo(R.N), mx = Math.max(1, Math.abs(R.ahorro), ...L.flat().map(f => Math.abs(f[2].ahorro)));
  const paga = r => r.sinReventa === 0 ? 'El eléctrico se paga desde el día 1' : r.sinReventa ? `El eléctrico se paga en ${tiempo(r.sinReventa)}` : `El eléctrico no se paga antes de venderlo`;
  const fila = ([t, d, r], hoy) => { const x = r.ahorro, k = x >= 0 ? 'ev' : 'na';
    return `<div${hoy ? ' class="hoy"' : ''}><p>${t}${d ? `<small>${d}</small>` : ''}</p><div><p class="num">${Math.abs(x) < 1 ? 'Gastás lo mismo con los dos' : `Gastás ${plata(Math.abs(x))} menos con el ${k === 'ev' ? 'eléctrico' : 'naftero'}`}<small>${paga(r)}</small></p><i class="tira" style="--c:${COL[k]};width:${(Math.abs(x) / mx * 100).toFixed(1)}%"></i></div></div>`; };
  $('senNota').textContent = `Cambiamos una sola cosa por vez y dejamos el resto igual. Es todo lo que gastás en ${T}, ya restado lo que te dan al vender cada auto.`;
  $('sensibilidad').innerHTML = fila(['Con tus datos de ahora', '', R], 1) + L.map(g => g.map(f => fila(f)).join('')).join('');
}
function todo(grande) {
  cuidarOtro('ev'); cuidarOtro('na'); R = calcular(S, G);
  pintarControles(); titular(); vidrio?.actualizar(paraVidrio()); resumen(); porMes(); queda(); trae(); bateria(); desglose(); sensibilidad();
  if (grande) animar(); else { cancelAnimationFrame(idAnim); anim = 1; grafico(); }
  try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch {}
}

/* ---------- eventos ---------- */
document.addEventListener('input', e => {
  const i = e.target, r = i.dataset.r;
  if (i.id === 'eBusca' || i.name === 'orden') return listar();
  const nk = i.id.match(/^(ev|na)_nombre$/); if (nk) { S[nk[1]].nombre = i.value.slice(0, 40); return todo(); }
  const uk = i.name.match(/^(ev|na)_usado$/);
  if (uk) { const k = uk[1], a = S[k], u = i.value === '1';
    S[k] = conEstado(k, a, u); return todo(true); }
  if (i.name === 'ver') { S.ver = i.value; return todo(); }
  if (i.name === 'vista') { S.vista = i.value; return todo(true); }
  if (i.name === 'bat') { S.cambiaBateria = i.value === 'si'; return todo(); }
  if (!r) return;
  if (r.endsWith('.entregaMon')) { // se pasa el monto a la otra moneda
    const a = S[r.slice(0, 2)]; if (a.entregaPlata != null && a.entregaMon !== i.value) a.entregaPlata = i.value === 'UYU' ? Math.round(a.entregaPlata * S.tc) : Math.round(a.entregaPlata / S.tc);
  }
  if (i.tagName === 'SELECT' || i.type === 'radio') {
    poner(r, i.value);
    if (r.endsWith('.moneda')) S[r.slice(0, 2)].tasa = tasaDe(r.slice(0, 2), S[r.slice(0, 2)]);
    return todo(i.type === 'radio');
  }
  if (i.value.trim() === '') { if (i.dataset.auto && !(r.endsWith('.precio') && S[r.slice(0, 2)].id === 'otro')) { poner(r, null); todo(); } return; }
  let v = +i.value; if (!isFinite(v)) return;
  v = Math.min(+i.max, Math.max(+i.min, v)); if (/anios|plazo|bateriaAnio|edad/.test(r)) v = Math.max(1, Math.round(v));
  if (['casa', 'lenta', 'rapida'].includes(r)) reparto(r, Math.round(v)); else poner(r, i.dataset.inv ? alReves(v) : v);
  todo();
});
document.addEventListener('change', e => { if (e.target.type === 'number') pintarControles(true); });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'reset') { S = inicial(); document.querySelectorAll('details[open]').forEach(d => d.open = false); todo(true); }
  if (b.id === 'carrera') animar();
  if (b.id === 'sumarBat') { S.cambiaBateria = true; S.bateriaAnio = Math.max(1, Math.min(10, Math.ceil((garantiaBat().km - R.ev.previos) / S.km / 12))); $('dBateria').open = true; todo(); }
  if (b.id.startsWith('esc_')) { Object.assign(S, ESCENARIOS.find(x => 'esc_' + x.id === b.id).set); todo(true); }
  if (b.dataset.par) { S = conPar(S, PARES[b.dataset.par]); todo(true); }
  if (b.dataset.elige) abrirElector(b.dataset.elige);
  if (b.id === 'eCerrar') $('elegir').close();
  if (b.dataset.autoId) { const k = eligiendo, id = b.dataset.autoId; if (id !== S[k].id) S[k] = conAuto(k, S[k], id); $('elegir').close(); $('dc_' + k).open = id === 'otro'; todo(true); if (id === 'otro') { if (cuerpo.contains('conVidrio') && !cuerpo.contains('enCuenta')) { pedido = k + '_nombre'; ir('#cuenta'); } else $(k + '_nombre').focus(); } }
  if (b.dataset.f) { filtro = b.dataset.f; fuentes(); }
});

/* ---------- elegir auto ---------- */
let eligiendo = 'ev';
const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function listar() {
  const q = llano($('eBusca').value).split(/\s+/).filter(Boolean), L = AUTOS[eligiendo].filter(a => q.every(p => llano(a.nombre + ' ' + a.seg + (a.hibrido ? ' hibrido' : '') + (a.usados ? ' usado' : '')).includes(p)));
  const un = eligiendo === 'ev' ? 'kWh' : 'litro', orden = document.querySelector('[name=orden]:checked').value, a0 = S[eligiendo], N = R.N;
  // Lo que valdría cada uno al final, si se compra como el que está elegido (0 km o usado de esa edad)
  const comoVa = a => ajustarEdad({ ...autoInicial(eligiendo, a.id), usado: a0.usado, edad: a0.edad });
  const queda = a => { const x = comoVa(a); return precioDe(eligiendo, x, G) * conserva(eligiendo, x, S.curva, N, G); };
  const marca = a => /^Lynk/.test(a.nombre) ? 'Lynk & Co' : /^MG/.test(a.nombre) ? 'MG' : /^Land R/.test(a.nombre) ? 'Land Rover' : a.nombre.split(' ')[0], grupo = orden === 'marca' ? marca : a => a.seg;
  const precio = a => precioDe(eligiendo, comoVa(a), G);
  const O = orden === 'tam' ? L : [...L].sort((x, y) => (orden === 'marca' ? marca(x).localeCompare(marca(y)) : 0) || precio(x) - precio(y));
  const fila = a => `<button type="button" data-auto-id="${a.id}"${a.id === a0.id ? ' aria-current="true"' : ''}><b>${esc(a.nombre)}${a.hibrido ? '<i>Híbrido</i>' : ''}${a.usados ? `<i>Solo usado, ${ANIO_HOY - comoVa(a).edad}</i>` : ''}</b><span class="num">${usd(precio(a))}</span><small>${num(alReves(a.ciudad), 1)} km por ${un} en ciudad${a.kwh ? `, batería de ${num(a.kwh, 1)} kWh` : ''}. En ${tiempo(N)} vale ${usd(queda(a))}</small></button>`;
  $('eCuantos').textContent = `${L.length} auto${L.length === 1 ? '' : 's'}${a0.usado ? `, con precio estimado de usado de ${a0.edad} año${a0.edad > 1 ? 's' : ''}` : ', precio 0 km'}${!a0.usado && L.some(a => a.usados) ? '. Los «Solo usado», al precio de los avisos' : ''}`;
  $('eLista').innerHTML = (orden === 'precio' ? O.map(fila).join('') : [...new Set(O.map(grupo))].map(g => `<h3>${esc(g)}</h3>` + O.filter(a => grupo(a) === g).map(fila).join('')).join('')) || '<p class="nota">No está en la lista. Tocá «Otro auto» y cargalo vos.</p>';
}
function abrirElector(k) {
  eligiendo = k; $('eTit').textContent = k === 'ev' ? 'Elegí el eléctrico' : 'Elegí el naftero'; $('eBusca').value = ''; $('elegir').style.setProperty('--c', COL[k]); listar();
  $('elegir').showModal(); $('elegir').scrollTop = 0; if (matchMedia('(pointer:fine)').matches) $('eBusca').focus(); else $('eCerrar').focus();
}
$('elegir').addEventListener('click', e => { if (e.target === $('elegir')) $('elegir').close(); });

/* ---------- fuentes ---------- */
let filtro = 'todos';
const TIPO = { oficial: 'Oficial', mercado: 'De mercado', estimado: 'Estimado' };
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];
const fecha = f => { f = f.replace(/\s*\(.*\)/, ''); if (f === 's/d') return 'Sin fecha'; const m = f.match(/^(desde )?(\d{4})-(\d\d)(?:-(\d\d))?$/); return m ? (m[4] ? (m[1] || '') + `${+m[4]}/${+m[3]}/${m[2]}` : `${MES[m[3] - 1]} de ${m[2]}`) : f; };
function fuentes() {
  if (!$('filtro').firstChild) $('filtro').innerHTML = [['todos', 'Todos'], ...Object.entries(TIPO)].map(([k, t]) => `<button type="button" data-f="${k}" id="f_${k}" aria-pressed="${k === filtro}">${t} (${k === 'todos' ? FUENTES.length : FUENTES.filter(f => f.t === k).length})</button>`).join('');
  $('filtro').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filtro));
  const L = FUENTES.filter(f => filtro === 'todos' || f.t === filtro);
  const fila = f => { const dom = f.l ? new URL(f.l).hostname.replace(/^www\./, '') : '';
    return `<tr><td>${esc(f.n)}${f.o ? `<small>${esc(f.o)}</small>` : ''}</td><td data-l="Valor">${esc(f.v)}</td><td data-l="Fecha">${esc(fecha(f.f))}</td><td data-l="Tipo"><span class="tipo">${TIPO[f.t]}</span></td><td data-l="Fuente">${f.l ? `<a href="${esc(f.l)}" target="_blank" rel="noopener">${esc(dom)}</a>` : 'Sin fuente'}</td></tr>`; };
  $('tfuentes').innerHTML = [...new Set(L.map(f => f.g))].map(g => { const x = L.filter(f => f.g === g); return `<details${filtro === 'todos' ? '' : ' open'}><summary>${esc(g)} (${x.length} ${x.length > 1 ? 'datos' : 'dato'})</summary><div class="adentro"><table class="stack"><colgroup><col style="width:38%"><col style="width:25%"><col style="width:12%"><col style="width:11%"><col style="width:14%"></colgroup><thead><tr><th>Dato</th><th>Valor</th><th>Fecha</th><th>Tipo</th><th>Fuente</th></tr></thead><tbody>${x.map(fila).join('')}</tbody></table></div></details>`; }).join('');
}
fuentes();

const roGraf = new ResizeObserver(() => R && grafico()); 
const ioTitular = new IntersectionObserver(([x]) => $('barra').classList.toggle('ver', !x.isIntersecting && x.boundingClientRect.top < 0));
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);

/* ---------- portada de vidrio y cambio de vista ---------- */
const cuerpo = document.body.classList, espera = ms => new Promise(r => setTimeout(r, ms));
const bajita = () => innerHeight < 480;
addEventListener('resize', () => { if (bajita() && cuerpo.contains('conVidrio') && !cuerpo.contains('enCuenta') && !ocupado && !document.activeElement?.matches('input')) simple(); });
const enCuenta = () => /^#(cuenta|fuentes)$/.test(location.hash);
let volver = null, ocupado = false, creando = null, pedido = null, modulo = null;
const simple = () => { creando = null; try { vidrio?.destruir(); } catch {} vidrio = null; volver?.destruir?.(); volver = null; cuerpo.remove('conVidrio', 'enCuenta', 'entrando'); cuerpo.add('simple'); $('vidrio').replaceChildren(); if (enCuenta()) mostrarDestino(); };
const mostrarDestino = () => { if (location.hash === '#fuentes') $('fuentes').scrollIntoView(); else if (cuerpo.contains('simple')) $('cuenta').scrollIntoView(); else { scrollTo(0, 0); $('titular').focus({ preventScroll: true }); } if (pedido) { $(pedido).focus(); pedido = null; } };
const ir = h => { if (location.hash !== h) location.hash = h; else ruta(); };
function crear() {
  return creando ??= modulo.crearVidrio($('vidrio'), paraVidrio(), {
    alCuenta: () => ir('#cuenta'), alFuentes: () => ir('#fuentes'), alElegir: abrirElector,
    alEstado: (k, u) => { if (S[k].usado !== u) { S[k] = conEstado(k, S[k], u); todo(); } },
    alKm: d => { const v = d > 0 ? PASOS_KM.find(x => x > S.km) : PASOS_KM.findLast(x => x < S.km); if (v) { S.km = v; todo(); } }, alMoneda: m => { S.ver = m; todo(); }, alFallar: simple
  }).then(v => { vidrio = v; v.actualizar(paraVidrio()); return v; });
}
async function ruta() {
  if (cuerpo.contains('simple')) { if (enCuenta()) mostrarDestino(); return; }
  if (ocupado || !cuerpo.contains('conVidrio')) return;
  const va = enCuenta();
  if (va === cuerpo.contains('enCuenta')) { if (va) mostrarDestino(); return; }
  ocupado = true;
  try {
    if (va) {
      const p = vidrio?.romper(); await espera(vidrio ? 280 : 0);
      cuerpo.add('enCuenta'); volver?.mostrar(); grafico(); mostrarDestino(); animar(); await p; cuerpo.add('quietoVidrio');
    } else {
      $('elegir').open && $('elegir').close(); cuerpo.add('saliendo'); volver?.ocultar(); await espera(250); cuerpo.remove('enCuenta', 'saliendo', 'quietoVidrio'); scrollTo(0, 0);
      if (vidrio) await vidrio.armar(); else await crear();
    }
  } catch { simple(); }
  ocupado = false;
  if (enCuenta() !== cuerpo.contains('enCuenta')) ruta();
}
addEventListener('hashchange', ruta);
const enPortada = () => cuerpo.contains('conVidrio') && !cuerpo.contains('enCuenta') && vidrio && !ocupado && !$('elegir').open;
addEventListener('wheel', e => { if (enPortada() && e.deltaY > 24) ir('#cuenta'); }, { passive: true });
let toque = null;
addEventListener('touchstart', e => { toque = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true });
addEventListener('touchend', e => { if (toque != null && enPortada() && toque - e.changedTouches[0].clientY > 70) ir('#cuenta'); toque = null; }, { passive: true });
addEventListener('pointermove', e => { const v = e.target.closest?.('.vid'); if (v) { const b = v.getBoundingClientRect(); v.style.setProperty('--x', e.clientX - b.left + 'px'); v.style.setProperty('--y', e.clientY - b.top + 'px'); } }, { passive: true });
async function portada() {
  if (quieto.matches || bajita()) return simple();
  const lento = setTimeout(() => cuerpo.add('lento'), 1800);
  try {
    modulo = await import('./vidrio.js');
    volver = modulo.crearVolver($('volver'), { alVolver: () => ir('#portada') });
    cuerpo.add('conVidrio');
    if (enCuenta()) { cuerpo.add('enCuenta', 'quietoVidrio'); volver.mostrar(); grafico(); mostrarDestino(); }
    else { await crear(); if (enCuenta()) ruta(); }
  } catch { simple(); }
  clearTimeout(lento); cuerpo.remove('lento');
}
const arrancar = d => { let g = d && d.ev ? d : null; if (!g) try { g = JSON.parse(localStorage.getItem(CLAVE)); } catch {} S = restaurar(g); todo(true); roGraf.observe($('graf')); ioTitular.observe($('titular')); portada(); };
if (hot?.ready) hot.ready(arrancar); else arrancar(hot?.data);
}
