"""Arma el catálogo ampliado: precios de lista + consumo medido, de INMETRO o estimado."""
import json,re
R='investigacion/'
AB='https://www.autoblog.com.uy/p/precios-0km.html'; PB='https://static.ndmais.com.br/2026/03/Tabela-PBEV-2026_27_FEV-REV05-2-2.pdf'
W={a['id']:a for a in json.load(open(R+'verificado2.json'))['autos']}
EVJ={a['id']:a for a in json.load(open(R+'nuevos_ev.json'))}
NJ={a['id']:a for a in json.load(open(R+'nuevos_nafta.json'))}
rod=lambda t:(lambda m:int(m[1]) if m else None)(re.search(r'R(\d\d)',str(t or ''))) or (t if isinstance(t,int) else None)
cub=lambda r:100 if not r else 75 if r<=14 else 100 if r<=16 else 135
NUEVOS=[]   # dict(k, auto, precio_link, precio_fecha, precio_tipo, precio_nota, cons_link, cons_fecha, cons_tipo, cons_nota)
EN='https://enchufados.uy/novedades/autos-electricos-mas-baratos-uruguay-2026'
# ---- eléctricos ----
F={'WLTP':1.04,'WLTC':1.04,'NEDC':1.13,'CLTC':1.33}
HERM={'nammi330':(11,16,'Nammi 430'),'nammi330eu':(11,16,'Nammi 430'),'yuanprox':(12.7,16.0,'Yuan Pro GS'),'yuanpromax':(12.7,16.0,'Yuan Pro GS'),'ev3light':(12.5,16.4,'EV3 de batería grande'),'vigoe2':(11.8,14.5,'Vigo E2+'),'mg4ext':(15.4,18.0,None)}
NOMAS={'ami','seal','equinoxev','forthings7','kwidetech','ev5','mg4ext','baiceu5','deepals5'}
TAM={'suv':(14.2,16.8),'suv_chico':(13.0,16.0),'sedan':(13.0,15.0),'hatch':(12.2,16.0),'pickup':(19.5,24.0),'citycar':(9.5,12.5)}
DR='https://www.drivo.com.uy/blog/autos-0km-mas-baratos-uruguay'
for l in open(R+'nuevos_ev.txt'):
    p=l.strip().split('|')
    if len(p)<5: continue
    i,n,pr,kwh,sg=p
    if i in NOMAS: continue
    j=EVJ.get(i,{}); pr=j.get('precio') or pr; kwh={'bz4x':73.1,'evitara':61}.get(i) or float(kwh); pr=int(pr)
    link=j.get('precio_link') or (EN if i in('macaron','wulingmini','binguo','binguos','riddara55') else AB); fch=j.get('precio_fecha') or '2026-12'
    av='';aut,cic=j.get('autonomia'),j.get('ciclo')
    if i in('riddara55','mcrown'): aut,cic=(298,'NEDC') if i=='riddara55' else (205,'CLTC'); j={**j,'autonomia_link':EN,'fecha':'2026-12-09'}
    if j.get('ciudad'):
        c,r=j['ciudad'],j['ruta']; mism='no en esta' in (j.get('nota') or '') or 'no en esta versión' in (j.get('nota') or '')
        cl,cf,ct=j['consumo_link'],j.get('fecha'),'estimado' if mism else 'mercado'; cn='Medido en otra versión del mismo auto.' if mism else 'Medido por Autoblog.'
        if mism: av='Consumo medido en otra versión.'
    elif i in HERM:
        c,r,o=HERM[i]; cl,cf,ct,cn='','2026-12','estimado',f'Usamos el del {o}, que es casi el mismo auto.'; av='Consumo tomado de otra versión.'
    elif aut and cic:
        m=kwh/aut*100*F[cic]; c,r=round(m*.93,1),round(m*1.17,1); cl,cf,ct=j['autonomia_link'],j.get('fecha'),'estimado'
        cn=f'Calculado con la autonomía publicada ({aut} km {cic}), ajustada a lo que miden las pruebas uruguayas.'; av='Consumo estimado con la autonomía que publica la marca.'
    elif i=='pony': c,r=TAM['citycar'];cl,cf,ct,cn='','2026-12','estimado','Estimado por el tamaño del auto.';av='Consumo estimado por el tamaño del auto.'
    else: c,r=TAM[sg];cl,cf,ct,cn='','2026-12','estimado','Estimado por el tamaño del auto: no encontramos una medición.';av='Consumo estimado por el tamaño del auto.'
    if i=='binguo': av+=' Es para cuatro pasajeros.'
    gb=j.get('garantia_bateria') or ''
    if j.get('garantia_bateria') and not re.match(r'\d+ años',gb): gb=''
    if i=='omodae5l': c,r=14.1,17.7
    NUEVOS.append(dict(k='ev',seg=sg,auto=dict(id=i,nombre=n,precio=pr,ciudad=c,ruta=r,garantia='',cubierta=cub(rod(j.get('rodado'))),hibrido=False,kwh=kwh,garantiaBat=gb,aviso=av),pl=link,pf=fch,pt='mercado',pn='',cl=cl,cf=cf or '2026-12',ct=ct,cn=cn))
# ---- nafta e híbridos: Autoblog (lista) ----
I=lambda a,b:('i',a,b)               # km/l de INMETRO, nafta
A=lambda a,b,l,f,n='':('a',a,b,l,f,n) # medido por Autoblog u otra prueba
X=lambda a,b,n:('x',a,b,n)           # estimado
def deV(i,n=None):
    a=W[i]
    if a['consumo_fuente'].startswith('inmetro'): return I(round(100/a['ciudad'],1),round(100/a['ruta'],1))
    return A(a['ciudad'],a['ruta'],a['consumo_link'],a['consumo_fecha'],n or '')
ONT=X(6.4,4.8,'Usamos el del Onix Premier.');TRK=X(8.5,5.6,'Medido en la Tracker LT, con el mismo motor.')
K14=A(7.3,5.6,NJ['soluto']['consumo_link'],NJ['soluto']['consumo_fecha'],'Medido en la versión manual de 2019.')
K3=A(6.8,5.9,NJ['k3']['consumo_link'],NJ['k3']['consumo_fecha'],'Medido en la GT-Line automática.');K3C=A(6.7,5.9,NJ['k3cross']['consumo_link'],NJ['k3cross']['consumo_fecha'],'Medido en la GT-Line automática.')
JOL=A(8.0,6.9,NJ['jolion']['consumo_link'],NJ['jolion']['consumo_fecha'],'Medido en la versión 2022.')
GX3=A(8.2,6.3,'https://www.autoblog.com.uy/2019/07/prueba-geely-gx3-15-gf.html','2019-07-26','Medido en el GX3 manual de 2019, con motor 1.5.')
MAG=A(6.5,5.8,'https://www.autoblog.com.uy/2026/01/prueba-nissan-magnite-10-turbo.html','2026-01-08','Medido en la Exclusive CVT.')
KON=A(4.0,5.2,'https://www.autoblog.com.uy/2024/07/prueba-doble-hyundai-kona-hybrid-safe.html','2024-07-19')
TG4=A(4.8,6.0,'https://autotest.com.ar/pruebas/chery-tiggo-4-hibrido-test-drive/','2026-11-30','Medido por Autotest, de Argentina. En ruta, a 100 km/h.')
TG2=X(7.9,6.2,'Medido en el Tiggo 2 Pro 1.0 turbo. Este lleva otro motor.')
MH=X(6.9,5.7,'Usamos el del Peugeot 2008, que comparte motor y caja.')
T='''onixlt|Chevrolet Onix LT 1.0 M/T|hatch|18990|I(13.5,16.3)
onixltz|Chevrolet Onix LTZ 1.0 Turbo M/T|hatch|22490|I(13.7,17.7)
onixrs|Chevrolet Onix RS 1.0 Turbo A/T|hatch|24990|ONT
onixplt|Chevrolet Onix Plus LT 1.0 M/T|sedan|19990|I(13.9,17.1)
onixpltz|Chevrolet Onix Plus LTZ 1.0 Turbo M/T|sedan|23490|I(13.3,16.8)
onixpp|Chevrolet Onix Plus Premier 1.0 Turbo A/T|sedan|25990|I(12.2,16.0)
sonic|Chevrolet Sonic Premier 1.0 Turbo A/T|suv_chico|26990|X(7.2,5.6,'Usamos el del Onix automático en la tabla de INMETRO, con algo más por el tamaño.')
trackerltz|Chevrolet Tracker LTZ 1.2 Turbo A/T|suv_chico|31990|TRK
trackerpre|Chevrolet Tracker Premier 1.2 Turbo A/T|suv_chico|33790|TRK
montanalt|Chevrolet Montana LT 1.2 Turbo A/T|pickup|20990|I(11.0,13.5)
montanapre|Chevrolet Montana Premier 1.2 Turbo A/T|pickup|26990|I(11.0,13.5)
c3live|Citroën C3 Live 1.0 M/T|hatch|15990|I(13.2,14.5)
c3feel|Citroën C3 Feel 1.0 M/T|hatch|17990|I(13.2,14.5)
c3you|Citroën C3 You! 1.0 Turbo CVT|hatch|22990|I(11.5,12.9)
basaltlive|Citroën Basalt Live Pack 1.0 M/T|suv_chico|15990|I(13.2,14.3)
basaltfeel|Citroën Basalt Feel 1.0 M/T|suv_chico|16990|I(13.2,14.3)
mobitrek|Fiat Mobi Trekking 1.0 M/T|citycar|16390|I(14.0,15.1)
argoend|Fiat Argo Endurance 1.3 M/T|hatch|17990|I(12.9,14.7)
argotrekmt|Fiat Argo Trekking 1.3 M/T|hatch|20990|I(12.9,14.7)
pulsemt|Fiat Pulse Drive 1.3 M/T|suv_chico|23990|I(12.6,14.5)
pulsecvt|Fiat Pulse Drive 1.3 CVT|suv_chico|25990|I(13.0,14.7)
fastbackimp|Fiat Fastback Impetus T200 1.0 CVT|suv|28990|deV('fastback')
stradaend|Fiat Strada Endurance Cabina Plus 1.3 M/T|pickup|16490|I(13.0,14.7)
stradavol|Fiat Strada Volcano Cabina Doble 1.3 CVT|pickup|21290|I(12.6,13.5)
toro|Fiat Toro Freedom 1.3 T270 A/T|pickup|29990|I(9.4,10.8)
torovol|Fiat Toro Volcano 1.3 T270 A/T|pickup|32990|I(9.4,10.8)
wrvsport|Honda WR-V Sport 1.5 CVT|suv|27900|I(12.0,12.8)
wrvexl|Honda WR-V EX-L 1.5 CVT|suv|31900|I(12.0,12.8)
hrv|Honda HR-V EX-L 1.5 CVT|suv|34900|I(12.5,13.9)
hb20c|Hyundai HB20 1.0 Comfort M/T|hatch|16990|I(13.3,15.4)
hb20p|Hyundai HB20 1.0 Premium M/T|hatch|19990|I(13.3,15.4)
hb20at|Hyundai HB20 1.6 Premium A/T|hatch|24990|X(7.4,5.6,'El del 1.6 manual, con algo más por la caja automática.')
hb20s|Hyundai HB20S 1.0 Comfort M/T|sedan|18990|I(13.4,15.4)
hb20sp|Hyundai HB20S 1.0 Premium M/T|sedan|20990|I(13.4,15.4)
hb20s16|Hyundai HB20S 1.6 Premium M/T|sedan|23990|X(6.9,5.3,'Usamos el del HB20 1.6 manual.')
cretalim|Hyundai Creta Limited 1.0 T-GDi A/T|suv|32990|deV('creta')
kona|Hyundai Kona Hybrid Safe 1.6 DCT|suv|39990|KON|h
gx3gb|Geely GX3 Pro GB 1.5 M/T|suv_chico|16990|GX3
gx3gc|Geely GX3 Pro GC 1.5 M/T|suv_chico|17990|GX3
gx3gf|Geely GX3 Pro GF 1.5 CVT|suv_chico|20990|GX3
cityraygc|Geely Cityray GC 1.5T DCT|suv|29990|X(7.2,5.7,'Usamos el de la Cityray GK, con el mismo motor.')
cityraygf|Geely Cityray GF 1.5T DCT|suv|33990|X(7.2,5.7,'Usamos el de la Cityray GK, con el mismo motor.')
jolionmt|GWM Haval Jolion Elite 1.5T M/T|suv|19990|JOL
jolion|GWM Haval Jolion Deluxe 1.5T DCT|suv|21990|JOL
tiggo2|Chery Tiggo 2 Pro 1.5 M/T|suv_chico|16990|TG2
tiggo2cvt|Chery Tiggo 2 Pro 1.5 CVT|suv_chico|21990|TG2
tiggo4|Chery Tiggo 4 CSH Luxury 1.5 híbrido|suv|27990|TG4|h
tiggo4p|Chery Tiggo 4 CSH Premium 1.5 híbrido|suv|30990|TG4|h
soluto|Kia Soluto LX Plus 1.4 M/T|sedan|17990|K14
solutoat|Kia Soluto LX Plus 1.4 A/T|sedan|19990|K14
k3|Kia K3 Sedán LX 1.4 M/T|sedan|23990|K3
k3at|Kia K3 Sedán EX 1.4 A/T|sedan|26990|K3
k3cross|Kia K3 Cross LX 1.4 M/T|hatch|24990|K3C
k3crossat|Kia K3 Cross EX 1.4 A/T|hatch|27990|K3C
avenger|Jeep Avenger Altitude T200 MHEV 1.0 CVT|suv_chico|24990|MH|h
avengerl|Jeep Avenger Longitude T200 MHEV 1.0 CVT|suv_chico|27990|MH|h
renegade|Jeep Renegade Altitude 1.3 T270 A/T|suv|29990|I(11.1,12.4)
compass|Jeep Compass Sport 1.3 T270 A/T|suv|34990|I(10.1,12.1)
versadrive|Nissan Versa Drive Sense 1.6 M/T|sedan|23990|X(7.4,5.7,'Usamos el del Versa automático.')
versasense|Nissan Versa Sense 1.6 M/T|sedan|25990|X(7.4,5.7,'Usamos el del Versa automático.')
versaadv|Nissan Versa Advance 1.6 CVT|sedan|27990|I(11.5,15.0)
magnite|Nissan Magnite Advance 1.0 Turbo M/T|suv_chico|24990|MAG
magnitecvt|Nissan Magnite Advance 1.0 Turbo CVT|suv_chico|26490|MAG
kickssense|Nissan Kicks Sense 1.0T EDC|suv|31990|deV('kicks')
kicksexc|Nissan Kicks Exclusive 1.0T EDC|suv|36490|deV('kicks')
p208act|Peugeot 208 Active 1.0 M/T|hatch|17990|I(13.6,15.3)
p208sty|Peugeot 208 Style 1.0 M/T|hatch|19990|I(13.6,15.3)
p208gt|Peugeot 208 GT T200 MHEV 1.0 CVT|hatch|25490|deV('p208')|h
p2008gt|Peugeot 2008 GT T200 MHEV 1.0 CVT|suv|29990|deV('p2008')|h'''
def pon(i,n,sg,pr,c,h,pl,pf,pn,r=None,gar=''):
    av=''
    if c[0]=='i': ci,ru,cl,cf,ct,cn=round(100/c[1]/1.18,1),round(100/c[2]/1.18,1),PB,'2026-02-27','estimado',f"INMETRO, de Brasil, da {str(c[1]).replace('.',',')} y {str(c[2]).replace('.',',')} km por litro. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas."; av='Consumo estimado a partir de la medición de Brasil.'
    elif c[0]=='a': ci,ru,cl,cf,cn=c[1:6]; ct='estimado' if cn and 'Autotest' not in cn else 'mercado'; av=cn if cn and len(cn)<110 else ''; cn=cn or 'Medido por Autoblog.'
    else: ci,ru,cn=c[1:4]; cl,cf,ct='','2026-12','estimado'; av='Consumo estimado a partir de un auto parecido.'
    if pn: av=(pn+' '+av).strip()
    NUEVOS.append(dict(k='na',seg=sg,auto=dict(id=i,nombre=n,precio=pr,ciudad=ci,ruta=ru,garantia=gar or '',cubierta=cub(rod(r)),hibrido=h,aviso=av),pl=pl,pf=pf,pt='mercado',pn=pn,cl=cl,cf=cf or '2026-12',ct=ct,cn=cn))
for l in T.split('\n'):
    p=l.split('|'); pon(p[0],p[1],p[2],int(p[3]),eval(p[4]),len(p)>5,AB,'2026-12','')
# ---- Renault, Suzuki, VW, Toyota ----
SA=('x',6.7,4.9,'Usamos el del Sandero 1.0, con el mismo motor.');DU=X(7.3,5.6,'Usamos el del Duster 1.6 manual, con el mismo motor.');DC=X(7.5,5.7,'Usamos el del Duster 1.6 CVT.')
SW=X(4.6,4.0,'Usamos el del Swift Hybrid manual, con el mismo motor.');FR=('a',6.0,4.9,'https://www.autofact.cl/blog/comprar-auto/modelos/suzuki-fronx','2025-07-10','Es el homologado en Chile (16,7 y 20,4 km por litro). En la calle suele gastar más.')
EXTRA={'logan':SA,'stepway':SA,'stepway16':DU,'stepway16cvt':DC,'duster_t':DC,'oroch_cargo':DU,'oroch_zen':DU,'oroch_outsider':DU,'oroch':DC,
 'alto':X(5.6,4.1,'Usamos el del Celerio, con el mismo motor.'),'swift_cvt':SW,'swift_glx_cvt':SW,'dzire':SW,'dzire_cvt':SW,'fronx':FR,'fronx_at':FR,'fronx_glx':FR,'fronx_glx_at':FR,
 'polo':I(13.1,16.1),'polo_high':I(12.5,15.2),'virtus':I(12.2,14.9),'virtus_comf':I(12.2,14.9),'virtus_high':I(12.2,14.9),'tera_trend':A(7.0,5.4,'https://www.autoblog.com.uy/2025/09/prueba-volkswagen-tera-trend-10-mpi-mt.html','2025-09'),
 'nivus_mt':X(7.0,5.5,'Usamos el del Nivus automático.'),'tcross_mt':X(6.8,5.6,'Usamos el del T-Cross automático.'),'saveiro':I(11.2,12.9),'saveiro_cd':I(11.3,12.4),
 'yaris':X(6.7,5.9,'Usamos el del Yaris Cross 1.5 a nafta en la tabla de INMETRO, ajustado.'),'yaris_s':X(6.7,5.9,'Usamos el del Yaris Cross 1.5 a nafta en la tabla de INMETRO, ajustado.'),
 'rav4':A(5.2,5.1,'https://www.autoblog.com.uy/2019/06/prueba-toyota-rav4-hybrid-limited-25.html','2019-06-14','Medido en la generación anterior.')}
YA={'kwid_outsider','swift','tera','yariscross'}
for a in NJ.values():
    i=a['id']
    if i in YA or not a['precio']: continue
    c=EXTRA.get(i) or (A(a['ciudad'],a['ruta'],a['consumo_link'],a['consumo_fecha'],'' if 'misma versión' in(a['consumo_nota']or'') else (a['consumo_nota'] or '').split(' (dato')[0].rstrip('.')+'.') if a['ciudad'] else None)
    if not c: continue
    mt='motortop' in a['precio_link']; tm='todomotor' in a['precio_link']; pn=''
    if i.split('_')[0] in('clio','sandero','logan','stepway','stepway16','stepway16cvt'): pn='El precio sale de una sola lista, de noviembre de 2026. Confirmá que siga a la venta 0 km.'
    elif i in('polo','polo_high','virtus_comf','tcross','fronx_at','fronx_glx','fronx_glx_at'): pn='Hay listas con otro precio. Confirmalo.'
    elif a['precio_fecha']<'2026-06': pn='El precio es de '+{'2025-09':'setiembre de 2025','2026-02':'febrero de 2026','2026-03':'marzo de 2026','2026-05':'mayo de 2026'}.get(a['precio_fecha'][:7],a['precio_fecha'][:7])+'. Confirmalo.'
    elif i in('duster','duster_cvt','duster_iconic','duster_t','corolla_seg','corollacross_seg','rav4','swift_glx','swift_glx_cvt','dzire_cvt','oroch_cargo','oroch_zen','oroch_outsider','oroch'): pn='Hay listas con otro precio. Confirmalo.'
    nid={'kwid':'kwid_evo'}.get(i,i)
    pon(nid,a['nombre'].replace(' (caja no indicada)',''),a['segmento'],a['precio'],c,a['tipo']=='hibrido',a['precio_link'],a['precio_fecha'],pn,a.get('rodado'),a.get('garantia'))

for x in NUEVOS:
    x['auto']['aviso']=x['auto']['aviso'].replace('Medido ','Consumo medido ').replace('Es el homologado en Chile','Consumo homologado en Chile')
