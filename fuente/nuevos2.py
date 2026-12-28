"""Segunda tanda: todo lo que queda de la lista de precios 0 km y tiene un consumo publicado o un hermano medido."""
import json,re
import nuevos as NV
R=NV.R;AB=NV.AB;PB=NV.PB;I=NV.I;X=NV.X
I2=lambda a,b,de:('i',a,b,de)
LISTA=json.load(open(R+'lista.json'));PR=json.load(open(R+'pruebas.json'))
CW='https://www.carwhere.com/mpg/'
def prueba(k):
    r=[p for p in PR if p['t'].startswith(k)]
    assert len(r)==1,(k,[p['t'] for p in r]); return r[0]
def P(k,nota=''):                    # misma versión o casi: medido por Autoblog
    p=prueba(k); return ('a',p['c'],p['r'],p['u'],p['f'],nota)
def H(k): p=prueba(k); return P(k,'Medido en otra versión: '+corto(p['t'])+'.')   # hermano
def S(k,sin): p=prueba(k); return ('x',p['c'],p['r'],f"Usamos el del {corto(p['t'])}, {sin}.",p['u'],p['f'])
def IH(a,b): return ('ih',a,b)       # híbridos en INMETRO: ajuste propio
def U(c,r,pag,h=0): return ('u',c,r,pag,h)
def D(m,q,h=0): return ('d',m,q,h)   # consumo mixto que declara la marca
def W(km,cic,q): return ('w',km,cic,q) # autonomía declarada
BL='https://www.autoblog.com.uy/'
def C(a,b,p): return ('c',a,b,p)       # km/l homologados en Chile
KARD=None                            # lo completa gen.py con el dato del Kardian Iconic
def corto(t): return re.sub(r' \([^)]*\)| (DKG )?Steptronic.*| AMG SPEED.*| 9G-TRONIC.*| 7G-DCT| S tronic.*| Tiptronic| (e-)?CVT.*| DCT| EDC| A/T.*| M/T.*| AT\d+.*| EAT\d| e-DCS6| DKG.*','',t).strip()
POST={p['t']:p for p in json.load(open(R+'posts_min.json'))}
def nota(q):
    c=[p for t,p in POST.items() if t=='Lanzamiento: '+q] or [p for t,p in POST.items() if q in t]; assert c,q
    return max(c,key=lambda p:p['f'])
HIB4=X(5.0,5.7,'Promedio de cuatro SUV híbridos parecidos que midió Autoblog: no hay medición de este.')
ML=dict(AUDI='Audi',BMW='BMW',BYD='BYD',GWM='GWM',JAC='JAC',KGM='KGM',MG='MG',RAM='RAM',DFSK='DFSK',BAIC='BAIC',BAW='BAW',GAC='GAC',JMC='JMC',MINI='MINI',SEAT='Seat',SMART='smart',iCAUR='iCAUR')
# marca @ expresión sobre el nombre de la lista | segmento | consumo [| h]     (gana la primera; '-' = ya está o no va)
T='''FORD@^Mustang|deportivo|U(16,24,'ford/mustang')
FORD@^Territory|suv|HIB4|h
FORD@^Bronco Sport Big|suv|P('Ford Bronco Sport')
FORD@^Bronco Sport Wild|suv|U(21,27,'ford/bronco-sport')
FORD@^Everest|suv|U(19,24,'ford/ranger')
FORD@^Explorer|suv|U(20,27,'ford/explorer')
FORD@^Bronco Bad|suv|U(17,17,'ford/bronco')
FORD@Hybrid AWD|pickup|U(40,34,'ford/maverick',1)|h
FORD@^Maverick Lariat 2.0|pickup|P('Ford Maverick Lariat','Medido en la Lariat FX4 de 2024.')
FORD@^Maverick|pickup|H('Ford Maverick Lariat')
FORD@Raptor V6 3.0 Eco|pickup|P('Ford Ranger Raptor')
FORD@^F-150 3.5|pickup|U(17,23,'ford/f-150')
FORD@^F-150 Raptor|pickup|U(14,18,'ford/f-150')
AUDI@^A3 .*35 TFSI|hatch|S('Seat León FR','con el mismo motor')
AUDI@^RS 3|deportivo|I(7.3,9.9)
AUDI@^Q3 .*1.4|suv_chico|S('Audi Q3 Advanced','de la generación anterior con el mismo motor')
AUDI@^Q5 .*2.0 TFSI (quattro )?S tronic|suv|I(8.3,10.2)
AUDI@^SQ5 Sportback|suv|I(6.9,8.9)
AUDI@^SQ5 3|suv|I(7.2,9.2)
AUDI@^Q7 45|suv|U(20,26,'audi/q7')
AUDI@^Q7 55|suv|I(7.0,8.6)
AUDI@^Q8 55|suv|I(6.8,7.7)
AUDI@^A6 Sportback e-tron|sedan|S('Audi Q6 e-tron','con la misma batería')
AUDI@e-tron GT|deportivo|S('Audi RS e-tron GT','de la versión anterior')
AUDI@^Q6 (Sportback )?e-tron|suv|H('Audi Q6 e-tron')
BMW@^118 M|hatch|P('BMW 118 M')
BMW@^118|hatch|H('BMW 118 M')
BMW@^M135i|deportivo|I(9.7,12.7)
BMW@^218 Gran|sedan|S('BMW 118 M','con el mismo motor')
BMW@^M235|deportivo|I(8.9,12.3)
BMW@^220i|deportivo|I(11.4,14.9)
BMW@^M2 |deportivo|I(7.2,9.3)
BMW@^M340i|sedan|P('BMW M340i','Medido en la versión de 2022.')
BMW@^M3 Comp|deportivo|I(7.0,9.3)
BMW@^M4 Comp|deportivo|I2(7.0,9.3,'el M3 Competition, con el mismo motor')
BMW@^X4 xDrive20i|suv|S('BMW X3 20','de la generación siguiente')
BMW@^M440i|deportivo|S('BMW M340i','con el mismo motor')
BMW@^M240i|deportivo|S('BMW M340i','con el mismo motor')
BMW@^420i Cab|deportivo|I(9.8,12.5)
BMW@^X1 sDrive18i|suv|P('BMW X1','Medido en la versión de 2022.')
BMW@^X1 M35i|suv|I(8.9,11.6)
BMW@^X2 xDrive20i|suv|I(9.9,13.1)
BMW@^X2 M35i|suv|I(8.9,11.6)
BMW@^X3 20 2.0 T xLine Plus|suv|P('BMW X3 20')
BMW@^X3 20 |suv|H('BMW X3 20')
BMW@^X3 M50|suv|I(9.6,10.9)
BMW@^X5 xDrive40i|suv|P('BMW X5','Medido en la versión de 2022.')
BMW@^X6 xDrive40i|suv|S('BMW X5','con el mismo motor')
BMW@^X7 xDrive40i Urban|suv|P('BMW X7')
BMW@^X7 xDrive40i|suv|H('BMW X7')
BMW@^i4|sedan|W(490,'WLTP','BMW i4 Gran')
BMW@^i7|sedan|W(601,'WLTP','BMW i7 LCI')
BMW@^iX1 eDrive20 xLine Plus|suv|P('BMW iX1')
BMW@^iX1|suv|H('BMW iX1')
BMW@^iX2 xDrive30 M Sport Pro|suv|P('BMW iX2')
BMW@^iX2|suv|H('BMW iX2')
BMW@^iX3 50 xDrive M Sport Pro|suv|P('BMW iX3 50')
BMW@^iX3|suv|H('BMW iX3 50')
BMW@^iX xDrive|suv|H('BMW iX xDrive40')
MINI@^Cooper E Cl|hatch|P('MINI Cooper E')
MINI@^(Cooper SE|John Cooper Works E )|hatch|H('MINI Cooper E')
MINI@^Aceman E|suv_chico|P('MINI Aceman')
MINI@Aceman|suv_chico|H('MINI Aceman')
MINI@^Countryman E F|suv|P('MINI Countryman')
MINI@^Countryman (E|SE) |suv|H('MINI Countryman')
MINI@^Cooper Cabrio|deportivo|I(11.2,14.6)
MINI@^Cooper C F|hatch|P('MINI Cooper C Fav')
MINI@^Cooper C|hatch|H('MINI Cooper C Fav')
MINI@^Cooper S|hatch|I(11.5,14.1)
MINI@^John Cooper Works Cab|deportivo|I(10.1,12.8)
MINI@^John Cooper Works 2|deportivo|I(10.8,13.9)
MINI@^John Cooper Works Cou|suv|I(9.5,11.6)
MINI@^Countryman S|suv|I2(9.5,11.6,'el John Cooper Works Countryman, que es más potente')
MINI@^Countryman C|suv|S('MINI Cooper C Fav','con el mismo motor, pero más liviano')
MERCEDES-BENZ@^A 200|hatch|S('Mercedes-Benz A 200 Prog','de 2018')
MERCEDES-BENZ@^A 35|deportivo|S('Mercedes-AMG CLA 35','con el mismo motor')
MERCEDES-BENZ@^A 45|deportivo|I(8.3,10.7)
MERCEDES-BENZ@^C 200|sedan|I(11.4,14.1)
MERCEDES-BENZ@^C 300|sedan|I(10.8,13.4)
MERCEDES-BENZ@^E 300|sedan|I(9.9,12.7)
MERCEDES-BENZ@^GLA 35|suv_chico|I(8.8,10.8)
MERCEDES-BENZ@^GLC (Coupé )?200|suv|H('Mercedes-Benz GLC 200')
MERCEDES-BENZ@^GLC (Coupé )?300|suv|I(9.5,11.8)
MERCEDES-BENZ@^GLC 43|suv|I(6.8,8.7)
MERCEDES-BENZ@^GLE 53 4MATIC. Coup|suv|P('Mercedes-AMG GLE 53')
MERCEDES-BENZ@^GLE 53|suv|H('Mercedes-AMG GLE 53')
MERCEDES-BENZ@^GLE 450|suv|I2(7.5,9.0,'el GLS 450, con el mismo motor')
MERCEDES-BENZ@^CLE (200|300)|deportivo|I2(10.8,13.4,'el C 300, con el mismo motor')
MERCEDES-BENZ@^GLA 220|suv_chico|I2(10.4,13.0,'el GLB 220, con el mismo motor')
MERCEDES-BENZ@^GLB (180|200)|suv|S('Mercedes-Benz GLB 200','de la generación anterior')
MERCEDES-BENZ@^GLS 450|suv|I(7.5,9.0)
MERCEDES-BENZ@^CLA 250|sedan|W(790,'WLTP','Mercedes-Benz CLA con')
MERCEDES-BENZ@^GLB 250|suv|W(631,'WLTP','Mercedes-Benz GLB con')
MERCEDES-BENZ@^GLC 400|suv|W(713,'WLTP','Mercedes-Benz GLC con')
MERCEDES-BENZ@^EQA|suv_chico|H('Mercedes-Benz EQA')
MERCEDES-BENZ@^EQE SUV|suv|W(565,'WLTP','Mercedes-Benz EQE SUV')
MERCEDES-BENZ@^EQE|sedan|W(567,'WLTP','Mercedes-Benz EQE')
MERCEDES-BENZ@^EQS|sedan|W(783,'WLTP','Mercedes-Benz EQS')
MERCEDES-BENZ@^G 580|suv|W(434,'WLTP','Mercedes-Benz G 580')
PORSCHE@^Taycan 4S|deportivo|H('Porsche Taycan')
PORSCHE@^Taycan|deportivo|H('Porsche Taycan')
PORSCHE@^Macan .*V6|suv|I(7.0,8.4)
PORSCHE@^Macan (T )?2.0|suv|I(7.3,8.5)
PORSCHE@^Macan|suv|H('Porsche Macan')
PORSCHE@^Cayenne Turbo (Coupé )?Electric|suv|W(669,'WLTP','Porsche Cayenne Electric')
PORSCHE@^Cayenne (S )?(Coupé )?Electric|suv|W(691,'WLTP','Porsche Cayenne Electric')
PORSCHE@^Cayenne (Coupé )?(Black Edition )?3.0|suv|I(6.9,8.5)
PORSCHE@^Cayenne S (Coupé )?4.0|suv|I(5.9,8.2)
MASERATI@Folgore|suv|W(487,'WLTP','Maserati Grecale Folgore')
LAND ROVER@Evoque.*P200|suv|D(8.0,'Range Rover Evoque MY2026')
LAND ROVER@Evoque.*P250|suv|D(8.9,'Range Rover Evoque MY2026')
VOLVO@^EX30|suv_chico|H('Volvo EX30')
VOLVO@^XC40 B4|suv|D(6.6,'Volvo XC40 B4')
VOLVO@^XC40 Recharge P6|suv|W(438,'WLTP','Volvo XC40 Recharge')
VOLVO@^XC40 Recharge P8|suv|S('Volvo C40 Recharge','que comparte todo lo mecánico')
VOLVO@^C40 Recharge Twin|suv|H('Volvo C40 Recharge')
VOLVO@^C40|suv|W(415,'WLTP','Volvo C40 Recharge')
VOLVO@^EX90|suv|W(570,'WLTP','Volvo EX90')
ARCFOX@^T1 Extra|hatch|P('Arcfox T1')
ARCFOX@S5 Air|sedan|W(560,'NEDC','Arcfox αS5')
AVANTIER@|citycar|W(180,'CLTC','Avantier EX')
AVATR@^11 Long|suv|W(575,'NEDC','Avatr 11')
AVATR@^11|suv|W(625,'NEDC','Avatr 11')
BAIC@^EU5|sedan|W(381,'NEDC','BAIC EU5')
BAIC@^X55e 1.5 Lux|suv|P('BAIC X55e')|h
BAIC@^X55e|suv|H('BAIC X55e')|h
BAIC@^BJ30e.*AWD|suv|P('BAIC BJ30e')|h
BAIC@^BJ30e|suv|H('BAIC BJ30e')|h
BESTUNE@^B70S|sedan|D(6.7,'Bestune B70S')
BESTUNE@^T90|suv|D(7.2,'Bestune T90')
BYD@^Seal EV520|sedan|P('BYD Seal EV')
BYD@^Han EV700|sedan|W(705,'NEDC','BYD Han')
BYD@^Han EV600|sedan|H('BYD Han')
CHERY@^M7 1.5T M|suv|D(7.3,'Chery M7')
CHERY@^M7|suv|D(7.4,'Chery M7')
CHEVROLET@^Groove RS|suv_chico|P('Chevrolet Groove 1.5 RS')
CHEVROLET@^Groove|suv_chico|H('Chevrolet Groove 1.5 RS')
CHEVROLET@^Sonic RS|suv_chico|P('Chevrolet Sonic')
CHEVROLET@^Tracker RS|suv_chico|I(11.0,13.7)
CHEVROLET@^Equinox 1.5|suv|I(9.0,10.7)
CHEVROLET@^Equinox EV|suv|P('Chevrolet Equinox EV')
CHEVROLET@^Blazer EV|suv|P('Chevrolet Blazer')
CHEVROLET@^Montana RS|pickup|S('Chevrolet Montana','con el mismo motor')
CHEVROLET@^Silverado LT|pickup|I(6.0,7.2)
CITROËN@^Basalt 1.6|suv_chico|X(7.2,6.6,'Usamos el del C3 Aircross 1.6 manual, con el mismo motor.')
DEEPAL@^S5 BEV|suv|W(458,'NEDC','Deepal S5')
DEEPAL@^S7 BEV|suv|P('Deepal S7')
DONGFENG (GRUPO FIDOCAR)@^Huge|suv|D(5.8,'Dongfeng Huge',1)|h
FIAT@Pulse Abarth|suv_chico|H('Pulse y Fastback Abarth')
FIAT@Fastback Abarth|suv|H('Pulse y Fastback Abarth')
FIAT@^Strada Ultra|pickup|I(11.9,13.1)
FIAT@^Toro Ultra|pickup|I(9.4,10.8)
FORTHING@^T5 Evo|suv|D(5.3,'Forthing T5 Evo',1)|h
FORTHING@^S7|sedan|W(540,'CLTC','Forthing S7')
GAC@^Emzoom.*R-S|suv|P('GAC Emzoom')
GAC@^Emzoom|suv|H('GAC Emzoom')
GAC@^GS4 Max|suv|S('GAC Emkoo HEV','con el mismo sistema híbrido')|h
GAC@^Hyptec|suv|P('GAC Hyptec')
GWM@^Haval H6 HEV|suv|D(5.2,'GWM Haval H6 HEV',1)|h
HONDA@^Civic Type R|deportivo|X(10.4,7.1,'Medido por Autoblog en abril de 2025.')
HONDA@^ZR-V e:HEV|suv|D(4.6,'Honda ZR-V e:HEV',1)|h
HONDA@^CR-V e:HEV|suv|IH(14.1,11.8)|h
HONDA@^Pilot|suv|P('Honda Pilot')
HONDA@^Ridgeline|pickup|U(18,24,'honda/ridgeline')
HONGQI@^EHS5|suv|W(426,'WLTP','Hongqi EHS5')
HYUNDAI@^HB20S? 1.6.*M/T|hatch|S('Hyundai HB20 1.6','con el mismo motor')
HYUNDAI@^HB20S? 1.6.*A/T|hatch|X(7.4,5.6,'El del 1.6 manual, con algo más por la caja automática.')
HYUNDAI@^Kona|suv|H('Hyundai Kona Hybrid Lim')|h
HYUNDAI@^Tucson.*2WD|suv|S('Hyundai Santa Fe','con el mismo sistema híbrido, pero más pesada')|h
HYUNDAI@^Tucson.*AWD|suv|U(36,37,'hyundai/tucson',1)|h
HYUNDAI@^Santa Fe.*2WD|suv|P('Hyundai Santa Fe')|h
HYUNDAI@^Santa Fe|suv|U(35,34,'hyundai/santa-fe',1)|h
HYUNDAI@^Elexio|suv|H('Hyundai Elexio')
HYUNDAI@^Ioniq 9|suv|W(600,'WLTP','Hyundai Ioniq 9')
HYUNDAI@^Staria HEV|van|D(7.6,'Hyundai Staria HEV',1)|h
iCAUR@^V23 4WD|suv|W(430,'NEDC','iCAUR V23')
JEEP@^Avenger Limited|suv_chico|S('Peugeot 2008 GT 1.0','que comparte motor y caja')|h
JEEP@^Compass Lim|suv|I(10.1,12.1)
JEEP@^Compass Black|suv|I(8.5,10.8)
JEEP@^Commander (Lim|Over)|suv|I(10.0,11.5)
JEEP@^Commander Black|suv|I(8.0,10.3)
JEEP@^Grand Cherokee|suv|U(18,25,'jeep/grand-cherokee')
JEEP@^Wrangler|suv|I(7.2,7.5)
JETOUR@^X50 Premium|suv_chico|P('Jetour X50')
JETOUR@^X50|suv_chico|S('Jetour X50','que tiene turbo y caja automática')
JETOUR@^X70|suv|D(7.5,'Jetour X70')
KGM@^Tivoli|suv_chico|S('KGM Torres','con el mismo motor, pero más grande')
KGM@^Torres Hyb|suv|D(6.0,'KGM Torres Hybrid',1)|h
KGM@^Torres EVX|suv|W(462,'WLTP','KGM Torres EVX')
KGM@^Actyon Hybrid Lim|suv|P('KGM Actyon')|h
KGM@^Actyon|suv|H('KGM Actyon')|h
KGM@^Musso EV.*2WD|pickup|W(420,'WLTP','KGM Musso EV')
KGM@^Musso EV|pickup|W(379,'WLTP','KGM Musso EV')
KIA@^K3 Sedán GT|sedan|('a',6.8,5.9,NV.NJ['k3']['consumo_link'],NV.NJ['k3']['consumo_fecha'],'')
KIA@^K3 Cross GT|hatch|('a',6.7,5.9,NV.NJ['k3cross']['consumo_link'],NV.NJ['k3cross']['consumo_fecha'],'')
KIA@^Sportage HEV.*2WD|suv|U(40,42,'kia/sportage',1)|h
KIA@^Sportage HEV|suv|U(35,36,'kia/sportage',1)|h
KIA@^Sorento|suv|P('Kia Sorento')|h
KIA@^EV5 Land|suv|P('Kia EV5')
KIA@^EV5|suv|H('Kia EV5')
KIA@^Carnival HEV|van|P('Kia Carnival')|h
KIA@^Carnival|van|U(18,26,'kia/carnival')
LEAPMOTOR@^C16 .67|suv|W(520,'CLTC','Leapmotor C16')
LYNK & CO@^02 Halo|suv|P('Lynk & Co 02')
MAXUS@^eTerron|pickup|W(430,'WLTP','Maxus eTerron 9')
MAZDA@^MX-5|deportivo|U(26,34,'mazda/mx-5-miata')
MAZDA@^CX-30 2.5.*High A/T|suv|P('Mazda CX-30','Medido en la versión de 2021.')
MAZDA@^CX-30 2.5|suv|H('Mazda CX-30')
MAZDA@^CX-30 2.0|suv|S('Mazda CX-30','que lleva un motor más grande y tracción en las cuatro ruedas')
MAZDA@^CX-5.*AWD|suv|D(7.5,'Mazda CX-5 MHEV')
MAZDA@^CX-5|suv|D(7.0,'Mazda CX-5 MHEV')
MG@^Cyberster|deportivo|P('MG Cyberster')
MG@^MG4 Deluxe Ext|hatch|X(15.4,18.0,'Usamos el del MG4 de dos motores, con algo menos por tener uno solo.')
MITSUBISHI@^Eclipse|suv|I(10.3,11.3)
MITSUBISHI@^Outlander|suv|P('Mitsubishi Outlander')
NEVO@^Q05 Elite|suv_chico|P('Nevo Q05')
NISSAN@^Versa 1.6 Exc|sedan|P('Nissan Versa 1.6 Exc')
NISSAN@^Sentra 2.0 SR|sedan|P('Nissan Sentra 2.0 SR')
NISSAN@^Sentra|sedan|H('Nissan Sentra 2.0 SR')
NISSAN@^Magnite 1.0 Turbo Exclusive CVT|suv_chico|P('Nissan Magnite')
NISSAN@^Magnite|suv_chico|H('Nissan Magnite')
NISSAN@^Qashqai|suv|P('Nissan Qashqai')
NISSAN@^X-Trail.*Adv|suv|P('Nissan X-Trail')|h
NISSAN@^X-Trail|suv|H('Nissan X-Trail')|h
NISSAN@^Frontier.*2.5 M/T|pickup|D(8.6,'Nissan Frontier MY2025')
NISSAN@^Frontier.*2.5 A/T|pickup|D(9.1,'Nissan Frontier MY2025')
OMODA-JAECOO@^Omoda 4 EV Lux|suv_chico|W(550,'NEDC','Omoda 4 EV')
OMODA-JAECOO@^Omoda 5 SHS|suv|X(4.8,6.0,'Usamos el del Chery Tiggo 4 CSH, que comparte el sistema híbrido.')|h
OMODA-JAECOO@^Omoda E5 Lux.*51|suv|X(14.1,17.7,'Usamos el mismo cálculo que en el Omoda E5 Comfort.')
OMODA-JAECOO@^Jaecoo 5 EV Lux|suv|W(461,'NEDC','Jaecoo 5 EV Comfort')
PEUGEOT@^308 Hybrid|hatch|H('Peugeot 308 Hybrid')|h
PEUGEOT@^2008 Hybrid|suv|S('Peugeot 308 Hybrid','con el mismo sistema híbrido')|h
PEUGEOT@^3008 Hybrid.*GT|suv|P('Peugeot 3008 Hybrid')|h
PEUGEOT@^3008 Hybrid|suv|H('Peugeot 3008 Hybrid')|h
PEUGEOT@^5008 Hybrid|suv|P('Peugeot 5008 Hybrid')|h
PEUGEOT@^E-3008|suv|W(497,'WLTP','Peugeot E-3008')
RAM@^Rampage R/T|pickup|I(7.7,9.9)
RAM@^Rampage Rebel|pickup|I(8.2,9.8)
RAM@^1500 (Black|Big).*3.6|pickup|U(19,24,'ram/1500')
RAM@^1500 Laramie|pickup|U(15,21,'ram/1500')
RAM@^1500 RHO|pickup|U(14,16,'ram/1500')
RENAULT@^Arkana|suv|S('Renault Arkana','con el mismo motor')|h
RENAULT@^Koleos|suv|P('Renault Koleos E')|h
RENAULT@^Oroch Cargo Pro|pickup|S('Renault Duster Zen','con el mismo motor')
RENAULT@^Oroch Intens Outsider 1.3 TCe CVT|pickup|X(7.8,7.2,'Usamos el de la Duster 1.3 en la tabla de INMETRO, ajustado.')
RIDDARA@^RD6 Eco RWD|pickup|W(373,'NEDC','Riddara RD6 Eco')
RIDDARA@^RD6 Eco 4WD|pickup|W(424,'NEDC','Riddara RD6 Eco')
RIDDARA@^RD6 Lux|pickup|P('Riddara RD6')
RIDDARA@^Horizon Pro|pickup|W(424,'NEDC','Riddara Horizon')
RIDDARA@^Horizon|pickup|W(455,'NEDC','Riddara Horizon')
SEAT@^León FR|hatch|P('Seat León FR')
SEAT@^León|hatch|H('Seat León FR')
SEAT@^Arona|suv_chico|D(5.9,'Seat Arona 1.0')
SMART@^#1 Pure|suv_chico|P('smart #1')
SMART@^#1 Bra|suv_chico|X(16.8,20.1,'Medido por Autoblog en agosto de 2025.')
SMART@^#1|suv_chico|H('smart #1')
SMART@^#3 Pro. |suv|P('smart #3')
SMART@^#3|suv|H('smart #3')
SMART@^#5 Pro|suv|W(590,'WLTP','smart #5')
SMART@^#5|suv|W(540,'WLTP','smart #5')
SOUEAST@^S07|suv|D(7.5,'Soueast S07')
SUBARU@^WRX.*CVT|deportivo|U(18,25,'subaru/wrx')
SUBARU@^WRX|deportivo|U(19,26,'subaru/wrx')
SUBARU@^Crosstrek 2.0i-S e-B|suv|P('Subaru Crosstrek')|h
SUBARU@^Crosstrek 2.0i-L e-B|suv|H('Subaru Crosstrek')|h
SUBARU@^Crosstrek|suv|S('Subaru Crosstrek','que suma un motor eléctrico chico')
SUBARU@^Forester.*SHEV|suv|P('Subaru Forester 2.5')|h
SUBARU@^Forester|suv|U(26,33,'subaru/forester')
MG@^ZS Stand|suv_chico|C(11.3,17.0,'mg/zs/15l-std-aut/179591')
SUZUKI@^Swift Sport.*M/T|deportivo|C(13.3,20.0,'suzuki/swift-sport/14l/179941')
SUZUKI@^Swift Sport.*A/T|deportivo|C(12.9,20.9,'suzuki/swift-sport/14l-aut/179963')
RENAULT@^Oroch Intens Outsider 1.3 TCe M/T 4WD|pickup|('a',7.8,5.8,BL+'2023/01/contacto-renault-oroch-intens-outsider.html','2023-01-05','')
VOLKSWAGEN@^Polo Track 1.6|hatch|('a',7.2,5.7,BL+'2024/10/contacto-volkswagen-polo-track-16-msi.html','2024-10-17','')
RENAULT@^Kardian Iconic .c/cuero|suv_chico|KARD
SUZUKI@^Jimny 3.*A/T|suv_chico|P('Suzuki Jimny','Medido en la versión de 2019.')
SUZUKI@^Jimny|suv_chico|H('Suzuki Jimny')
SUZUKI@^Vitara Across|suv|('x',6.0,4.9,'Usamos el del Suzuki Fronx 1.5, con el mismo motor y caja.')|h
SUZUKI@^e Vitara GLX|suv|X(13.8,17.4,'Usamos el mismo cálculo que en la otra e Vitara.')
TESLA@^Model 3 Stand|sedan|X(11.5,13.2,'Usamos el de la Model 3 Premium Long Range con llantas de 18 pulgadas.')
TESLA@^Model 3 Perf|sedan|P('Tesla Model 3 Perf')
TESLA@^Model Y.*Long|suv|P('Tesla Model Y')
TESLA@^Model Y|suv|H('Tesla Model Y')
TOYOTA@^Corolla (XEI|SEG|GR-Sport) 2.0|sedan|I(11.6,14.6)
TOYOTA@^GR Yaris|deportivo|H('Toyota GR Yaris')
TOYOTA@^Corolla Cross SEG 2.0|suv|I(11.5,13.1)
TOYOTA@^bZ4X Limited AWD|suv|H('Toyota bZ4X')
TOYOTA@^RAV4 Hybrid.*2WD|suv|U(47,40,'toyota/rav4',1)|h
TOYOTA@^RAV4 Hybrid|suv|U(43,37,'toyota/rav4',1)|h
VOLKSWAGEN@^Virtus Exc|sedan|I(11.7,14.0)
VOLKSWAGEN@^Vento H|sedan|D(5.4,'Volkswagen Vento MY2025')
VOLKSWAGEN@^Vento GLI|sedan|I(10.3,13.4)
VOLKSWAGEN@^Nivus Out|suv_chico|H('Volkswagen Nivus Highline 200 TSI 1.0')
VOLKSWAGEN@^Nivus GTS|suv_chico|I(11.6,14.2)
VOLKSWAGEN@^T-Cross Ext|suv_chico|S('Volkswagen Nivus Highline 200 TSI 1.0','con el mismo motor')
VOLKSWAGEN@^Tiguan R|suv|P('Volkswagen Tiguan')
VOLKSWAGEN@^Tiguan|suv|H('Volkswagen Tiguan')
VOLKSWAGEN@^Saveiro Cabina Doble Ext|pickup|P('Volkswagen Saveiro','Medido en la Cabina Doble de 2024.')
XPENG@^G6 P|suv|P('Xpeng G6')
XPENG@^G6|suv|H('Xpeng G6')
XPENG@^G9|suv|P('Xpeng G9')
ZEEKR@^X Fla|suv_chico|P('Zeekr X','Medido en la versión de 2024.')
ZEEKR@^X|suv_chico|H('Zeekr X')
ZEEKR@^7X Core|suv|W(480,'WLTP','Zeekr 7X')
ZEEKR@^7X|suv|W(543,'WLTP','Zeekr 7X')
ZEEKR@^001|sedan|H('Zeekr 001')'''
# No van: gasoil, enchufables, utilitarios y micros
NO=re.compile(r"TDI|CDI|HDI|HDi|CRDi|CRDI|Multijet|DI-D|D-4D|TDCi|(?<!G)TDi|TD AT|TD MT|BiT|SiT|DDTTi|e-XDi|dCi|CTI |TDCI|Duramax|Turbodiesel|VGT|^Ranger X|^Ranger L|\b20d|\d d |PHEV|DM-i|DM-p|REEV|DMO|\bDM\b|EM-i|iDD|xDrive\d\de|X3 30e|330e|530e|350e|e-hybrid|E-Hybrid|\bT8\b|P400e|S E Perf|^(01|Adamas) AWD|Furg|Van\b|Pony Cargo|L Cargo|\bBox\b|Truck|Minibus|Mini Bus|Chasis|Deliver|View|Toano|Sprinter|Daily|Berlingo|Partner|Expert|Jumpy|^Boxer|Kangoo|Master|Fiorino|N400|Sunray|Microlino|^Ami|Light Truck|^Serie|^GHT|^SCH|^KQ|^Q22|^Q2 |^T1 Cab|e-MCV|e-LCV|eBuddy|^V70|^E5 Plus|^RF8|^Tiggo 7 CSH|^X7 Hybrid|^MPV|DX 4x")
NUEVOS2=[];FALTAN=[];DIESEL=[];norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
def nombre(m,n):
    n=re.sub(r' ?\( ?[\d,]+ kWh ?\)','',n)
    n=re.sub(r' DKG Steptronic| Steptronic( Sport| Drivelogic)?| M Steptronic Drivelogic| 9G-TRONIC( PLUS)?| AMG SPEEDSHIFT \w+ \dG| EQ Boost| S tronic| tiptronic| con tecnología EQ| SelectShift','',n)
    b=ML.get(m) or ('Dongfeng' if m.startswith('DONG') else 'Mercedes-Benz' if m[:4]=='MERC' else m.title().replace(' & Co',' & Co'))
    if m=='OMODA-JAECOO': return n
    return n if n.startswith(b) else b+' '+n
def armar(existe):
    reg={}
    for l in T.split('\n'):
        a,sg,c,*h=re.match(r'(.*?)\|(citycar|hatch|sedan|suv_chico|suv|pickup|deportivo|van)\|(.*?)(\|h)?$',l).groups(); m,rx=a.split('@'); reg.setdefault(m,[]).append((re.compile(rx),sg,c,bool(h[0])))
    usados=set()
    for m,o in LISTA.items():
        for n,p in o['x']:
            if existe(m,n,p): continue
            if NO.search(n): DIESEL.append((m,n)); continue
            r=next(((i,x) for i,x in enumerate(reg.get(m,[])) if x[0].search(n)),None)
            if not r or p>300000: FALTAN.append((m,n,p)); continue
            i,(rx,sg,c,h)=r; usados.add((m,i)); k=re.search(r'\( ?([\d,]+) kWh ?\)',n); kwh=float(k[1].replace(',','.')) if k else None
            if m=='HYUNDAI' and n.startswith('HB20S'): sg='sedan'
            if m=='AUDI' and n.startswith('A3 Sed'): sg='sedan'
            c=eval(c); id_=norm(m)[:5]+norm(n)[:34]
            NUEVOS2.append((m,n,p,sg,c,h,kwh,id_,o['g']))
    for m,L in reg.items():
        for i,x in enumerate(L):
            if (m,i) not in usados: print('regla sin uso:',m,x[0].pattern)

# ---- de la regla al auto ----
FE={'WLTP':1.04,'NEDC':1.13,'CLTC':1.33}
co=lambda x:str(x).replace('.',',')
def valores(c,kwh):
    """→ ciudad, ruta, link, fecha, tipo, nota de la fuente, aviso, medido"""
    k=c[0]
    if k=='i': return round(100/c[1]/1.18,1),round(100/c[2]/1.18,1),PB,'2026-02-27','estimado',f"INMETRO, de Brasil, da {co(c[1])} y {co(c[2])} km por litro{' para '+c[3] if len(c)>3 else ''}. Lo ajustamos por lo que mide de más frente a las pruebas uruguayas.",'Consumo estimado a partir de la medición de Brasil'+(' de un auto parecido.' if len(c)>3 else '.'),'est'
    if k=='ih': return round(100/c[1]/1.49,1),round(100/c[2]/1.38,1),PB,'2026-02-27','estimado',f"INMETRO, de Brasil, da {co(c[1])} y {co(c[2])} km por litro. En los híbridos mide bastante de más que las pruebas uruguayas y lo ajustamos.",'Consumo estimado a partir de la medición de Brasil.','est'
    if k=='u':
        a,b=(1.27,1.23) if c[4] else (1.05,1.13)
        return round(235.21/c[1]/a,1),round(235.21/c[2]/b,1),CW+c[3],'2026-12','estimado',f"La medición oficial de Estados Unidos (EPA) da {c[1]} y {c[2]} millas por galón. La ajustamos por lo que difiere de las pruebas uruguayas.",'Consumo estimado a partir de la medición de Estados Unidos.','est'
    if k=='d':
        p=nota(c[2]);a,b=(.90,1.0) if c[3] else (1.22,.94)
        return round(c[1]*a,1),round(c[1]*b,1),p['u'],p['f'],'estimado',f"La marca declara {co(c[1])} L cada 100 km de promedio. Lo repartimos entre ciudad y ruta como dan las pruebas uruguayas.",'Consumo estimado con el promedio que publica la marca.','est'
    if k=='w':
        p=nota(c[3]);m=kwh/c[1]*100*FE[c[2]]
        return round(m*.93,1),round(m*1.17,1),p['u'],p['f'],'estimado',f"Calculado con la autonomía publicada ({c[1]} km {c[2]}), ajustada a lo que miden las pruebas uruguayas.",'Consumo estimado con la autonomía que publica la marca.','est'
    if k=='c': return round(100/c[1],1),round(100/c[2],1),'https://www.autocosmos.cl/catalogo/2025/'+c[3],'2025','estimado',f"Es el homologado en Chile ({co(c[1])} y {co(c[2])} km por litro). En la calle suele gastar más.",'Consumo homologado en Chile. En la calle suele gastar más.','est'
    if k=='a':
        n=c[5]; otra=n.startswith('Medido en otra')
        return c[1],c[2],c[3],c[4],'estimado' if otra else 'mercado',n or 'Medido por Autoblog.','Consumo m'+n[1:] if n else '','otra' if otra else 'este'
    l,f=(c[4],c[5]) if len(c)>4 else ('','2026-12')
    return c[1],c[2],l,f,'estimado',c[3],'Consumo estimado a partir de un auto parecido.','est'
CMED={};DEC={}                       # DEC: autonomía declarada, con su fuente
def volcar():
    out=[];vistos=set()
    for m,n,p,sg,c,h,kwh,i,g in NUEVOS2:
        ci,ru,cl,cf,ct,cn,av,cm=valores(c,kwh); ci,ru=round(ci,1),round(ru,1)
        while i in vistos: i+='b'
        vistos.add(i)
        mb=re.findall(r'(\d+ años(?: o [\d.]+ (?:km|kilómetros))?) (?:para la|en motor eléctrico y) bater',g or '')
        a=dict(id=i,nombre=nombre(m,n),precio=p,ciudad=ci,ruta=ru,garantia='',cubierta=dict(citycar=75,hatch=100,sedan=100,suv_chico=100).get(sg,135),hibrido=h,aviso=av)
        if c[0]=='w': q=nota(c[3]); DEC[i]=(c[1],c[2],q['u'],q['f'])
        if kwh: a.update(kwh=kwh,garantiaBat=mb[0].replace('kilómetros','km') if mb else ''); CMED[i]=cm
        if 'Everest' in n: cn=cn.replace('(EPA) da','(EPA) da, para la Ranger con el mismo motor,'); a['aviso']='Consumo estimado a partir de la Ford Ranger con el mismo motor.'
        out.append(dict(k='ev' if kwh else 'na',seg=sg,auto=a,pl=AB,pf='2026-12',pt='mercado',pn='',cl=cl,cf=cf,ct=ct,cn=cn))
    return out

# ---- pruebas cortas («Contacto») de Autoblog: link|fecha|auto probado|ciudad|ruta|misma versión|otra versión ----
MED="""2025/12/contacto-ford-territory-titanium-hybrid|2025-12-05|Ford Territory Hybrid|5.6|5.7|fordterritorytitaniumhybrid15t2dht|
2025/08/contacto-ford-maverick-lariat-25-hybrid|2025-08-01|Ford Maverick Hybrid|5.8|6.0|fordmavericklariat25hybridawdecvt|
2025/11/contacto-honda-cr-v-ehev-20-e-cvt-awd|2025-11-21|Honda CR-V e:HEV|4.2|5.3|hondacrvehev20ecvtawd|
2026/10/contacto-honda-zr-v-ehev-touring-20-e|2026-10-21|Honda ZR-V e:HEV|4.1|5.4|hondazrvehevtouring20ecvt2wd|
2026/04/contacto-kia-sportage-hev-x-line-plus|2026-04-22|Kia Sportage HEV 2WD|4.3|4.7|kiasportagehevxlineplus16tgdiat2wd|
2026/05/contacto-peugeot-308-hybrid-12-145-gt-e|2026-05-29|Peugeot 308 Hybrid GT|5.4|5.2|peuge308hybrid12145gtedcs6|
2026/06/contacto-byd-new-e2-x-gs-4512-kwh|2026-06-18|BYD New E2 X GS|12.8|16.4|e2|
2026/07/contacto-mini-aceman-se-favoured-542-kwh|2026-07-10|MINI Aceman SE Favoured|14.3|15.1|miniacemansefavoured542kwh|miniacemanseclassic542kwh
2025/11/contacto-mini-john-cooper-works-aceman|2025-11-05|MINI John Cooper Works Aceman E|14.3|15.8|minijohncooperworksacemane542kwh|
2025/08/contacto-mini-countryman-se-all4|2025-08-08|MINI Countryman SE ALL4|15.7|19.6|minicountrymanseall4favoured646kwh|
2025/05/contacto-mini-countryman-c-classic-plus|2025-05-22|MINI Countryman C Classic Plus|7.1|5.6|minicountrymancclassicplus15tdkgsteptr|minicountrymancclassic15tdkgsteptronic minicountrymancfavoured15tdkgsteptroni
2026/08/contacto-peugeot-e-3008-gt-awd-dual|2026-08-19|Peugeot E-3008 GT AWD|15.9|19.2|peugee3008gtawddualmotor73kwh|
2026/08/contacto-volkswagen-nivus-gts-250-tsi|2026-08-05|Volkswagen Nivus GTS|7.7|5.3|volksnivusgts250tsi14at|
2025/04/contacto-volkswagen-nivus-comfortline|2025-04-28|Volkswagen Nivus Comfortline 200 TSI|7.2|5.5|nivus|nivus_mt nivus_high volksnivusoutfit200tsi10at
2025/04/contacto-audi-a3-sportback-s-line-35|2025-04-04|Audi A3 Sportback S line|6.9|5.1|audia3sportbacksline35tfsi14tiptronic|audia3sportback35tfsi14tiptronic audia3sportbackadvanced35tfsi14tiptron audia3sportbackadvancedplus35tfsi14tip audia3sportbackslineplus35tfsi14tiptro audia3sedn35tfsi14tiptronic audia3sednadvanced35tfsi14tiptronic audia3sednsline35tfsi14tiptronic
2025/06/contacto-bmw-x3-m50-xdrive-30-t-m-sport|2025-06-11|BMW X3 M50|10.6|8.1|bmwx3m50xdrive30tmsportprosteptronic|
2025/06/contacto-renault-arkana-esprit-alpine-e|2025-06-12|Renault Arkana esprit Alpine|6.5|5.0|renauarkanaespritalpineetechhybrid13tce|
2025/03/contacto-ram-rampage-rebel-20-gme-t4|2025-03-25|RAM Rampage Rebel|9.7|7.5|ramrampagerebel20gmet4at94x4|ramrampagert20gmet4at94x4
2023/12/contacto-volkswagen-virtus-exclusive|2023-12-15|Volkswagen Virtus Exclusive|6.9|6.2|volksvirtusexclusive250tsi14automatic|
2023/10/contacto-volkswagen-virtus-highline-170|2023-10-19|Volkswagen Virtus Highline 170 TSI|7.4|5.3|virtus_high|virtus virtus_comf
2023/10/contacto-volkswagen-polo-highline-170|2023-10-13|Volkswagen Polo Highline 170 TSI|7.3|5.3|polo_high|
2024/10/contacto-volkswagen-t-cross-trendline|2024-10-09|Volkswagen T-Cross 170 TSI|6.9|5.9|tcross_mt|
2023/10/contacto-peugeot-208-style-10-bvm5|2023-10-16|Peugeot 208 Style|6.8|5.1|p208sty|p208act
2024/10/contacto-peugeot-208-gt-10-turbo-200-cvt|2024-10-10|Peugeot 208 GT|6.9|5.8|p208gt|p208
2024/05/contacto-citroen-c3-10-mt-feel|2024-05-31|Citroën C3 Feel|6.1|5.1|c3feel|c3live
2024/01/contacto-fiat-strada-volcano-cabina|2024-01-22|Fiat Strada Volcano 1.3|7.3|6.2|stradavol|
2024/07/contacto-fiat-strada-ultra-cabina-doble|2024-07-10|Fiat Strada Ultra|7.1|5.9|fiatstradaultracabinadobleturbo20010cv|
2023/07/contacto-fiat-toro-volcano-13-270-turbo|2023-07-31|Fiat Toro Volcano|7.8|6.5|torovol|toro fiattoroultra13t270at6fwd
2023/03/contacto-fiat-pulse-drive-13-mt|2023-03-27|Fiat Pulse Drive 1.3|7.3|5.3|pulsemt|
2023/08/contacto-fiat-mobi-trekking-10|2023-08-09|Fiat Mobi Trekking|6.0|4.7|mobitrek|mobi
2024/07/contacto-hyundai-tucson-hybrid-limited|2024-07-01|Hyundai Tucson Hybrid 2WD|5.0|6.3|hyundtucsonhybridlimited16tgdi2wdat|hyundtucsonhybridsafe16tgdi2wdat hyundtucsonhybridlimited16tgdiawdat
2024/10/contacto-mazda-cx-30-20-skyactiv-g-2wd|2024-10-01|Mazda CX-30 2.0 High|7.3|5.5||mazdacx3020skyactivg2wdcoreat mazdacx3020skyactivg2wdcarboneditioncor mazdacx3020skyactivg2wdhighplusat mazdacx3020skyactivg2wdcarboneditionhig
2023/09/contacto-chevrolet-onix-ls-10|2023-09-04|Chevrolet Onix LS 1.0|6.3|4.3||onixlt
2024/03/contacto-mg4-deluxe-2wd-64-kwh|2024-03-19|MG4 Deluxe de 64 kWh|13.5|16.8||mgmg4deluxeextendedrange2wd77kwh
2025/06/contacto-riddara-horizon-ultra-4wd-86|2025-06-25|Riddara Horizon Ultra|20.0|24.1|riddahorizonultra4wd86kwh|
2022/09/contacto-doble-renault-oroch-zen-16-sce|2022-09-05|Renault Oroch Zen 1.6|7.0|6.0|oroch_zen|oroch_cargo oroch_outsider renauorochcargopro16scemt2wd
2023/01/contacto-renault-oroch-intens-outsider|2023-01-05|Renault Oroch 1.3 CVT|7.5|5.7|renauorochintensoutsider13tcecvt2wd|oroch
2021/12/contacto-renault-duster-intens-vision|2021-12-13|Renault Duster 1.3 CVT|7.1|5.3||duster_t
2021/10/contacto-jeep-compass-limited-13-t270|2021-10-19|Jeep Compass Limited|8.6|6.6|jeepcompasslimited13t270at6fwd|compass
2022/12/contacto-jeep-renegade-longitude-13|2022-12-16|Jeep Renegade Longitude|7.8|6.3||renegade
2023/08/contacto-volvo-c40-recharge-p6-rwd-69|2023-08-01|Volvo C40 Recharge P6|13.4|20.9|volvoc40rechargep6rwd69kwh|
2023/06/contacto-nissan-versa-16-advance-mt|2023-06-02|Nissan Versa Advance manual|7.0|5.1||versadrive versasense
2021/05/contacto-hyundai-hb20s-10-comfort-mt|2021-05-27|Hyundai HB20S 1.0 Comfort|7.3|5.2|hb20s|hb20sp"""
MED=[l.split('|') for l in MED.split('\n')]
