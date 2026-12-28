# Autos que ya no se venden 0 km: precio por año de los avisos (usadojusto.uy) y consumo medido por Autoblog
BL='https://www.autoblog.com.uy/';UJ='https://usadojusto.uy/precio/';LN='https://www.latinncap.com/es/resultado/'
def _a(d,*p): return [[d+i,x] for i,x in enumerate(p) if x]
# id, nombre, segmento, precios, página de precios, fecha, ciudad, ruta, nota de la prueba, fecha, rodado, baúl, airbags, equipamiento, pantalla, aviso, estrellas
D=[
('fiesta','Ford Fiesta 1.6 SE M/T','hatch',_a(2014,10000,9700,10000,9500,10500,10500),'ford-fiesta','2026-12-26',7.3,5.6,'2018/09/prueba-ford-fiesta-16-se-mt','2018-09-14',16,281,2,'esc cp alea',6.5,'',(2012,[4,4],2,'ford-fiesta-2-airbags')),
('ecosport15','Ford EcoSport 1.5 SE M/T','suv_chico',_a(2018,12700,12900,12500,15600),'ford-ecosport','2026-12-27',7.3,5.8,'2018/08/prueba-ford-ecosport-15-se-mt','2018-08-24',15,362,2,'esc cp alea',6.5,'',(2013,[5,3],2,'ford-ecosport-2-airbags-desde-agosto-de-2013')),
('ecosport16','Ford EcoSport 1.6 M/T','suv_chico',_a(2013,9500,11000,10700,13500,10900),'ford-ecosport','2026-12-27',8.3,6.6,'2018/08/prueba-ford-ecosport-15-se-mt','2018-08-24',16,362,2,'esc alea sens',None,'De 2016 hay solo 2 avisos.',(2013,[5,3],2,'ford-ecosport-2-airbags-desde-agosto-de-2013')),
('focus','Ford Focus 2.0 SE Plus PowerShift','hatch',_a(2017,14300,14900),'ford-focus','2026-12-27',10.5,6.7,'2016/12/prueba-ford-focus-hatch-20-se-plus','2016-12-15',17,316,6,'esc cam sens cp techo alea',8,'',(2013,[5,4],2,'ford-focus-iii-2-airbags')),
('kamas','Ford Ka+ 1.5 SEL M/T','sedan',_a(2020,11200,13700),'ford-ka','2026-12-06',7.5,5.5,'2020/05/prueba-doble-ford-ka-15-sel-mt-y','2020-05-21',15,445,6,'esc cam sens cp alea',7,'Hay solo 4 avisos de cada año.',(2020,[0],2,'ford-ka-2-airbags-2020')),
('gol','Volkswagen Gol 1.6 Trendline M/T','hatch',_a(2013,9000,8900,10500,11200,10200,11500,12200,11900,13700,13500),'volkswagen-gol','2026-12-26',9.0,6.3,'2016/07/prueba-volkswagen-gol-hatch-16-trendline','2016-07-29',15,285,2,'alea',5,'Con caja automática gasta algo menos: 12,5 km por litro en ciudad.',None),
('up','Volkswagen up! 1.0 M/T','citycar',_a(2016,9500,10000,10000,10500,11500),'volkswagen-up','2026-12-25',7.7,5.4,'2015/06/prueba-volkswagen-high-up-10','2015-06-12',15,285,2,'alea',None,'',(2014,[5,4],2,'volkswagen-up-2-airbags')),
('uno','Fiat Uno Way 1.4 M/T','citycar',_a(2016,8800,9000,9000,9900),'fiat-uno','2026-10-26',8.0,5.4,'2015/12/prueba-fiat-uno-way-14-semi-full','2015-12',14,280,2,'alea',None,'',None),
('cruze5','Chevrolet Cruze 5 1.4 Turbo A/T','hatch',_a(2017,15100,0,16700,18700,17900,17900,19500),'chevrolet-cruze','2026-12-16',7.8,5.8,'2017/05/prueba-chevrolet-cruze-5-ltz-14-turbo-at','2017-05-25',17,290,6,'esc cam sens cp techo alea',8,'',(2019,[5,4],6,'chevrolet-cruze-6-airbags-desde-21-05-2019-vin-8agbb69s0lr100117')),
('prisma','Chevrolet Prisma Joy 1.0 M/T','sedan',_a(2017,10400,10600,11000),'chevrolet-prisma','2026-12-16',7.2,5.6,'2017/02/prueba-chevrolet-prisma-joy-10','2017-02-24',14,500,2,'',None,'',(2018,[3,3],2,'chevrolet-onix-prisma-2-airbags-desde-15-01-2018-vin-9bgks48u0jg313644')),
('clio4','Renault Clio IV Expression 1.2 M/T','hatch',_a(2015,9900,10900,10200,11000),'renault-clio','2026-12',6.8,5.5,'2014/12/contacto-renault-clio-iv-expression-12','2014-12-05',16,300,4,'esc alea',7,'El precio puede mezclar avisos del Clio Mío, que es más barato.',None),
('sandero16','Renault Sandero Expression 1.6 M/T','hatch',_a(2015,8500,8700,8400,8900),'renault-sandero','2026-12-23',8.7,6.6,'2015/01/prueba-renault-sandero-expression-16-8v','2015-01-26',15,320,2,'',None,'',(2018,[1,3],2,'renault-sandero-logan-2-airbags')),
('rio3','Kia Rio 1.4 EX M/T','hatch',_a(2013,10500,10000,10700,11000,10400),'kia-rio','2026-12',7.6,5.0,'2015/07/prueba-kia-rio-hatch-ex-14-cvvt','2015-07-17',17,288,6,'alea',None,'',None),
('rio4','Kia Rio 1.4 EX Plus M/T','hatch',_a(2018,11800,14400,11900,15200),'kia-rio','2026-12',7.2,5.2,'2018/07/contacto-kia-rio-hatch-ex-plus-mt-14','2018-07-05',17,290,6,'esc cam techo alea',5,'Salvo de 2019, hay un solo aviso de cada año.',(2017,[2,2],1,'kia-new-rio-sedan-1-airbag')),
('etios','Toyota Etios Sedán 1.5 XLS M/T','sedan',_a(2015,11000,10900,0,12400,0,12500),'toyota-etios','2026-12-27',8.4,5.3,'2018/07/prueba-toyota-etios-sedan-15-xls-mt','2018-07-06',15,562,2,'esc alea',7,'Hay solo 2 o 3 avisos de cada año.',(2019,[4,4],2,'toyota-etios-2-airbags-2019')),
('p308','Peugeot 308 1.2 PureTech 130 A/T','hatch',_a(2016,14800,14800,13500,16000,15200),'peugeot-308','2026-12-27',7.9,5.2,'2015/11/prueba-peugeot-new-308-12-puretech-130','2015-11-20',17,330,6,'esc cam sens techo alea',9.7,'',None),
]
L=[]
for i,n,s,pr,pu,pf,c,r,u,f,rod,b,air,eq,pan,av,nc in D:
    o=dict(id=i,nombre=n,precio=pr[-1][1],ciudad=c,ruta=r,garantia='',seg=s,cubierta=75 if rod<=14 else 100 if rod<=16 else 135,hibrido=False,aviso=('El precio junta todas las versiones. '+av).strip(),usados=pr,
      eq=dict(a=air,s=eq.split(),p=pan,b=b,u=BL+u+'.html',f=f,v=f'La nota es de {f[:4]}. Mirá qué trae el que te ofrecen.'))
    if nc: o['nc']=dict(o='L',a=nc[0],e=nc[1],n=nc[2],u=LN+nc[3],t='')
    L.append(dict(auto=o,pl=UJ+pu,pf=pf,cl=BL+u+'.html',cf=f))
