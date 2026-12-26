/* Entrenos: ejercicios, sesiones y plan de 12 semanas. */
const EX={
// id: n nombre, m músculo, m2 los que ayudan (cuentan media serie), s series, r [mín,máx] repeticiones, d descanso (s), i salto de peso (kg), q técnica, alt alternativas, bw sin peso, t en segundos, k principal, b variantes que van con barra de 20 kg
banca:{b:[0],n:'Press de banca',m:'pecho',m2:['hombro','triceps'],s:3,r:[8,10],d:150,i:2.5,k:1,q:'Junta las escápulas y pega los pies al suelo. Baja la barra al centro del pecho en 2 segundos y empuja.',alt:['Press con mancuernas','Máquina de pecho']},
incl:{n:'Press inclinado con mancuernas',m:'pecho',m2:['hombro','triceps'],s:3,r:[8,12],d:120,i:2,q:'Banco a unos 30 grados. Los codos a medio camino entre pegados y abiertos en cruz.',alt:['Máquina inclinada','Flexiones con los pies en alto']},
cruce:{n:'Aperturas en polea',m:'pecho',s:2,r:[12,15],d:75,i:2.5,q:'Codos un poco doblados y quietos. Piensa en abrazar un árbol y aprieta un segundo al juntar.',alt:['Contractora de pecho','Aperturas con mancuernas']},
tripo:{b:[2],n:'Tríceps en polea',m:'triceps',s:3,r:[10,12],d:75,i:2.5,q:'Codos pegados al cuerpo y sin moverlos. Solo se mueve el antebrazo.',alt:['Fondos en banco','Press cerrado']},
tricab:{b:[1],n:'Tríceps por encima de la cabeza',m:'triceps',s:2,r:[10,12],d:75,i:2,q:'Con mancuerna o cuerda. Baja hasta notar estirado el tríceps y sube sin abrir los codos.',alt:['Press francés']},
militar:{b:[2],n:'Press de hombro con mancuernas',m:'hombro',m2:['triceps'],s:3,r:[8,10],d:120,i:2,q:'Sentado y con el abdomen apretado para no arquear la espalda. Sube sin chocar las mancuernas.',alt:['Máquina de hombro','Press militar con barra']},
lat:{n:'Elevaciones laterales',m:'hombro',s:3,r:[12,15],d:75,i:1,q:'Poco peso. Sube hasta la altura del hombro y baja en 3 segundos.',alt:['Elevaciones en polea']},
jalon:{n:'Jalón al pecho',m:'espalda',m2:['biceps','hombro'],s:3,r:[8,10],d:120,i:2.5,k:1,q:'Lleva los codos hacia los bolsillos. Pecho arriba y sin balancearte.',alt:['Dominadas asistidas','Dominadas']},
remo:{b:[1],n:'Remo en polea baja',m:'espalda',m2:['biceps','hombro'],s:3,r:[8,10],d:120,i:2.5,k:1,q:'Espalda recta. Tira hacia el ombligo y aprieta las escápulas un segundo.',alt:['Remo con barra','Remo en máquina']},
remo1:{n:'Remo con mancuerna a una mano',m:'espalda',m2:['biceps','hombro'],s:2,r:[10,12],d:120,i:2,q:'Apoya mano y rodilla en el banco. El codo sube pegado al cuerpo.',alt:['Remo en polea a una mano']},
curl:{n:'Curl de bíceps con mancuernas',m:'biceps',s:3,r:[10,12],d:75,i:1,q:'Codos quietos a los lados. Si te balanceas, baja el peso.',alt:['Curl con barra','Curl en polea']},
mart:{n:'Curl martillo',m:'biceps',s:2,r:[10,12],d:75,i:1,q:'Como el curl, con las palmas mirándose.',alt:['Curl martillo en polea']},
face:{n:'Face pull',m:'hombro',m2:['espalda'],s:3,r:[12,15],d:75,i:2.5,q:'Polea a la altura de la cara. Tira hacia la frente abriendo los codos.',alt:['Pájaros con mancuernas']},
senta:{b:[0],n:'Sentadilla',m:'cuadriceps',m2:['gemelo','femoral'],s:3,r:[8,10],d:150,i:5,k:1,q:'Pies a la anchura de los hombros. Baja como si te sentaras, con las rodillas en la línea de los pies.',alt:['Prensa','Sentadilla goblet']},
femo:{n:'Curl femoral en máquina',m:'femoral',s:2,r:[10,12],d:75,i:2.5,q:'Cadera pegada al banco. Sube fuerte y baja en 3 segundos.',alt:['Puente a una pierna']},
rumano:{b:[0],n:'Peso muerto rumano',m:'femoral',m2:['gemelo'],s:3,r:[8,10],d:150,i:5,k:1,q:'Cadera hacia atrás y espalda recta. Baja hasta media espinilla y sube apretando el glúteo.',alt:['Curl femoral en máquina','Rumano con mancuernas']},
bulg:{n:'Zancada búlgara',m:'cuadriceps',m2:['femoral'],s:2,r:[8,10],d:120,i:2,q:'Pie de atrás en el banco. Repeticiones por pierna. Empieza sin peso si te cuesta el equilibrio.',alt:['Zancadas andando','Subidas al cajón']},
gemelo:{n:'Gemelo de pie',m:'gemelo',s:3,r:[12,15],d:75,i:5,q:'Baja el talón del todo, para un segundo y sube a tope.',alt:['Gemelo en prensa']},
plancha:{n:'Plancha',m:'core',s:3,r:[30,45],d:45,t:1,bw:1,q:'Glúteo y abdomen apretados. Si se hunde la cadera, la serie ha terminado.',alt:['Rueda abdominal de rodillas']},
piernas:{n:'Elevación de piernas',m:'core',s:3,r:[10,12],d:45,bw:1,q:'Tumbado, con la zona lumbar pegada al suelo. Baja despacio.',alt:['Elevación de rodillas colgado']},
latplan:{n:'Plancha lateral',m:'core',s:2,r:[25,40],d:30,t:1,bw:1,q:'Segundos por cada lado. El cuerpo en línea recta.',alt:[]},
bicho:{n:'Dead bug',m:'core',s:3,r:[8,12],d:30,bw:1,q:'Boca arriba. Estira brazo y pierna contrarios sin despegar la espalda del suelo.',alt:['Crunch en polea']},
comba:{n:'Comba',m:'gemelo',s:5,r:[45,60],d:45,t:1,bw:1,q:'Saltos bajos y muñecas sueltas. Sin comba, skipping en el sitio.',alt:['Skipping en el sitio','Escalera de agilidad']},
push:{b:[0,2],n:'Press de hombro de pie con impulso',m:'hombro',m2:['triceps'],s:3,r:[6,8],d:120,i:2.5,k:1,q:'Flexiona un poco las rodillas y usa las piernas para lanzar la barra arriba. Rápido al subir, lento al bajar.',alt:['Lanzamiento de balón medicinal','Press militar de pie']},
domi:{n:'Dominadas asistidas',m:'espalda',m2:['biceps'],s:3,r:[6,8],d:120,bw:1,k:1,q:'Con goma o máquina. Baja del todo en cada repetición.',alt:['Dominadas','Jalón al pecho']},
flex:{n:'Flexiones',m:'pecho',m2:['hombro','triceps'],s:3,r:[10,20],d:60,bw:1,q:'Cuerpo en tabla y codos a 45 grados. Si no llegas a 10, apoya las manos en un banco.',alt:['Flexiones con las manos en banco']},
granjero:{n:'Paseo del granjero',m:'core',s:3,r:[30,45],d:75,t:1,i:2,q:'Mancuernas pesadas, espalda recta y pasos cortos. Cuenta los segundos.',alt:['Paseo con una sola mancuerna']},
pallof:{n:'Press Pallof en polea',m:'core',m2:['pecho','hombro','triceps'],s:3,r:[10,12],d:45,i:2.5,q:'De lado a la polea. Estira los brazos y no dejes que te gire.',alt:['Giros con balón medicinal']},
hsent:{n:'Sentadillas sin peso',m:'cuadriceps',m2:['femoral'],s:3,r:[15,25],d:45,bw:1,q:'Baja hasta que el muslo quede paralelo al suelo.',alt:[]},
hzanc:{n:'Zancadas',m:'cuadriceps',m2:['gemelo','femoral'],s:3,r:[10,14],d:45,bw:1,q:'Repeticiones por pierna. Paso largo y rodilla de atrás casi al suelo.',alt:[]},
hpuente:{n:'Puente de glúteo',m:'femoral',s:3,r:[15,20],d:45,bw:1,q:'Aprieta el glúteo arriba un segundo.',alt:['Puente a una pierna']},
hmont:{n:'Escaladores',m:'core',s:3,r:[30,40],d:45,t:1,bw:1,q:'En posición de flexión, rodillas al pecho rápido.',alt:[]},
// de viaje, con la mochila como única pesa
remomoch:{n:'Remo con la mochila',m:'espalda',s:3,r:[12,20],d:45,bw:1,q:'Mochila cargada y espalda recta, inclinado hacia delante. Llévala al ombligo y aprieta las escápulas.',alt:[]},
pica:{n:'Flexiones en pica',m:'hombro',s:3,r:[6,12],d:60,bw:1,q:'Cadera arriba, como una V al revés. Baja la cabeza hacia el suelo, entre las manos.',alt:[]},
silla:{n:'Fondos en una silla',m:'triceps',m2:['pecho','hombro'],s:3,r:[8,15],d:45,bw:1,q:'Silla contra la pared para que no se mueva. Espalda cerca del asiento y codos hacia atrás.',alt:[]},
superman:{n:'Superman',m:'espalda',s:2,r:[10,15],d:30,bw:1,q:'Boca abajo, levanta brazos y piernas a la vez y aguanta un segundo.',alt:[]},
split:{n:'Sentadilla partida',m:'cuadriceps',m2:['gemelo','femoral'],s:3,r:[10,15],d:45,bw:1,q:'Un pie delante y otro detrás, sin moverlos. Repeticiones por pierna. Con la mochila puesta si se queda corto.',alt:[]},
puente1:{n:'Puente a una pierna',m:'femoral',s:3,r:[10,15],d:45,bw:1,q:'Repeticiones por pierna. Sube apretando el glúteo y sin girar la cadera.',alt:[]},
pared:{n:'Sentadilla contra la pared',m:'cuadriceps',s:2,r:[30,60],d:45,t:1,bw:1,q:'Espalda en la pared y rodillas a 90 grados. Aguanta los segundos.',alt:[]},
gem1:{n:'Gemelo a una pierna',m:'gemelo',s:2,r:[12,20],d:30,bw:1,q:'En un escalón si hay. Repeticiones por pierna.',alt:[]},
// soltar el cuerpo
gato:{n:'Gato y camello',m:'core',s:1,r:[45,60],d:10,t:1,bw:1,q:'A cuatro patas, arquea y hunde la espalda despacio, con la respiración.',alt:[]},
mundo:{n:'Zancada con giro',m:'cuadriceps',s:1,r:[5,6],d:10,bw:1,q:'Zancada larga, mano al suelo y la otra al techo. Repeticiones por lado, sin prisa.',alt:[]},
cadera:{n:'Estirar la cadera',m:'cuadriceps',s:1,r:[30,45],d:10,t:1,bw:1,q:'Rodilla al suelo y cadera hacia delante. Segundos por lado.',alt:[]},
isquio:{n:'Estirar detrás de la pierna',m:'femoral',s:1,r:[30,45],d:10,t:1,bw:1,q:'Talón en una silla o un banco, pierna estirada y espalda recta. Tensión suave, sin dolor. Segundos por lado.',alt:[]},
abrepecho:{n:'Abrir el pecho en una puerta',m:'pecho',s:1,r:[30,45],d:10,t:1,bw:1,q:'Una mano en cada lado del marco, a la altura del hombro. Da un paso adelante y respira.',alt:[]},
nino:{n:'Postura del niño',m:'espalda',s:1,r:[45,60],d:10,t:1,bw:1,q:'Glúteo a los talones y brazos lejos. Respira hondo.',alt:[]}
};
const MUS={pecho:'Pecho',triceps:'Tríceps',hombro:'Hombro',espalda:'Espalda',biceps:'Bíceps',cuadriceps:'Cuádriceps',femoral:'Glúteo y femoral',gemelo:'Gemelo',core:'Abdomen'};
const SES={
P:{q:['banca','militar','tripo'],n:'Pecho y tríceps',c:'Pecho',a:'el pecho',o:'Con press de hombro',f:1,x:['banca','incl','militar','cruce','tripo'],e:['lat','tricab'],w:'Empuje. Pecho, hombro y tríceps, con la energía del primer día.'},
T:{q:['jalon','remo','curl'],n:'Espalda y bíceps',c:'Espalda',a:'la espalda',o:'Si te da tiempo, hombro por detrás',f:1,x:['jalon','remo','remo1','curl','mart'],e:['face'],w:'Tirón. La espalda da la forma en V y te hace la cintura más estrecha a la vista.'},
L:{q:['senta','rumano','plancha'],n:'Pierna y abdomen',c:'Pierna',a:'la pierna',o:'Si te da tiempo, más abdomen y flexiones',f:1,x:['senta','rumano','bulg','femo','gemelo','plancha'],e:['piernas','flex'],w:'Pierna. Es la sesión que más energía gasta y la que te hace correr mejor.'},
A:{q:['push','domi','granjero'],n:'Atlético',c:'Atlético',a:'el entreno atlético',o:'Si te da tiempo, brazos',f:1,x:['comba','push','domi','flex','granjero','pallof'],e:['curl','tripo'],w:'Agilidad y potencia. Moverte rápido, agarrar y no perder la postura.'},
R2:{n:'Series y abdomen',c:'Series',a:'las series',pl:1,o:'Primero corres, luego 10 minutos de abdomen',r:1,x:['latplan','bicho'],e:[],w:'Cambios de ritmo. Es lo que te hace más rápido.'},
R3:{n:'Tirada larga',c:'Tirada larga',a:'la tirada larga',o:'A ritmo de poder hablar',r:1,x:[],e:[],w:'La que te da fondo. Crece un poco cada semana.'},
R1:{n:'Rodaje suave',c:'Rodaje',a:'el rodaje',o:'A ritmo de poder hablar',r:1,x:[],e:[],w:'Rodaje corto para soltar.'},
H:{n:'Circuito en casa',c:'Circuito',a:'el circuito',o:'Sin material y en media hora',f:1,home:1,x:['hsent','flex','hzanc','hpuente','plancha','hmont'],e:[],w:'Para cuando no hay gimnasio cerca.'},
VT:{n:'Circuito de torso',c:'Viaje',a:'el circuito de torso',o:'En la habitación, con la mochila',f:1,home:1,tr:1,x:['flex','remomoch','pica','silla','superman','plancha'],e:[],w:'Corto y sin material. La fuerza se pierde despacio, y con esto casi ni se entera.'},
VL:{n:'Circuito de pierna',c:'Viaje',a:'el circuito de pierna',o:'En la habitación, con la mochila',f:1,home:1,tr:1,x:['split','puente1','pared','gem1','piernas','hmont'],e:[],w:'Corto y sin material. Si ese día has andado mucho, sáltatelo sin culpa.'},
REC:{n:'Paseo y movilidad',c:'Paseo',a:'el paseo',o:'Andar media hora y soltar el cuerpo',rec:1,home:1,x:['gato','mundo','cadera','isquio','abrepecho','nino'],e:[],w:'Moverte un poco te despeja. Entrenar fuerte hoy no te suma nada.'}
};
/* Qué sesiones entran según los días que entrena */
const TPL={3:['P','T','L'],4:['P','R2','T','L'],5:['P','R2','T','L','R3'],6:['P','R2','T','L','A','R3']};
/* Si no caben todas, se cae primero lo último de esta lista */
const KEEP=['P','T','L','R2','R3','A'];
/* f fase, e nombre, s series extra en los principales, rir repeticiones que deben sobrar, i [series, minutos fuertes, minutos suaves], l minutos de tirada, c carga relativa */
/* s series de más o de menos, rir repeticiones en la recámara, i series de carrera [veces, min fuerte, min suave], k tirada larga respecto a lo que ya corres, ac minutos acelerando al final */
const WK=[
{f:'Base',s:0,rir:3,i:[6,2,1.5],k:1,ac:0,c:5,t:'Sales de lo que ya corres. En pesas, técnica y encontrar tus kilos.'},
{f:'Base',s:0,rir:3,i:[5,3,2],k:1.07,ac:0,c:6,t:'Mismos ejercicios, una repetición más donde puedas.'},
{f:'Base',s:0,rir:2,i:[6,3,2],k:1.15,ac:5,c:7,t:'Última semana de base. Ya deberías mover más que en la primera.'},
{f:'Descarga',s:-1,rir:4,i:[8,1,1],k:.93,ac:0,c:4,t:'Menos series y menos peso, a propósito. Aquí es donde el cuerpo asimila.'},
{f:'Construir',s:1,rir:2,i:[4,4,2],k:1.28,ac:5,c:7,t:'Una serie más en los ejercicios principales y las de correr pasan a 4 minutos.'},
{f:'Construir',s:1,rir:2,i:[5,4,2],k:1.43,ac:10,c:8,t:'La tirada llega a los 10 km. Busca subir peso en banca, sentadilla o remo.'},
{f:'Construir',s:1,rir:1,i:[3,8,2],k:1.57,ac:10,c:9,t:'La semana más dura del bloque. Duerme.'},
{f:'Descarga',s:-1,rir:4,i:[8,1,1],k:1.14,ac:0,c:5,t:'Recupera. Los números suben la semana que viene.'},
{f:'Afinar',s:1,rir:2,i:[4,6,2],k:1.71,ac:10,c:8,t:'Empieza el último bloque. Series largas, a ritmo de 10 km.'},
{f:'Afinar',s:1,rir:1,i:[3,10,2.5],k:1.86,ac:15,c:9,t:'Tres bloques de 10 minutos rápidos. Si salen, los 10 km en menos de una hora están ahí.'},
{f:'Afinar',s:1,rir:1,i:[5,5,2],k:2,ac:15,c:10,t:'La semana más fuerte de las doce, con el doble de tirada que al empezar.'},
{f:'Prueba',s:0,rir:1,i:[0,0,0],k:1,ac:0,c:6,t:'Test de 10 km y récords. Compáralo con la semana 1.'}
];
if(typeof module!=='undefined')module.exports={EX,MUS,SES,TPL,KEEP,WK};
