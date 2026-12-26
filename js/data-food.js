/* Ingredientes: n nombre, lt lituano, s sección, k kcal/100, p proteína/100, u envase (g, ml o ud), un unidad, un1 nombre de la pieza,
   d días que aguanta crudo en nevera, q lo que sobra no llega a la semana siguiente, z se puede congelar, b básico de despensa, c hidrato (se ajusta según el entreno).
   k y p salen de USDA SR28 (crudo o seco), salvo los productos de marca, que llevan la media de su etiqueta */
const ING={
pollo:{n:'Pechuga de pollo',lt:'vištienos krūtinėlės filė',s:'carne',k:120,p:22.5,u:500,d:2,z:1},
picada:{n:'Carne picada magra',lt:'liesa malta jautiena',s:'carne',k:176,p:20,u:400,d:2,z:1},
salmon:{n:'Salmón fresco',lt:'lašišos filė',s:'carne',k:208,p:20.4,u:250,d:2,z:1},
bacon:{n:'Bacon',lt:'rūkyta šoninė',s:'carne',k:300,p:15,u:150},
jamon:{n:'Jamón cocido',lt:'virtas kumpis',s:'carne',k:100,p:16.9,u:150,q:1},
huevo:{n:'Huevos',lt:'kiaušiniai',s:'nevera',k:86,p:7.6,u:10,un:'ud',g:60},
rallado:{n:'Queso rallado',lt:'tarkuotas sūris',s:'nevera',k:356,p:24.9,u:200},
duro:{n:'Queso curado rallado',lt:'kietasis sūris, tarkuotas',s:'nevera',k:392,p:35.8,u:100},
crema:{n:'Queso crema light',lt:'tepamas kreminis sūris',s:'nevera',k:165,p:8,u:200},
leche:{n:'Leche semidesnatada',lt:'pienas 2,5 %',s:'nevera',k:50,p:3.3,u:1000,un:'ml'},
skyr:{n:'Skyr natural',lt:'skyr',s:'nevera',k:63,p:11,u:450},
varske:{n:'Requesón (varškė)',lt:'varškė',s:'nevera',k:130,p:17,u:200},
yogur:{n:'Yogur griego ligero',lt:'graikiškas jogurtas',s:'nevera',k:75,p:6,u:400},
gnocchi:{n:'Gnocchi',lt:'gnocchi',s:'nevera',k:150,p:4.2,u:500,c:1},
aguacate:{n:'Aguacate',lt:'avokadai',s:'fruta',k:160,p:2,u:140,un1:'aguacate',q:1},
cebolla:{n:'Cebolla',lt:'svogūnai',s:'fruta',k:40,p:1.1,u:100,un1:'cebolla',sec:1},
pimiento:{n:'Pimiento',lt:'paprika',s:'fruta',k:31,p:1,u:180,un1:'pimiento'},
zanahoria:{n:'Zanahoria',lt:'morkos',s:'fruta',k:41,p:.9,u:80,un1:'zanahoria'},
platano:{n:'Plátano',lt:'bananai',s:'fruta',k:89,p:1.1,u:120,un1:'plátano',sec:1},
champi:{n:'Champiñones',lt:'pievagrybiai',s:'fruta',k:22,p:3.1,u:250,q:1},
espinaca:{n:'Espinacas frescas',lt:'špinatai',s:'fruta',k:23,p:2.9,u:150,q:1},
brocoli:{n:'Brócoli',lt:'brokolis',s:'fruta',k:34,p:2.8,u:400,un1:'brócoli',q:1},
patata:{n:'Patatas',lt:'bulvės',s:'fruta',k:77,p:2,u:1000,c:1,sec:1},
pan:{n:'Pan de molde integral',lt:'viso grūdo sumuštinių duona',s:'pan',k:252,p:12.4,u:500},
tortita:{n:'Tortitas de trigo',lt:'tortilijos',s:'pan',k:190,p:5.1,u:6,un:'ud',g:62},
arroz:{n:'Arroz',lt:'ryžiai',s:'seco',k:365,p:7.1,u:1000,c:1},
pasta:{n:'Pasta',lt:'makaronai',s:'seco',k:371,p:13,u:500,c:1},
sarraceno:{n:'Trigo sarraceno',lt:'grikiai',s:'seco',k:346,p:11.7,u:800,c:1},
cuscus:{n:'Cuscús',lt:'kuskusas',s:'seco',k:376,p:12.8,u:500,c:1},
lenteja:{n:'Lentejas rojas',lt:'raudonieji lęšiai',s:'seco',k:352,p:24.6,u:400},
avena:{n:'Copos de avena',lt:'avižiniai dribsniai',s:'seco',k:389,p:16.9,u:500,c:1},
cereal:{n:'Cereales de miel',lt:'medaus dribsniai',s:'seco',k:380,p:7,u:500,c:1},
tomate:{n:'Tomate triturado, bote',lt:'kapoti pomidorai',s:'seco',k:32,p:1.6,u:400},
atun:{n:'Atún al natural, lata',lt:'tunas savo sultyse',s:'seco',k:86,p:19.4,u:110},
alubia:{n:'Alubias rojas, bote',lt:'raudonosios pupelės',s:'seco',k:100,p:7.5,u:240},
garbanzo:{n:'Garbanzos, bote',lt:'avinžirniai',s:'seco',k:139,p:7,u:240},
maiz:{n:'Maíz, lata',lt:'kukurūzai',s:'seco',k:67,p:2.3,u:140},
nuez:{n:'Nueces',lt:'graikiniai riešutai',s:'seco',k:654,p:15.2,u:200},
cacahuete:{n:'Crema de cacahuete',lt:'žemės riešutų sviestas',s:'seco',k:598,p:22.2,u:350},
verdura:{n:'Verduras para saltear, congeladas',lt:'šaldytų daržovių mišinys',s:'hielo',k:45,p:2.5,u:750},
frutos:{n:'Frutos rojos congelados',lt:'šaldytos uogos',s:'hielo',k:45,p:1,u:500},
aceite:{n:'Aceite de oliva',lt:'alyvuogių aliejus',s:'base',k:813,p:0,u:500,un:'ml',b:1},
soja:{n:'Salsa de soja',lt:'sojų padažas',s:'base',k:53,p:8.1,u:150,un:'ml',b:1},
miel:{n:'Miel',lt:'medus',s:'base',k:304,p:.3,u:250,b:1},
pimenton:{n:'Pimentón',lt:'malta paprika',s:'base',k:0,p:0,u:40,b:1},
curry:{n:'Curry',lt:'karis',s:'base',k:0,p:0,u:40,b:1},
comino:{n:'Comino',lt:'kuminas',s:'base',k:0,p:0,u:40,b:1},
oregano:{n:'Orégano',lt:'raudonėlis',s:'base',k:0,p:0,u:20,b:1},
ajo:{n:'Ajo',lt:'česnakas',s:'base',k:0,p:0,u:50,b:1},
prote:{n:'Proteína en polvo',lt:'išrūgų baltymai',s:'base',k:352,p:78.1,u:1000,b:1},
cremarroz:{n:'Crema de arroz',lt:'ryžių kremas',s:'base',k:365,p:7.1,u:1000,b:1,c:1}
};
const SEC={fruta:'Fruta y verdura',carne:'Carne y pescado',nevera:'Huevos y lácteos',pan:'Pan y tortitas',seco:'Arroz, pasta y botes',hielo:'Congelados',base:'Despensa'};
/* Recetas para una persona. t minutos, v qué se friega, w momentos (d desayuno, c comida, n cena, s media tarde), y tuya */
const REC={
revuelto:{n:'Revuelto con patata y aguacate',w:'d',t:15,v:'1 sartén',i:{huevo:3,patata:250,aguacate:70,aceite:5},p:['Patata en dados pequeños con el aceite, tapada, 10 minutos a fuego medio.','Echa los huevos batidos y remueve hasta que cuajen.','Aguacate en láminas encima y sal.']},
crema0:{n:'Crema de arroz con plátano y cacahuete',w:'d',t:6,v:'1 cazo',i:{cremarroz:80,platano:120,cacahuete:25},p:['Hierve dos vasos de agua con una pizca de sal y echa la crema de arroz poco a poco, sin parar de remover.','A los 3 minutos espesa. Aparta y mezcla la crema de cacahuete.','Plátano en rodajas por encima.']},
platcac:{n:'Plátano con crema de cacahuete',w:'s',t:1,v:'1 plato',i:{platano:180,cacahuete:30},p:['Plátano en rodajas y la crema de cacahuete por encima.']},
platnuez:{n:'Plátano con nueces',w:'s',t:1,v:'nada',i:{platano:180,nuez:30},p:['Un plátano y medio y un puñado de nueces. Va en la mochila.']},
huevop:{n:'Huevos cocidos y plátano',w:'s',t:12,v:'1 cazo',i:{huevo:2,platano:120},p:['Huevos al cazo con agua fría. Desde que hierve, 9 minutos.','Enfríalos bajo el grifo, pélalos y échales sal. Haz varios, aguantan tres días en la nevera.']},
crema:{n:'Crema de arroz con proteína y plátano',w:'d',y:1,t:6,v:'1 cazo',i:{cremarroz:70,prote:30,platano:120,leche:250},p:['Calienta la leche con un vaso de agua y echa la crema de arroz poco a poco, sin parar de remover.','A los 2 o 3 minutos espesa. Aparta del fuego.','Mezcla la proteína cuando ya no queme. Si la echas hirviendo se hacen grumos.','Plátano en rodajas por encima.']},
avenap:{n:'Gachas de avena con plátano',w:'d',t:6,v:'1 cazo',i:{avena:70,leche:250,platano:120,prote:25,frutos:60},p:['Avena y leche al cazo, a fuego medio, 4 minutos removiendo.','Fuera del fuego, mezcla la proteína.','Plátano y frutos rojos encima. Se descongelan solos con el calor.']},
cereales:{n:'Cereales de miel con skyr',w:'d',y:1,t:2,v:'1 bol',i:{cereal:55,leche:200,skyr:220,frutos:80},p:['Skyr y frutos rojos al fondo del bol.','Cereales encima y la leche al final, para que sigan crujientes.'],q:'Los cereales solos no llegan a 5 g de proteína. El skyr es lo que hace que este desayuno te sirva.'},
tostadas:{n:'Tostadas con huevo y aguacate',w:'d',t:8,v:'1 sartén',i:{pan:100,huevo:3,aguacate:70,aceite:4},p:['Tuesta el pan en la sartén y aparta.','En la misma sartén, los huevos a la plancha o revueltos.','Aguacate chafado sobre el pan, con sal y limón si tienes, y los huevos encima.']},
varskeb:{n:'Varškė con frutos rojos y nueces',w:'ds',t:2,v:'1 bol',i:{varske:200,frutos:100,miel:10,nuez:12},p:['Baja los frutos rojos del congelador a la nevera la noche antes, o un minuto de microondas si tienes.','Mézclalos con el varškė y la miel. Nueces por encima.'],q:'El varškė es el requesón lituano. Barato y con mucha proteína. En España usa requesón o queso fresco batido.'},
batido:{n:'Batido de proteína y plátano',w:'s',y:1,t:2,v:'1 vaso',i:{prote:30,leche:300,platano:120},p:['Leche, proteína y a agitar.','El plátano dentro si tienes batidora. Si no, aparte.']},
skyrf:{n:'Skyr con plátano, miel y nueces',w:'s',t:2,v:'1 bol',i:{skyr:225,platano:120,miel:10,nuez:12},p:['Plátano en rodajas, skyr, miel y nueces.']},
sandwich:{n:'Sándwich de jamón y queso',w:'s',y:1,t:5,v:'1 sartén',i:{pan:70,jamon:60,rallado:25},p:['Monta el sándwich y dóralo en la sartén sin aceite, 2 minutos por lado.']},
tostcac:{n:'Tostada de cacahuete y plátano',w:'s',t:3,v:'1 plato',i:{pan:70,cacahuete:20,platano:120},p:['Tuesta, unta y plátano en rodajas. Va muy bien una hora antes de correr.']},

burrito:{n:'Burritos de huevo y queso',w:'cn',y:1,t:12,v:'1 sartén',i:{tortita:2,huevo:3,rallado:30,pimiento:90,espinaca:50,jamon:50,aceite:5},p:['Pimiento en tiras a la sartén con el aceite, 4 minutos.','Echa las espinacas y el jamón. Un minuto y bajan.','Huevos batidos encima. Remueve hasta que cuajen, apaga y echa el queso.','Reparte en las tortitas, enrolla y dóralas un minuto en la misma sartén.']},
gnopollo:{n:'Gnocchi con pollo y champiñones',w:'cn',y:1,t:18,v:'1 sartén',i:{gnocchi:250,pollo:170,cebolla:70,champi:125,crema:45,aceite:6},p:['Pollo en tiras con el aceite a fuego fuerte. 4 minutos y aparta a un plato.','Cebolla y champiñones en la misma sartén hasta que se vaya el agua.','Gnocchi directos a la sartén, sin hervir. 5 minutos y quedan dorados por fuera.','Vuelve el pollo, el queso crema y medio vaso de agua. Dos minutos removiendo y tienes la salsa.'],q:'El queso crema que ya compras hace la misma salsa que la nata, con menos grasa y sin abrir otro bote. Si te sobra nata, úsala.'},
gnobacon:{n:'Gnocchi con cebolla, bacon y huevo',w:'cn',y:1,t:15,v:'1 sartén',i:{gnocchi:250,bacon:50,cebolla:100,huevo:2,rallado:25,espinaca:50},p:['Bacon a la sartén sin aceite. Suelta su propia grasa.','Cebolla en tiras en esa grasa, 5 minutos.','Gnocchi dentro hasta que se doren y espinacas al final.','Apaga, echa los huevos batidos con el queso y remueve rápido para que no cuajen del todo.']},
carbonara:{n:'Carbonara de verdad',w:'cn',y:1,t:15,v:'1 olla',i:{pasta:100,huevo:2,duro:30,bacon:50},p:['Dora el bacon en la olla y sácalo a un plato.','Hierve la pasta ahí mismo. Antes de escurrir, guarda medio vaso del agua.','Bate huevos, queso y mucha pimienta.','Pasta escurrida a la olla con el fuego apagado. Echa el huevo, el bacon y un poco del agua. Remueve un minuto.'],q:'Sin nata. El huevo con el agua de la pasta ya hace la crema.'},
cubana:{n:'Arroz a la cubana con pollo',w:'cn',y:1,t:25,v:'1 olla',i:{arroz:90,pollo:150,huevo:1,tomate:200,cebolla:50,ajo:3,aceite:6},p:['Pollo en dados con el aceite en una olla baja o sartén honda. 3 minutos.','Cebolla y ajo picados, 3 minutos más.','Arroz, tomate y dos vasos de agua por ración. Tapa y deja 15 minutos a fuego suave.','Haz un hueco, casca el huevo dentro y tapa 3 minutos.']},
poke:{n:'Poke de salmón y aguacate',w:'cn',y:1,t:20,v:'1 olla',i:{arroz:90,salmon:125,aguacate:70,crema:30,zanahoria:80,soja:12,yogur:40,pimenton:2},p:['Cuece el arroz y pásalo por agua fría.','En la misma olla, ya vacía, marca el salmón en dados 2 minutos.','Salsa: yogur, pimentón, un chorrito de soja y limón.','Arroz abajo y encima salmón, aguacate, zanahoria rallada y el queso crema en cucharaditas.'],q:'Si lo quieres crudo, AESAN pide congelarlo antes 5 días en casa. El ahumado envasado también vale.'},
bolo:{n:'Boloñesa en una olla',w:'cn',y:1,t:25,v:'1 olla',i:{pasta:100,picada:140,cebolla:60,zanahoria:80,tomate:200,duro:10,oregano:1,aceite:4},p:['Cebolla y zanahoria picadas pequeñas con el aceite, 5 minutos.','Carne a fuego fuerte hasta que se dore. No la remuevas todo el rato.','Tomate, orégano, la pasta cruda y agua hasta cubrir.','12 minutos removiendo de vez en cuando. La pasta se hace en la salsa y solo friegas la olla.']},
airfryer:{n:'Patatas con carne, queso crema y aguacate',w:'cn',y:1,t:25,v:'air fryer y 1 sartén',i:{patata:350,picada:130,crema:35,aguacate:60,huevo:1,pimenton:2,aceite:5},p:['Patatas en dados con el aceite y el pimentón. Air fryer a 200 grados, 18 minutos. Agita a la mitad.','Carne en la sartén con sal, pimienta y ajo.','En la misma sartén, el huevo.','Patatas al plato, carne encima, queso crema, aguacate y el huevo.']},
quesadilla:{n:'Quesadillas de jamón y queso',w:'cn',y:1,t:10,v:'1 sartén',i:{tortita:2,jamon:100,rallado:40,espinaca:60,yogur:60,huevo:1,aceite:4},p:['Tortita en la sartén, queso, jamón, un puñado de espinacas y dobla.','Dos minutos por lado hasta que se dore.','El huevo en la misma sartén mientras cortas las quesadillas.','El yogur con sal y pimentón hace de salsa.']},

fajitas:{n:'Fajitas de pollo',w:'cn',t:15,v:'1 sartén',i:{tortita:3,pollo:160,pimiento:120,cebolla:80,yogur:50,pimenton:2,comino:1,aceite:6},p:['Pollo en tiras con pimentón, comino y sal. Fuego fuerte, 5 minutos y aparta.','Pimiento y cebolla en tiras en la misma sartén, 6 minutos. Que queden con mordida.','Junta todo un minuto.','A la tortita con yogur y limón.']},
arroz3:{n:'Arroz salteado con huevo y jamón',w:'cn',t:18,v:'1 sartén',i:{arroz:95,huevo:3,jamon:75,verdura:175,soja:15,aceite:6},p:['Cuece el arroz en la sartén honda con el doble de agua, tapado, 12 minutos. Pásalo al plato.','Verduras congeladas a la sartén, fuego fuerte.','Haz un hueco y cuaja los huevos.','Arroz, jamón en tiras y soja. Saltea dos minutos.'],q:'Sale mejor con arroz del día anterior. Si te sobra de otra comida, guárdalo en la nevera en cuanto se enfríe y gástalo al día siguiente.'},
grikiai:{n:'Trigo sarraceno con pollo y verduras',w:'cn',t:20,v:'1 olla',i:{sarraceno:85,pollo:170,verdura:200,soja:15,aceite:8},p:['Pollo en dados con el aceite en la olla, 4 minutos.','Sarraceno crudo, dos partes de agua y tapa 12 minutos.','Las verduras congeladas encima los últimos 5 minutos, al vapor.','Soja, remueve y a comer.'],q:'En Lituania el sarraceno (grikiai) está en todos los súper y cuesta poco. Llena más que el arroz.'},
dhal:{n:'Lentejas rojas al curry',w:'cn',t:22,v:'1 olla',i:{lenteja:90,tomate:200,cebolla:80,zanahoria:80,yogur:80,huevo:2,curry:3,ajo:3,aceite:6},p:['Cebolla, zanahoria y ajo con el aceite, 4 minutos. Curry al final para que no se queme.','Lentejas, tomate y tres vasos de agua. 15 minutos. No hace falta remojo.','Los huevos con cáscara se cuecen dentro, lavados, 10 minutos.','Yogur por encima al servir.']},
shak:{n:'Huevos en salsa de tomate con pan',w:'cn',t:18,v:'1 sartén',i:{huevo:3,tomate:250,pimiento:120,cebolla:70,rallado:35,pan:105,comino:1,pimenton:2,aceite:6},p:['Cebolla y pimiento con el aceite, 6 minutos.','Tomate, comino y pimentón. Que espese 6 minutos.','Haz tres huecos y casca los huevos. Tapa 4 minutos.','Queso por encima y a mojar pan en la propia sartén.']},
chili:{n:'Chili con carne y arroz',w:'cn',t:28,v:'1 olla',i:{arroz:70,picada:130,alubia:120,tomate:200,cebolla:60,pimiento:60,maiz:70,comino:2,pimenton:2,aceite:4},p:['Cebolla y pimiento con el aceite, 5 minutos. Carne hasta dorar.','Comino, pimentón, tomate y dos vasos de agua por ración.','Arroz dentro, tapa y 15 minutos.','Alubias y maíz escurridos al final.'],q:'Aguanta de 3 a 4 días en la nevera. Haz de más y ya tienes otra comida.'},
curryp:{n:'Pollo al curry con arroz en una olla',w:'cn',t:25,v:'1 olla',i:{arroz:90,pollo:165,cebolla:70,zanahoria:80,yogur:80,curry:4,ajo:3,aceite:7},p:['Pollo en dados y cebolla con el aceite, 5 minutos.','Curry, ajo y arroz. Remueve un minuto.','Dos partes y media de agua, zanahoria en rodajas finas y tapa 15 minutos.','Apaga y mezcla el yogur.']},
salmonp:{n:'Salmón con patatas y brócoli',w:'cn',t:25,v:'air fryer',i:{salmon:125,patata:350,brocoli:200,yogur:60,aceite:7},p:['Patatas en gajos con aceite y sal. Air fryer a 200 grados, 12 minutos.','Añade el brócoli y el salmón encima. 10 minutos a 180.','Yogur con pimienta de salsa, y limón si tienes.']},
atunp:{n:'Pasta con atún y tomate',w:'cn',t:14,v:'1 olla',i:{pasta:105,atun:110,tomate:200,cebolla:60,maiz:70,oregano:1,aceite:6},p:['Cebolla con el aceite, 4 minutos.','Tomate, orégano, pasta cruda y agua hasta cubrir. 11 minutos.','Atún y maíz con el fuego apagado.']},
cuscusp:{n:'Cuscús con pollo y garbanzos',w:'cn',t:15,v:'1 sartén',i:{cuscus:75,pollo:140,garbanzo:120,pimiento:90,yogur:50,comino:1,aceite:7},p:['Pollo y pimiento en dados con el aceite y el comino, 7 minutos.','Garbanzos escurridos, un minuto.','Agua (la misma cantidad que cuscús), a hervir, apaga y echa el cuscús.','Tapa 5 minutos. Yogur encima.']},
tortilla:{n:'Tortilla de patata ligera',w:'cn',t:25,v:'air fryer y 1 sartén',i:{patata:250,huevo:4,cebolla:80,espinaca:60,pan:35,aceite:8},p:['Patata en láminas y cebolla con sal y la mitad del aceite. Air fryer a 180 grados, 15 minutos. Te ahorras medio vaso de aceite.','Mézclalo con los huevos batidos y deja reposar 2 minutos.','A la sartén con el resto del aceite. 3 minutos por lado.','Las espinacas al lado, en crudo, con una gota de aceite.']},
wrapatun:{n:'Wraps de atún sin cocinar',w:'cn',t:7,v:'1 bol',i:{tortita:3,atun:110,maiz:70,espinaca:40,yogur:60,crema:30},p:['Atún, maíz, yogur y queso crema en un bol.','Espinacas en la tortita, la mezcla encima y enrolla.'],q:'Para el día que llegas de correr y no quieres ni encender el fuego.'}
};
/* Cuatro semanas de menú, con pocas cosas distintas cada una y comidas que dejan hecha la cena del día siguiente: [desayuno, comida, cena, media tarde] de lunes a domingo */
const MENU=[
[['crema','bolo','gnopollo','varskeb'],['cereales','fajitas','bolo','batido'],['crema','burrito','cubana','varskeb'],['tostadas','airfryer','gnopollo','batido'],['cereales','quesadilla','atunp','skyrf'],['crema','poke','burrito','batido'],['tostadas','carbonara','arroz3','varskeb']],
[['avenap','chili','atunp','batido'],['cereales','fajitas','chili','skyrf'],['avenap','burrito','gnopollo','varskeb'],['tostadas','salmonp','curryp','batido'],['cereales','bolo','gnopollo','sandwich'],['avenap','shak','bolo','batido'],['tostadas','quesadilla','arroz3','varskeb']],
[['crema','bolo','grikiai','varskeb'],['cereales','burrito','bolo','batido'],['crema','curryp','gnobacon','varskeb'],['tostadas','airfryer','curryp','batido'],['cereales','tortilla','carbonara','skyrf'],['crema','fajitas','dhal','batido'],['tostadas','poke','gnobacon','varskeb']],
[['avenap','chili','cubana','batido'],['cereales','quesadilla','chili','skyrf'],['avenap','burrito','gnopollo','varskeb'],['tostadas','salmonp','grikiai','batido'],['cereales','airfryer','gnopollo','sandwich'],['avenap','carbonara','shak','batido'],['tostadas','fajitas','arroz3','varskeb']]
];
/* Lo que no puede o no quiere comer, por grupos. Las etiquetas mandan: esto solo mira los ingredientes de la receta */
const ALE={gluten:['Gluten',['gnocchi','pan','tortita','pasta','cuscus','avena','cereal','soja']],lacteos:['Lácteos',['rallado','duro','crema','leche','skyr','varske','yogur','prote']],huevo:['Huevo',['huevo','gnocchi']],pescado:['Pescado',['salmon','atun']],nuez:['Frutos secos',['nuez']],cacahuete:['Cacahuete',['cacahuete']],soja:['Soja',['soja']],cerdo:['Cerdo',['bacon','jamon']]};
/* Nombres cortos, para el widget */
const CORTO={revuelto:'Revuelto con patata',crema0:'Crema de arroz',platcac:'Plátano y cacahuete',platnuez:'Plátano con nueces',huevop:'Huevos y plátano',crema:'Crema de arroz',avenap:'Gachas de avena',cereales:'Cereales con skyr',tostadas:'Tostadas con huevo',varskeb:'Varškė, frutos rojos',batido:'Batido de proteína',skyrf:'Skyr con plátano',sandwich:'Sándwich de jamón',tostcac:'Tostada y plátano',burrito:'Burritos de huevo',gnopollo:'Gnocchi con pollo',gnobacon:'Gnocchi con bacon',carbonara:'Carbonara',cubana:'Arroz con pollo',poke:'Poke de salmón',bolo:'Boloñesa',airfryer:'Patatas con carne',quesadilla:'Quesadillas',fajitas:'Fajitas de pollo',arroz3:'Arroz salteado',grikiai:'Sarraceno con pollo',dhal:'Lentejas al curry',shak:'Huevos con tomate',chili:'Chili con carne',curryp:'Pollo al curry',salmonp:'Salmón con patatas',atunp:'Pasta con atún',cuscusp:'Cuscús con pollo',tortilla:'Tortilla de patata',wrapatun:'Wraps de atún'};
const SLOT={d:'Desayuno',c:'Comida',n:'Cena',s:'Merienda'};
const SORD=['d','c','s','n'],SIX={d:0,c:1,n:2,s:3};
if(typeof module!=='undefined')module.exports={ING,SEC,REC,MENU,SLOT,SORD,SIX,ALE,CORTO};
