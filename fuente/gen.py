# Genera datos.js a partir de los datos verificados
import json
V={x['id']:x for x in json.load(open('investigacion/verificado.json'))['datos']}
v=lambda k:V[k]['valor']
def auto(k,nom,extra): 
    return dict(id=k,nombre=nom,precio=v(k+'_precio'),ciudad=v(('seagull' if k=='seagullgsi' else k)+'_consumo_ciudad'),ruta=v(('seagull' if k=='seagullgsi' else k)+'_consumo_ruta'),**extra)
P=[
 dict(id='citycar',titulo='Citycar',detalle='El más barato de cada tipo',ev=auto('seagull','BYD Seagull GLi',dict(kwh=v('seagull_bateria'),garantia=v('seagull_garantia'),garantiaBat=v('seagull_garantia_bateria'))),na=auto('kwid','Renault Kwid Outsider',dict(garantia=v('kwid_garantia'))),cubierta=75,
  ojo='El Kwid tiene caja manual y viene menos equipado que el Seagull, que es automático. Parte de la diferencia de precio es por eso.'),
 dict(id='chico',titulo='Chico automático',detalle='Mismo precio de lista',ev=auto('seagullgsi','BYD Seagull GSi',dict(kwh=v('seagullgsi_bateria'),garantia=v('seagull_garantia'),garantiaBat=v('seagull_garantia_bateria'))),na=auto('c3','Citroën C3 1.6 automático',dict(garantia=v('c3_garantia'))),cubierta=75,ojo=''),
 dict(id='hatch',titulo='Hatchback',detalle='Compactos de ciudad y ruta',ev=auto('ex2','Geely EX2 Max',dict(kwh=v('ex2_bateria'),garantia=v('ex2_garantia'),garantiaBat=v('ex2_garantia_bateria'))),na=auto('onix','Chevrolet Onix Premier AT',dict(garantia=v('onix_garantia'))),cubierta=100,
  ojo='El consumo del Onix automático en ciudad va de 9,4 a 15,6 km por litro según quién lo midió. Usamos el que gasta menos.'),
 dict(id='suvchico',titulo='SUV chico',detalle='Automáticos',ev=auto('yuanpro','BYD Yuan Pro GS',dict(kwh=v('yuanpro_bateria'),garantia=v('yuanpro_garantia'),garantiaBat=v('yuanpro_garantia_bateria'))),na=auto('tracker','Chevrolet Tracker LT AT',dict(garantia=v('tracker_garantia'))),cubierta=135,
  ojo='Para el Yuan Pro hay fuentes que dan hasta USD 27.990. Usamos la lista más nueva.'),
 dict(id='suv',titulo='SUV compacto',detalle='Misma marca, mismo precio',ev=auto('ex5','Geely EX5 Pro',dict(kwh=v('ex5_bateria'),garantia=v('ex5_garantia'),garantiaBat=v('ex5_garantia_bateria'))),na=auto('cityray','Geely Cityray GK',dict(garantia=v('cityray_garantia'))),cubierta=135,
  ojo='El EX5 podría subir entre USD 1.200 y 1.800 por el IMESI a eléctricos que rige desde el 1/1/2027.'),
]
W=json.load(open('investigacion/verificado2.json'));U={x['id']:x for x in W['datos']}
u=lambda k:U[k]['valor']
def cur(k):
    v2=u(k+'_11_20'); o={}
    for e in('base','pesimista','optimista'):
        c=[v(k)[e][str(i)] for i in range(1,11)]+[v2[e][str(i)] for i in range(11,21)]
        r=c[-1]/c[-2]
        while len(c)<25: c.append(round(c[-1]*min(r,.97),1))
        o[e]=c
    return o
G=dict(tc=v('tc_usd_uyu'),ui=v('ui_uyu'),fechaTc='24/12/2026',dolarSucive=v('patente_tc_sucive'),patenteMinima=v('patente_minimo'),bonifPatente=20,ivaInteres=22,
 seguroPct=v('seguro_total_pct'),wallbox=v('wallbox_7kw'),instalacion=v('instalacion_32a'),perdidaLenta=7,perdidaRapida=v('perdida_dc'),bateriaKwh=v('bateria_usd_kwh'),bat12=v('bateria_12v'),
 tarifas={'valle':dict(nombre='Madrugada, 0 a 7 h (tarifa Triple Horario)',precio=v('triple_valle_con_iva'),fijoExtra=round(v('fijo_doble_triple')-v('fijo_simple'),1)),
  'llano':dict(nombre='De día, fuera de la punta (Triple Horario)',precio=v('triple_llano_con_iva'),fijoExtra=round(v('fijo_doble_triple')-v('fijo_simple'),1)),
  'punta':dict(nombre='En la punta, de tarde-noche (Triple Horario)',precio=v('triple_punta_con_iva'),fijoExtra=round(v('fijo_doble_triple')-v('fijo_simple'),1)),
  'doble':dict(nombre='Fuera de la punta (tarifa Doble Horario)',precio=v('doble_fuera_con_iva'),fijoExtra=round(v('fijo_doble_triple')-v('fijo_simple'),1)),
  'simple':dict(nombre='A cualquier hora (tarifa Simple)',precio=v('simple_101_600_con_iva'),fijoExtra=0)},
 mant=dict(ev=dict(service=v('mant_ev_km'),minimo=160,vidaCubiertas=v('neum_vida_ev'),frenos=v('frenos_ev')),na=dict(service=v('mant_nafta_km'),minimo=230,vidaCubiertas=v('neum_vida_nafta'),frenos=v('frenos_nafta'))),
 curvas=dict(ev=cur('curva_ev'),na=cur('curva_nafta')),
 tasas=dict(ev=dict(USD=v('default_usd_ev'),UI=v('default_ui_ev'),UYU=v('default_uyu_ev')),na=dict(USD=v('default_usd_nafta'),UI=v('default_ui_nafta'),UYU=v('default_uyu_nafta'))),
 usado=dict(ur=u('ur_valor'),tramites=203,revision=150,informeBateria=100,honorario=2,iva=22,seguroMin=22000,seguroViejo=20000,kmAnio=15000,descuento=.93,degradacion=v('degradacion'),
  tasas=dict(USD=u('usado_bbva_usd'),UI=u('usado_bbva_ui'),UYU=u('usado_bbva_uyu')),mant=dict(ev=[.012,.02,.031],na=[.03,.05,.066]),cortes=[80000,160000]),
 empadronar=round(200+v('empadronar_2027')/v('tc_usd_uyu')))
SEG=dict(citycar='Citycar',hatch='Hatchback',sedan='Sedán',suv_chico='SUV chico',suv='SUV',van='Familiar grande',pickup='Pickup',deportivo='Deportivo')
AU=dict(ev=[],na=[])
segP=['citycar','citycar','hatch','suv_chico','suv']
for p,sg in zip(P,segP):
    for k in('ev','na'):
        a=dict(p[k]);a.update(seg=SEG['hatch' if a['id']=='c3' else sg],cubierta=p['cubierta'],hibrido=False);AU[k].append(a)
CAT=[]
for a in W['autos']:
    if a['veredicto']=='descartar': continue
    k='ev' if a['tipo']=='ev' else 'na'; inm=a['consumo_fuente'].startswith('inmetro'); q=1.18 if inm else 1
    r=a.get('rodado'); cub=100 if not r else 75 if r<=14 else 100 if r<=16 else 135
    n=a['nombre'].split(' (')[0]
    o=dict(id=a['id'],nombre=n,precio=a['precio'],ciudad=round(a['ciudad']/q,1),ruta=round(a['ruta']/q,1),garantia=a.get('garantia') or '',seg=SEG[a['segmento']],cubierta=cub,hibrido=a['tipo']=='hibrido')
    if k=='ev': o.update(kwh=a['kwh'],garantiaBat=a.get('garantia_bateria') or '')
    AU[k].append(o);CAT.append((a,o,inm))
import nuevos as NV
for x in NV.NUEVOS:
    x['auto']['seg']=SEG[x['seg']];AU[x['k']].append(x['auto'])
# ---- puesta al día: precios de la lista de diciembre y consumos que ya midió Autoblog ----
import nuevos2 as N2
PRECIO=dict(kardian_evo=24800,kardian=27000,kardian_iconic=28000,duster=24500,duster_cvt=24990,oroch_cargo=19990,oroch_zen=21900,oroch_outsider=24490,oroch=25990,tera_trend=20990,tera_comf=24990,tera=26990,tera_outfit=27990,tcross=29490,saveiro_cd=17990,virtus_comf=28990)
CONS={'Fiat 600e':'fiat600e','Jeep Avenger Summit':'avenger_ev','BYD Sealion 7 EV AWD':'sealion7','Hyundai Elexio Limited FWD':'elexio','Toyota bZ4X Limited 2WD':'bz4x','Arcfox T1 Extra Full':'-arcfoxt1','Lynk & Co 02 Halo':'-lynk02','Honda WR-V EX-L':'wrvexl -wrv -wrvsport','Honda HR-V EX-L 1.5':'hrv','Citroën Basalt 1.0 Turbo':'basalt','Chevrolet Montana Premier':'montanapre -montana -montanalt','Nissan Versa 1.6 Exclusive':'-versa -versaadv -versasense -versadrive','Chevrolet Sonic RS':'-sonic','Volkswagen Saveiro Cabina Doble':'saveiro_cd -saveiro'}
CMN={};DEL={a['id']:(a,o) for a,o,_ in CAT};NVI={x['auto']['id']:x for x in NV.NUEVOS}
for i,p in PRECIO.items():
    if i in DEL: a,o=DEL[i]; a.update(precio=p,precio_link=NV.AB,precio_fecha='2026-12'); o['precio']=p
    else: x=NVI[i]; x['auto']['precio']=p; x.update(pl=NV.AB,pf='2026-12',pn='')
def medir(i,c,q,u,f,otra): # pasa un auto a consumo medido; `otra` es el nombre del que se midió, si no es la misma versión
    c,q=round(c,1),round(q,1); CMN[i]='otra' if otra else 'este'; nota=f'Medido en otra versión: {otra}.' if otra else 'Medido por Autoblog.'; av='Consumo m'+nota[1:] if otra else ''; t='estimado' if otra else 'mercado'
    if i in DEL:
        a,o=DEL[i]; a.update(consumo_link=u,consumo_fecha=f,tipo_dato=t,veredicto='ok'); o.update(ciudad=c,ruta=q,aviso=av); CAT[[z[1]['id'] for z in CAT].index(i)]=(a,o,False)
    else: x=NVI[i]; x['auto'].update(ciudad=c,ruta=q,aviso=av); x.update(cl=u,cf=f,ct=t,cn=nota)
for t,ids in CONS.items():
    p=N2.prueba(t)
    for i in ids.split(): medir(i.lstrip('-'),p['c'],p['r'],p['u'],p['f'],N2.corto(p['t']) if i[0]=='-' else '')
# ---- el resto de la lista de precios ----
def existe(m,n,p):
    f=lambda a:N2.norm(a['nombre'])
    return any(a['precio']==p and ((N2.norm(m)[:4] in f(a) and N2.norm(n.split()[0])[:4] in f(a)) or N2.norm(n)[:7] in f(a)) for k in AU for a in AU[k])
N2.KARD=(lambda x:('x',x['auto']['ciudad'],x['auto']['ruta'],x['cn'],x['cl'],x['cf']))(NVI['kardian_iconic'])
N2.armar(existe)
for x in N2.volcar(): x['auto']['seg']=SEG[x['seg']]; AU[x['k']].append(x['auto']); NV.NUEVOS.append(x); CMN.update({x['auto']['id']:N2.CMED[x['auto']['id']]} if x['k']=='ev' else {})
NVI={x['auto']['id']:x for x in NV.NUEVOS}
for u,f,n,c,q,ig,ot in N2.MED:
    for i in ig.split(): medir(i,float(c),float(q),N2.BL+u+'.html',f,'')
    for i in ot.split(): medir(i,float(c),float(q),N2.BL+u+'.html',f,n)
for a in AU['na']:
    if a['id']=='yariscross': a['seg']=SEG['suv_chico']
import usados as US
for x in US.L: x['auto']['seg']=SEG[x['auto']['seg']]; AU['na'].append(x['auto'])
AVISO={'yariscross':'El precio es de marzo de 2026. Confirmalo.','model3':'Precio estimado por Tesla para entregas desde el 1/1/2027. Antes era USD 38.240.','kwid':'Tiene caja manual y viene menos equipado que los eléctricos de su tamaño.',
 'onix':'Su consumo en ciudad va de 9,4 a 15,6 km por litro según quién lo midió. Usamos el que gasta menos.','yuanpro':'Hay fuentes que dan hasta USD 27.990.','ex5':'Podría subir entre USD 1.200 y 1.800 por el IMESI a eléctricos desde el 1/1/2027.',
 'ev3':'Podría subir por el IMESI a eléctricos desde el 1/1/2027.','mg4':'Es la versión de dos motores, que gasta más. Podría subir por el IMESI desde el 1/1/2027.'}
for k in AU:
    for a in AU[k]:
        t=AVISO.get(a['id'],'') or a.get('aviso','')
        if any(o['id']==a['id'] and i for _,o,i in CAT): t='Consumo estimado a partir de la medición de Brasil.'
        a['aviso']=t
    # Las pickup se venden como utilitarios y su precio de lista puede llevar un beneficio que no es para todos
    for a in AU[k]:
        if a['seg']==SEG['pickup']: a['aviso']=(a['aviso']+' El precio puede incluir un descuento de IMESI para empresas. Confirmalo.').strip()
    AU[k].sort(key=lambda a:(list(SEG.values()).index(a['seg']),a['precio']))
base=dict(km=1000,ciudad=70,casa=85,lenta=10,rapida=5,horario='valle',anios=5,curva='base',nafta=v('nafta_super95'),alzaNafta=v('aumento_nafta_anual'),alzaLuz=v('aumento_electricidad_anual'),precioLenta=v('publica_ac_efectivo'),precioRapida=v('publica_dc_efectivo'),perdidaCasa=v('perdida_casa_sugerida'),
 dolar=v('devaluacion_anual'),inflacion=v('inflacion_esperada_2027'),tc=v('tc_usd_uyu'),ajusteConsumo=0,cargador=None,cambiaBateria=False,bateriaAnio=8,bateriaCosto=None)
E=[dict(id='poco',nombre='Uso poco',txt='500 km por mes, casi todo ciudad',set=dict(km=500,ciudad=80,casa=95,lenta=5,rapida=0,anios=5,curva='base')),
 dict(id='normal',nombre='Uso normal',txt='1.000 km por mes, ciudad y algo de ruta',set=dict(km=1000,ciudad=70,casa=85,lenta=10,rapida=5,anios=5,curva='base')),
 dict(id='mucho',nombre='Uso mucho',txt='5.000 km por mes, tipo Uber o taxi',set=dict(km=5000,ciudad=90,casa=60,lenta=15,rapida=25,anios=5,curva='pesimista'))]
# ---- equipamiento, estrellas y autonomía declarada (extra.json) ----
EX=json.load(open('investigacion/extra.json'));DL={i:dict(u=d[2],f=d[3]) for i,d in N2.DEC.items()}
for i,d in N2.DEC.items(): EX.setdefault(i,{})['dec']=[[d[0],d[1]]]
OTRA={'ex2pro','ora5m','mgs5c','mgs5','seagull','seagullgsi'}; ESTE={'ex2','yuanpro','ex5','mgs5lr','model3','aionvmax'}
def medido(i,t,n): return 'este' if i in ESTE else 'otra' if i in OTRA or 'otra versi' in n or 'Usamos el del' in n else 'este' if t=='mercado' else 'est'
CM={o['id']:medido(o['id'],'estimado' if a['tipo_dato']=='estimado' else 'mercado','Medido en otra versión' if a['tipo_dato']=='estimado' else '') for a,o,_ in CAT if 'kwh' in o}
CM.update({x['auto']['id']:medido(x['auto']['id'],x['ct'],x['cn']) for x in NV.NUEVOS if x['k']=='ev'});CM.update(CMN)
for k in AU:
    for a in AU[k]:
        a.update(EX.get(a['id'],{}))
        if k=='ev': a['cm']=medido(a['id'],'','') if a['id'] in OTRA|ESTE and a['id'] not in CMN else CM[a['id']]
j=lambda o:json.dumps(o,ensure_ascii=False,indent=1)
open('../datos.js','w').write('/* Valores investigados el 27/12/2026 */\nconst AUTOS = '+j(AU)+';\nconst PARES = '+j([dict(titulo=p['titulo'],ev=p['ev']['id'],na=p['na']['id']) for p in P])+';\nconst G = '+j(G)+';\nconst BASE = '+j(base)+';\nconst ESCENARIOS = '+j(E)+';\n')

# ---- tabla de fuentes ----
def nf(x):
    if isinstance(x,(int,float)):
        s=f'{x:,.3f}'.rstrip('0').rstrip('.'); return s.replace(',','_').replace('.',',').replace('_','.')
    return str(x)
F=[]
OFI={'doble_fuera_con_iva','simple_101_600_con_iva'}
def add(grupo,ids,nombres={}):
    for i in ids:
        x=V[i]; n=nombres.get(i) or x['descripcion']; val=x['valor']
        u=x['unidad'].replace('UYU','$').replace(' por USD',' por dólar').replace('texto','').strip()
        t=f"{nf(val)} {u}".strip()
        if x['unidad'].startswith('USD') : t=('USD '+nf(val)+x['unidad'][3:]).strip()
        elif x['unidad'].startswith('UYU'): t=('$ '+nf(val)+x['unidad'][3:]).replace(' con IVA','').strip()
        t=t.replace(' (nominal)','').replace(' %','%')
        if i=='patente_ev_2028_en_adelante': t='Lo mismo que el año de compra'
        if x.get('min') is not None and x.get('max') is not None and x['min']!=x['max'] and isinstance(val,(int,float)): t+=f" (entre {nf(x['min'])} y {nf(x['max'])})"
        F.append(dict(g=grupo,n=n,v=t,f=str(x['fecha']),l=x.get('link') or '',t='oficial' if i in OFI else x['tipo'],d=(i not in OFI) and (x['veredicto'] in('no_confirmado',) or x['tipo']=='estimado'),o=NOTA.get(i,'')))
NOTA={
 'doble_fuera_con_iva':'El pliego la publica sin IVA (4,771). Le sumamos el 22%.','simple_101_600_con_iva':'El pliego la publica sin IVA (8,452). Le sumamos el 22%.',
 'kwid_precio':'Precio de lanzamiento. Caja manual.','yuanpro_precio':'Otras fuentes dan hasta 27.990.',
 'onix_consumo_ciudad':'Medido en 2020 en el Onix Plus con la misma mecánica. Otra prueba da 10,6.','kwid_consumo_ciudad':'Medido en 2017 en una versión anterior.',
 'seagull_consumo_ciudad':'Medido en otra versión del Seagull y aplicado a esta.','seagull_consumo_ruta':'Medido en otra versión del Seagull y aplicado a esta.',
 'aumento_nafta_anual':'Supuesto igual para nafta y luz. La nafta subió cerca de 5% por año desde 2023.','aumento_electricidad_anual':'Supuesto igual para nafta y luz. UTE propuso 4,6% para enero de 2027, falta aprobarlo.',
 'publica_ac_efectivo':'Suma el cargo por conectar, repartido en una carga de 30 kWh.','publica_dc_efectivo':'Suma el cargo por conectar, repartido en una carga de 30 kWh.',
 'publica_taxi':'Vence el 31/12/2026 y no encontramos renovación. No lo aplicamos.','perdida_casa_sugerida':'Punto medio entre cargador de pared (7%) y enchufe común (15%), medidos en Alemania.',
 'perdida_dc':'ADAC da un rango. Usamos 5%.','instalacion_32a':'Una sola fuente, sin fecha, que no se pudo volver a abrir. Pedí presupuesto.','plan_redondo':'No lo descontamos: exige un equipo de la lista de UTE.',
 'patente_nafta_usado_2027':'Usamos el valor de reventa de cada año. El texto no menciona descontar el IVA en los usados.','patente_ev_2028_en_adelante':'Todavía no hay norma. Suponemos que sigue pagando lo mismo que al comprarlo.',
 'imesi_ev_2027_2':'Las tasas salen de la prensa. En octubre se analizaba postergarlo y no encontramos una decisión.','seguro_total_pct':'No encontramos cotizaciones de 2026 para nafteros. Mismo porcentaje para los dos.',
 'patente_bonif_contado':'Lo aplicamos a los dos autos.','gestoria':'Sin fuente. Igual para los dos.','mant_nafta_km':'A partir de precios de service publicados en Uruguay. No hay tarifa oficial.','mant_ev_km':'A partir de lo que cuentan dueños de BYD en Uruguay. No es tarifa oficial.',
 'neum_vida_nafta':'Sin fuente firme.','neum_vida_ev':'Sin fuente firme. Suponemos 20% menos por el peso y la fuerza de arranque.','frenos_nafta':'Sin fuente firme.','frenos_ev':'Sin fuente firme. El motor ayuda a frenar.',
 'bateria_12v':'Sin fuente firme. Igual para los dos.','bateria_usd_kwh':'Cerca del doble del precio de fábrica. No hay precio publicado en Uruguay.','iva_intereses':'Ningún banco aclara si su tasa ya lo incluye. Suponemos que no.',
 'default_vida':'Scotiabank cobra 0,1% desde USD 15.000. BBVA, hasta 0,25%.','default_gastos':'Comisión de Scotiabank más IVA. Otros bancos no cobran.',
 'bbva_ev_uyu':'Promoción hasta el 31/12/2026.','bbva_auto_uyu':'Promoción hasta el 31/12/2026.','devaluacion_anual':'Encuesta del BCU para 2027 y 2028. Después suponemos que sigue igual.',
 'km_uber_taxi':'A partir de datos de taxis de 2019 y de choferes de aplicaciones de 2023.','km_particular':'Sin cifra oficial. A partir de los km de autos usados publicados.',
 'neum_14':'Precio estimado a partir de cubiertas económicas publicadas.','neum_16':'Sin precio abierto en Uruguay.','neum_17':'Sin precio abierto en Uruguay.'}
pref=['seagull','seagullgsi','kwid','c3','ex2','onix','yuanpro','tracker','ex5','cityray']
add('Autos',['tc_usd_uyu','ui_uyu'],{'tc_usd_uyu':'Dólar billete, cierre del BCU','ui_uyu':'Unidad Indexada (UI)'})
nom={a['id']:a['nombre'] for p in P for a in(p['ev'],p['na'])}
for k in pref:
    add('Autos',[k+'_precio'],{k+'_precio':f'{nom[k]}: precio de lista 0 km, con impuestos'})
    if k!='seagullgsi': add('Autos',[k+'_consumo_ciudad',k+'_consumo_ruta'],{k+'_consumo_ciudad':f'{nom[k]}: consumo en ciudad',k+'_consumo_ruta':f'{nom[k]}: consumo en ruta'})
for k in ['seagull','ex2','yuanpro','ex5']: add('Autos',[k+'_garantia_bateria'],{k+'_garantia_bateria':f'{nom[k]}: garantía de la batería'})
add('Energía',['nafta_super95','triple_valle_con_iva','triple_llano_con_iva','triple_punta_con_iva','doble_fuera_con_iva','simple_101_600_con_iva','fijo_simple','fijo_doble_triple','publica_ac_efectivo','publica_dc_efectivo','publica_taxi','perdida_casa_sugerida','perdida_dc','wallbox_7kw','instalacion_32a','plan_redondo','aumento_nafta_anual','aumento_electricidad_anual'],
 {'perdida_casa_sugerida':'Energía que se pierde al cargar en casa','perdida_dc':'Energía que se pierde en carga rápida','wallbox_7kw':'Cargador de pared de 7 kW','instalacion_32a':'Instalación del cargador, hasta 5 m del tablero','publica_ac_efectivo':'Carga lenta en la red de UTE, con el cargo por conectar','publica_dc_efectivo':'Carga rápida en la red de UTE, con el cargo por conectar','aumento_nafta_anual':'Aumento anual de la nafta, en pesos','aumento_electricidad_anual':'Aumento anual de la electricidad, en pesos'})
add('Préstamos',['bbva_auto_usd','bbva_ev_usd','bbva_auto_ui','bbva_ev_ui','bbva_auto_uyu','bbva_ev_uyu','scotia_auto_usd','scotia_ev','itau_auto_usd_ui','iva_intereses','default_gastos','default_vida','inflacion_esperada_2027','devaluacion_anual'],
 {'bbva_auto_usd':'BBVA, auto a nafta en dólares','bbva_ev_usd':'BBVA, auto eléctrico en dólares','bbva_auto_ui':'BBVA, auto a nafta en UI','bbva_ev_ui':'BBVA, auto eléctrico en UI','bbva_auto_uyu':'BBVA, auto a nafta en pesos','bbva_ev_uyu':'BBVA, auto eléctrico en pesos','scotia_auto_usd':'Scotiabank, auto a nafta en dólares','scotia_ev':'Scotiabank, híbridos y eléctricos en dólares o UI','itau_auto_usd_ui':'Itaú, cualquier auto en dólares o UI','iva_intereses':'IVA sobre los intereses','default_gastos':'Gastos de otorgar el préstamo','default_vida':'Seguro de vida del préstamo','inflacion_esperada_2027':'Inflación esperada para 2027','devaluacion_anual':'Suba anual del dólar'})
add('Costos fijos',['patente_nafta_0km_2027','patente_nafta_usado_2027','patente_ev_0km_2027_franja1','patente_ev_0km_2027_franja2','patente_ev_0km_2027_franja3','patente_ev_2028_en_adelante','patente_bonif_contado','patente_tc_sucive','patente_minimo','empadronar_2027','gestoria','seguro_total_pct','imesi_ev_2027_1','imesi_ev_2027_2','imesi_ev_2027_3'],{'patente_nafta_0km_2027':'Patente de un 0 km a nafta','patente_nafta_usado_2027':'Patente a nafta, del segundo año en adelante','patente_ev_0km_2027_franja1':'Patente de un eléctrico 0 km que vale hasta USD 19.000 sin IVA','patente_ev_0km_2027_franja2':'Patente de un eléctrico 0 km que vale de USD 19.001 a 25.000 sin IVA','patente_ev_0km_2027_franja3':'Patente de un eléctrico 0 km que vale más de USD 25.000 sin IVA','patente_ev_2028_en_adelante':'Patente del eléctrico desde 2028','patente_bonif_contado':'Descuento por pagar la patente anual al contado','patente_tc_sucive':'Dólar que usa SUCIVE para la patente','patente_minimo':'Patente mínima por año','empadronar_2027':'Matrículas y documento del auto','imesi_ev_2027_1':'IMESI a eléctricos desde 2027, valor de importación hasta USD 19.000','imesi_ev_2027_2':'IMESI a eléctricos desde 2027, de USD 19.001 a 27.000','imesi_ev_2027_3':'IMESI a eléctricos desde 2027, más de USD 27.000','seguro_total_pct':'Seguro total por año, igual para los dos autos'})
add('Uso y reventa',['neum_14','neum_16','neum_17','neum_vida_nafta','neum_vida_ev','frenos_nafta','frenos_ev','bateria_12v','bateria_usd_kwh','degradacion','km_particular','km_uber_taxi'],
 {'mant_nafta_km':'Service del auto a nafta','mant_ev_km':'Service del eléctrico','neum_14':'Cubierta de 14 pulgadas, cada una','neum_16':'Cubierta de 16 pulgadas, cada una','neum_17':'Cubierta de 17 o 18 pulgadas, cada una','bateria_usd_kwh':'Cambio de la batería principal','km_particular':'Uso normal','km_uber_taxi':'Uso tipo Uber o taxi'})
for k,n,l in(('curva_nafta','Reventa del auto a nafta','retencion_uy_general'),('curva_ev','Reventa del eléctrico','retencion_modelos_uy')):
    b=v(k)['base'];F.append(dict(g='Uso y reventa',n=n,v=f"{b['1']}% al año, {b['3']}% a los 3, {b['5']}% a los 5 y {b['10']}% a los 10",f=str(V[k]['fecha']),l=V[l].get('link') or V[k].get('link') or '',t='estimado',d=True,
      o='Avisos de usados en Uruguay, con 7% de rebaja por negociación.' if k=='curva_nafta' else 'Avisos de usados en Uruguay hasta el año 4. Desde el año 5 es un supuesto: en Estados Unidos a los 5 años conservan 41%.'))
k1=lambda x:f"{100/x:.1f}".replace('.',',')
def porl(o,ev): # el valor como se muestra y, entre paréntesis, como lo publica la fuente
    u='kWh' if ev else 'litro'
    return f"{k1(o['ciudad'])} y {k1(o['ruta'])} km por {u} ({nf(o['ciudad'])} y {nf(o['ruta'])} {'kWh' if ev else 'L'}/100 km)"
for a,o,inm in CAT:
    F.append(dict(g='Autos',n=f"{o['nombre']}: precio de lista 0 km",v=f"USD {nf(a['precio'])}",f=str(a['precio_fecha']),l=a['precio_link'],t='estimado' if a['id']=='model3' else 'mercado',d=False,o={'yariscross':'Precio viejo, sin confirmar.','model3':'Estimado por Tesla para 2027.'}.get(a['id'],'')))
    F.append(dict(g='Autos',n=f"{o['nombre']}: consumo en ciudad y en ruta",v=porl(o,'kwh' in o),f=str(a['consumo_fecha']),l=a['consumo_link'],t='estimado' if inm or a['tipo_dato']=='estimado' else 'mercado',d=True,
      o=(f"INMETRO, de Brasil, da {k1(a['ciudad'])} y {k1(a['ruta'])} km por litro. Lo dividimos por 1,18, que es lo que mide de más frente a las pruebas uruguayas." if inm else 'No se pudo volver a abrir para confirmarlo.' if a['veredicto']=='no_confirmado' and a['id'] not in('tera','yariscross') else 'Medido en otra versión o año.' if a['tipo_dato']=='estimado' and a['id'] not in('tera','model3') else '')))
for x in NV.NUEVOS:
    o=x['auto'];g='Más autos eléctricos' if x['k']=='ev' else 'Más autos a nafta e híbridos'
    F.append(dict(g=g,n=f"{o['nombre']}: precio de lista 0 km",v=f"USD {nf(o['precio'])}",f=str(x['pf']),l=x['pl'],t='mercado',d=bool(x['pn']),o=x['pn']))
    F.append(dict(g=g,n=f"{o['nombre']}: consumo en ciudad y en ruta",v=porl(o,x['k']=='ev'),f=str(x['cf']),l=x['cl']or'',t=x['ct'],d=x['ct']=='estimado',o=x['cn']))
for x in US.L:
    o=x['auto'];g='Autos que solo se consiguen usados'
    F.append(dict(g=g,n=f"{o['nombre']}: precio de usado según el año",v='; '.join(f"{y}: USD {nf(p)}" for y,p in o['usados']),f=x['pf'],l=x['pl'],t='mercado',d=False,o='Valor del medio de los avisos publicados, no de ventas cerradas. Los años que faltan los calculamos con los vecinos.' if len(o['usados'])<=o['usados'][-1][0]-o['usados'][0][0] else 'Valor del medio de los avisos publicados, no de ventas cerradas.'))
    F.append(dict(g=g,n=f"{o['nombre']}: consumo en ciudad y en ruta",v=porl(o,False),f=x['cf'],l=x['cl'],t='mercado',d=False,o='Medido por Autoblog.'))
def us(n,v_,k,o='',t=None):
    x=U[k];F.append(dict(g='Autos usados',n=n,v=v_,f=str(x['fecha']),l=x.get('link')or'',t=t or x['tipo'],d=x['veredicto']=='no_confirmado',o=o))
us('Escribano para la compraventa','2% del precio más IVA, mínimo 6, 8 o 12 UR','transf_escribano','Faltan aportes y timbres, así que puede ser algo más. Suponemos que lo pagás vos.')
us('Certificado SUCIVE, registro y libreta','USD 203','transf_cert_sucive','Suma de los tres trámites, con valores de 2027.','estimado')
us('Unidad Reajustable (UR)','$ 1.951,01','ur_valor','No se pudo volver a abrir la fuente.')
us('Revisión mecánica e inspección técnica','USD 150','inspeccion_precompra','Visto solo en avisos.','estimado')
us('Informe de estado de la batería','USD 100','soh_diagnostico','Sin precio publicado. Es un supuesto.','estimado')
us('Patente de un usado a nafta','4,5% del valor de mercado','patente_usado_nafta_2027','Usamos el precio que ponés.')
us('Patente de un eléctrico empadronado hasta 2025','2,25% del valor de mercado','patente_usado_ev_hasta2025','Usamos el precio que ponés.')
us('Patente de un eléctrico empadronado en 2026','3% del valor 0 km','patente_usado_ev_2026','Lo aplicamos a los usados de 1 año.')
us('BBVA, préstamo para usados en dólares','8% TEA','usado_bbva_usd','Hasta 6 años de antigüedad, 60 meses. Más viejos, 50% del precio y 36 meses.')
us('BBVA, préstamo para usados en UI','6,9% TEA','usado_bbva_ui')
us('BBVA, préstamo para usados en pesos','9,9% TEA','usado_bbva_uyu','Promoción hasta el 31/12/2026.')
us('Tasa especial para eléctricos','No vale para usados','usado_linea_ev')
us('Service a nafta según los km del auto','USD 0,03, 0,05 y 0,066 por km','mant_usado_nafta','Hasta 80.000 km, hasta 160.000 y más de 160.000.')
us('Service del eléctrico según los km del auto','USD 0,012, 0,02 y 0,031 por km','mant_usado_ev','Hasta 80.000 km, hasta 160.000 y más de 160.000.')
us('Seguro de un usado','4,5% del precio, mínimo $ 22.000','seguro_usado_rango','Con más de 10 años suponemos seguro contra terceros, $ 20.000.','estimado')
us('Garantía de batería al segundo dueño','No lo publican BYD ni Geely','garantia_segundo_dueno','Pedilo por escrito antes de comprar.')
us('Reventa a nafta después de los 10 años','Baja 5% por año','curva_nafta_11_20')
us('Reventa del eléctrico después de los 10 años','Baja 10% por año','curva_ev_11_20','Supuesto: todavía no hay eléctricos de esa edad en venta.')
for n,t,o in(('Km por año que ya tiene un usado','15.000 km','Supuesto nuestro, editable.'),('Km por mes de «uso poco»','500 km por mes','Supuesto nuestro.'),('Mezcla de ciudad y ruta de cada escenario','80%, 70% y 90% ciudad','Supuesto nuestro.'),('Reparto de la carga de cada escenario','85% casa, 10% lenta y 5% rápida en uso normal','Supuesto nuestro.'),('Años que tenés el auto','5 años','Supuesto nuestro.'),('Entrega del préstamo','20% del precio','Supuesto nuestro. Varios bancos financian hasta el 100%.')):
    F.append(dict(g='Uso y reventa',n=n,v=t,f='2026-12-27',l='',t='estimado',d=True,o=o))
for k in AU:
    for a in AU[k]:
        q,nc=a.get('eq'),a.get('nc')
        if q: F.append(dict(g='Equipamiento',n=f"{a['nombre']}: equipamiento y baúl",v=', '.join([f"{q['a']} airbags"]+([f"baúl de {q['b']} litros"] if q['b'] else [])),f=q['f'],l=q['u'],t='mercado',d=False,o=q.get('v','')))
        if nc: F.append(dict(g='Estrellas de seguridad',n=f"{a['nombre']}: {'Latin' if nc['o']=='L' else 'Euro'} NCAP",v=f"{nc['e'][0]} de 5"+(f" adultos y {nc['e'][1]} de 5 niños" if len(nc['e'])>1 else ''),f=str(nc['a']),l=nc['u'],t='mercado',d=False,o=nc.get('t','')))
        q=q or DL.get(a['id'])
        if a.get('dec') and q: F.append(dict(g='Autonomía declarada',n=f"{a['nombre']}: autonomía que declara la marca",v=', '.join(f"{x} km {c}".strip() for x,c in a['dec']),f=q['f'],l=q['u'],t='mercado',d=False,o='Una fuente dice ciclo CLTC y otra NEDC.' if a['id'] in('seagull','seagullgsi') else ''))
open('../datos.js','a').write('const FUENTES = '+j(F)+';\n')
print(len(F))
for f in F: print(f['n'],'|',f['v'],'|',f['f'],'|',f['t'],'|',f['l'][:50])
