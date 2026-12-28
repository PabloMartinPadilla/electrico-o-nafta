/* Motor de cálculo. Todo se lleva a dólares del mes en que se paga.
   Mes 0 = el día de la compra. Meses 1..120 = uso. */
const MESES_MAX = 120;

// Factor de aumento acumulado para algo que se paga durante el mes m
const sube = (tasaAnual, m) => Math.pow(1 + tasaAnual / 100, (m - 1) / 12);

// Interpola la curva de reventa (año 0 = 100%) para el mes m
function curvaEn(curva, m) {
  const a = m / 12, i = Math.floor(a);
  const v = k => (k === 0 ? 100 : curva[Math.min(k, curva.length) - 1]);
  return (v(i) + (v(i + 1) - v(i)) * (a - i)) / 100;
}

// Préstamo de cuota fija. Devuelve la cuota de cada mes en USD de ese mes.
function prestamo(p, precio, g) {
  // Entrega: el monto que se puso, en dólares o en pesos de hoy, o si no un porcentaje del precio
  const entrega = p.entregaPlata == null ? precio * p.entrega / 100 : Math.min(precio, p.entregaMon === 'UYU' ? p.entregaPlata / g.tc : p.entregaPlata);
  const capital = precio - entrega;
  const n = p.plazo;
  const i = (Math.pow(1 + p.tasa / 100, 1 / 12) - 1) * (1 + g.ivaInteres / 100);
  const cuota = capital <= 0 ? 0 : i === 0 ? capital / n : capital * i / (1 - Math.pow(1 + i, -n));
  // Moneda: la deuda está en dólares, pesos o UI. Cuántos dólares vale en el mes m una unidad que hoy vale 1 dólar
  const enUSD = m => {
    const dolar = Math.pow(1 + g.dolar / 100, m / 12);
    if (p.moneda === 'USD') return 1;
    if (p.moneda === 'UYU') return 1 / dolar;
    return Math.pow(1 + g.inflacion / 100, m / 12) / dolar;
  };
  const cuotas = [0], saldos = [capital], intereses = [0], vida = [0];
  let saldo = capital;
  for (let m = 1; m <= MESES_MAX; m++) {
    if (m > n || capital <= 0) { cuotas.push(0); saldos.push(0); intereses.push(0); vida.push(0); continue; }
    const int = saldo * i, seg = saldo * p.vida / 100;
    saldo = m === n ? 0 : saldo + int - cuota;
    cuotas.push(cuota * enUSD(m)); vida.push(seg * enUSD(m));
    saldos.push(saldo * enUSD(m)); intereses.push(int);
  }
  return { capital, entrega, gastos: capital * p.gastos / 100, cuota, cuotas, saldos, vida,
    interesTotal: intereses.reduce((a, b) => a + b, 0), i };
}

/* --- Usados --- */
const edadDe = a => (a.usado ? a.edad : 0);
// Precio que se pide por un usado de esa edad, partiendo del 0 km. La curva ya descuenta el regateo, por eso se divide.
// Los que ya no se venden 0 km traen el precio por año de los avisos: [[año, precio], ...]
const ANIO_HOY = 2026;
function precioAvisos(t, anio) {
  if (anio <= t[0][0]) return t[0][1];
  const i = t.findIndex(x => x[0] >= anio);
  if (i < 0) return t[t.length - 1][1];
  const [a0, p0] = t[i - 1], [a1, p1] = t[i];
  return Math.round((p0 + (p1 - p0) * (anio - a0) / (a1 - a0)) / 50) * 50;
}
const precioSugerido = (tipo, a, g) => a.usados ? precioAvisos(a.usados, ANIO_HOY - a.edad) : a.usado ? Math.round(a.precio0 * curvaEn(g.curvas[tipo].base, a.edad * 12) / g.usado.descuento / 50) * 50 : a.precio0;
const precioDe = (tipo, a, g) => (a.precio == null ? precioSugerido(tipo, a, g) : a.precio);
const kmPrevios = (a, g) => (a.usado ? (a.kmPrevios == null ? a.edad * g.usado.kmAnio : a.kmPrevios) : 0);

// Parte del precio pagado que conserva a los m meses de tenerlo
function conserva(tipo, a, curvaNombre, m, g) {
  const c = g.curvas[tipo][curvaNombre], e = edadDe(a) * 12;
  return a.usado ? g.usado.descuento * curvaEn(c, e + m) / curvaEn(c, e) : curvaEn(c, m);
}
function gastosDeCompra(tipo, a, precio, g) {
  if (!a.usado) return g.empadronar;
  const ur = g.usado.ur / g.tc, u = precio / ur;
  const minimo = (u <= 200 ? 6 : u <= 400 ? 8 : 12) * ur;
  return Math.max(precio * g.usado.honorario / 100, minimo) * (1 + g.usado.iva / 100) + g.usado.tramites + g.usado.revision + (tipo === 'ev' ? g.usado.informeBateria : 0);
}
function seguroAnual(a, precio, g) {
  if (a.usado && a.edad > 10) return g.usado.seguroViejo / g.tc;
  return a.usado ? Math.max(precio * g.seguroPct / 100, g.usado.seguroMin / g.tc) : precio * g.seguroPct / 100;
}
function patenteAnual(tipo, a, precio, anio, curvaNombre, g) {
  const sinIva = (a.usado ? a.precio0 : precio) / 1.22;
  // valor de mercado al empezar ese año
  const mercado = anio === 1 ? precio : precio * conserva(tipo, a, curvaNombre, (anio - 1) * 12, g);
  let base;
  if (tipo === 'ev') {
    if (!a.usado) base = sinIva * (sinIva <= 19000 ? 3 : sinIva <= 25000 ? 4 : 5) / 100;  // fija, sobre el valor de compra
    else if (a.edad <= 1) base = sinIva * 0.03;                                         // empadronado en 2026
    else base = mercado * 0.0225;                                                       // empadronado hasta 2025
  } else base = !a.usado && anio === 1 ? sinIva * 0.05 : mercado * 0.045;
  return Math.max(base * g.dolarSucive, g.patenteMinima) * (1 - g.bonifPatente / 100) / g.tc;   // USD de hoy
}

function tarifaService(tipo, km, g) {
  const t = g.usado.mant[tipo], [c1, c2] = g.usado.cortes;
  return km < c1 ? t[0] : km < c2 ? t[1] : t[2];
}
// Mantenimiento del mes: el service sube con los km que ya tiene el auto
function mantenimientoMes(tipo, km, kmAuto, cubierta, g) {
  const t = g.mant[tipo];
  return Math.max(tarifaService(tipo, kmAuto, g) * km, t.minimo / 12) + 4 * cubierta * km / t.vidaCubiertas + t.frenos * km + g.bat12 / 48;
}

function precioKwhCasa(e, g) { return g.tarifas[e.horario].precio; }

/* e = estado completo de la página, g = constantes investigadas */
function simularAuto(tipo, e, g, op = {}) {
  const a = e[tipo], N = e.anios * 12, km = e.km, ciudad = e.ciudad / 100;
  const cons = (a.ciudad * ciudad + a.ruta * (1 - ciudad)) * (1 + e.ajusteConsumo / 100); // cada 100 km
  const g2 = { ...g, dolar: e.dolar, tc: e.tc, inflacion: e.inflacion };
  const precio = precioDe(tipo, a, g2), previos = kmPrevios(a, g2);
  const auto_ = m => conserva(tipo, a, e.curva, m, g2), finalAuto = auto_(N);
  const finalPct = a.reventa == null ? finalAuto : a.reventa / 100;
  const pctReventa = m => a.reventa == null ? auto_(m)
    : finalAuto >= 1 ? finalPct : Math.max(0, 1 - (1 - auto_(m)) * (1 - finalPct) / (1 - finalAuto));
  const fin = op.contado ? null : a.pago === 'prestamo' ? prestamo(a, precio, g2) : null;

  // Mes 0
  const casa = e.casa / 100, lenta = e.lenta / 100, rapida = e.rapida / 100;
  const cargador = tipo === 'ev' ? (e.cargador == null ? (casa > 0 ? g.wallbox + g.instalacion / e.tc : 0) : e.cargador) : 0;
  const gastosCompra = a.gastosCompra == null ? gastosDeCompra(tipo, a, precio, g2) : a.gastosCompra;
  const partes = { compra: 0, financ: 0, cargador, gastosCompra, energia: 0, patente: 0, seguro: 0, mantenimiento: 0, bateria: 0 };
  partes.compra = fin ? fin.entrega : precio;
  partes.financ = fin ? fin.gastos : 0;
  const acum = [partes.compra + partes.financ + cargador + gastosCompra];
  const neto = [acum[0] + (fin ? fin.saldos[0] : 0) - precio * pctReventa(0)];

  // Por mes
  const seguroMes = (a.seguro == null ? seguroAnual(a, precio, g2) : a.seguro) / 12;
  const mantMes = m => a.mantenimiento == null ? mantenimientoMes(tipo, km, previos + (m - 1) * km, a.cubierta, g2) : a.mantenimiento / 12;
  const patente = anio => a.patente == null ? patenteAnual(tipo, a, precio, anio, e.curva, g2) : a.patente;

  let kwhMes = 0, pesosMes;
  if (tipo === 'ev') {
    const bat = km * cons / 100, pc = 1 - e.perdidaCasa / 100, pr = 1 - g.perdidaRapida / 100;
    const kC = bat * casa / pc, kL = bat * lenta / (1 - g.perdidaLenta / 100), kR = bat * rapida / pr;
    kwhMes = kC + kL + kR;
    pesosMes = kC * precioKwhCasa(e, g) + kL * e.precioLenta + kR * e.precioRapida + (casa > 0 ? g.tarifas[e.horario].fijoExtra : 0);
  } else pesosMes = km * cons / 100 * e.nafta;
  const alza = tipo === 'ev' ? e.alzaLuz : e.alzaNafta;

  let c = acum[0];
  const N2 = op.meses || MESES_MAX;
  for (let m = 1; m <= N2; m++) {
    const anio = Math.ceil(m / 12), dolar = sube(e.dolar, m);
    const x = {
      energia: pesosMes * sube(alza, m) / (e.tc * dolar),
      patente: patente(anio) / 12,
      seguro: seguroMes, mantenimiento: mantMes(m),
      bateria: tipo === 'ev' && e.cambiaBateria && m === e.bateriaAnio * 12 ? (e.bateriaCosto == null ? a.kwh * g.bateriaKwh : e.bateriaCosto) : 0,
      compra: 0, financ: 0
    };
    if (fin) {
      // de la cuota (en USD del mes), una parte devuelve el auto y otra es costo del préstamo
      x.compra = fin.cuotas[m]; x.financ = fin.vida[m];
    }
    const tot = x.energia + x.patente + x.seguro + x.mantenimiento + x.bateria + x.compra + x.financ;
    c += tot; acum.push(c);
    neto.push(c + (fin ? fin.saldos[m] : 0) - precio * pctReventa(m));
    if (m <= N) for (const k in x) partes[k] += x[k];
  }
  // Si al vender queda deuda, se cancela en el último mes
  const saldoFinal = fin ? fin.saldos[N] : 0;
  partes.compra += saldoFinal;
  // Separar precio del auto y costo de financiar, sin contarlos dos veces
  if (fin) { partes.financ += partes.compra - precio; partes.compra = precio; }
  const reventa = precio * pctReventa(N);
  const gastado = acum[N] + saldoFinal;
  return { tipo, cons, kwhMes, fin, cargador, acum, neto, partes, reventa, pctFinal: pctReventa(N), saldoFinal, gastado,
    total: gastado - reventa, porKm: (gastado - reventa) / (km * N), usoMes: (partes.energia + partes.patente + partes.seguro + partes.mantenimiento) / N,
    energiaMes: pesosMes / e.tc, seguroAnual: seguroMes * 12, mantAnual: mantMes(1) * 12,
    patente1: patente(1), precio, previos, gastosCompra, kmAlVender: previos + km * N,
    autonomia: tipo === 'ev' ? a.kwh * (1 - g.usado.degradacion / 100 * edadDe(a)) / cons * 100 : null };
}

/* Primer mes desde el cual el eléctrico queda por debajo y se mantiene hasta el mes N.
   Devuelve 0 si es desde el día 1, null si no pasa. */
function equilibrio(ev, na, N) {
  const eps = 1e-6; let r = null;
  for (let m = N; m >= 0; m--) { if (ev[m] < na[m] - eps) r = m; else break; }
  return r;
}

function calcular(e, g, op) {
  const N = e.anios * 12;
  const ev = simularAuto('ev', e, g, op), na = simularAuto('na', e, g, op);
  // Serie con la deuda pendiente cancelada en el último mes
  const cierre = s => { const v = s.acum.slice(0, N + 1); v[N] += s.saldoFinal; return v; };
  const sE = cierre(ev), sN = cierre(na);
  const sinReventa = equilibrio(sE, sN, N);
  const conReventa = equilibrio(ev.neto, na.neto, N);
  const masAlla = sinReventa == null ? equilibrio(ev.acum, na.acum, MESES_MAX) : null;
  return { N, ev, na, serieEv: sE, serieNa: sN, sinReventa, conReventa,
    masAlla: masAlla != null && masAlla > N ? masAlla : null,
    arrancaAbajo: sE[0] < sN[0], ahorro: na.total - ev.total, ahorroSinReventa: na.gastado - ev.gastado,
    ahorroUsoMes: na.usoMes - ev.usoMes };
}
if (typeof module !== 'undefined') module.exports = { calcular, simularAuto, prestamo, curvaEn, patenteAnual, equilibrio, precioDe, conserva };
