/* AI-alapok – olvasmányos bevezető */
COURSE.chapters.push({ id:'c0', title:'Bevezetés: a mesterséges intelligencia alapjai', short:'AI-alapok', lessons:[
{ id:'l01', title:'Mi az a mesterséges intelligencia?',
  goals:['saját szavaival elmondani, mit jelent a mesterséges intelligencia','példát hozni a mindennapokból','megkülönböztetni a hagyományos programot a tanuló rendszertől'],
  blocks:[
  p('Reggel a telefon felismeri az arcát. A levelező kiszűri a kéretlen leveleket. A navigáció megjósolja, mikor ér be a munkahelyére. Mindhárom mögött **mesterséges intelligencia** (MI, angolul *artificial intelligence*, AI) dolgozik, csak ritkán gondolunk rá.'),
  p('Mesterséges intelligenciának azokat a számítógépes rendszereket nevezzük, amelyek olyan feladatokat végeznek el, amelyekhez korábban emberi észlelés vagy mérlegelés kellett: képet, beszédet, szöveget értelmeznek, mintákat találnak, javaslatot adnak.'),
  h('Szabálykövetés vagy tanulás?'),
  p('A hagyományos programban az ember írja le a szabályokat: *ha ez történik, tedd azt*. A tanuló rendszernek ehelyett sok példát mutatunk, és maga keresi meg bennük az összefüggéseket.'),
  table(['','Hagyományos program','Tanuló MI-rendszer'],[
    ['Honnan tudja a dolgát?','Ember által megírt szabályokból','Példákból (adatokból)'],
    ['Példa','Fizetési jegyzék számítása','Kéretlen levél felismerése'],
    ['Válasza','Mindig ugyanaz','Valószínűségi, tévedhet'],
    ['Ellenőrzés','A szabály visszakereshető','A döntés nehezebben magyarázható']]),
  note('Az MI nem „gondolkodik” és nem „tud” úgy, mint egy ember. Mintákat tanul, és a minták alapján ad valószínű választ.','key'),
  q('Melyik feladathoz illik inkább a tanuló rendszer?',['Kézzel írt számok felismerése','Két szám összeadása','Névsor ábécébe rendezése'],0,'A kézírás ezerféle lehet, ezt nem lehet egyenként szabályokba írni. A másik két feladatra pontos szabály adható.')
]},
{ id:'l02', title:'Rövid történet és fogalmi térkép',
  goals:['elhelyezni a fontosabb mérföldköveket','megkülönböztetni az MI, a gépi tanulás, a mélytanulás és a generatív MI fogalmát'],
  blocks:[
  p('Az MI nem új gondolat. Ami új: ma már elég adat és számítási kapacitás áll rendelkezésre ahhoz, hogy az ötletek a gyakorlatban is működjenek.'),
  flow([['1950','Alan Turing felteszi a kérdést: viselkedhet-e egy gép úgy, hogy ne lehessen megkülönböztetni az embertől?'],['1956','A dartmouthi nyári kutatóműhely: itt terjed el a „mesterséges intelligencia” elnevezés.'],['1990-es évek','Előtérbe kerül a gépi tanulás: szabályírás helyett adatokból tanítás.'],['2012','A mélytanulás látványos áttörést ér el a képfelismerésben.'],['2017','Megjelenik a transformer architektúra, a mai nyelvi modellek alapja.'],['2022','A ChatGPT megjelenésével a generatív MI széles körben ismertté válik.']]),
  h('Egymásba ágyazott körök'),
  p('A négy fogalom olyan, mint a matrjoska baba: mindegyik az előző része.'),
  flow([['Mesterséges intelligencia','A legtágabb kör: minden „okosnak” tűnő gépi megoldás, a szabályalapú rendszerek is.'],['Gépi tanulás','Az MI azon része, amely adatokból tanul.'],['Mélytanulás','Sokrétegű neurális hálózatokra épülő gépi tanulás.'],['Generatív MI','Új tartalmat (szöveget, képet, hangot, programkódot) állít elő.']]),
  q('Melyik állítás igaz?',['Minden generatív MI egyben gépi tanulás is','Minden MI-rendszer generatív','A gépi tanulás tágabb fogalom, mint az MI'],0,'A generatív MI a legbelső kör, ezért egyben mélytanulás, gépi tanulás és MI is. Fordítva ez nem igaz.')
]},
{ id:'l03', title:'Felelős és biztonságos használat',
  goals:['felsorolni az MI-használat fő kockázatait','eldönteni, milyen adat nem vihető be nyilvános MI-szolgáltatásba','ellenőrizni az MI válaszát'],
  blocks:[
  p('Az MI gyors és meggyőző segítőtárs. Éppen ezért veszélyes, ha gondolkodás nélkül elfogadjuk, amit mond.'),
  acc([['Kitalált válasz (hallucináció)','A modell magabiztosan állíthat valótlant, akár nem létező forrást is megadhat. A fontos tényeket eredeti forrásból ellenőrizze.'],['Adatszivárgás','A nyilvános szolgáltatásba beírt szöveg elhagyja a szervezetet. Minősített adat soha nem vihető be; személyes és szolgálati adat csak engedélyezett rendszerben, a szabályok szerint.'],['Torzítás','A tanítóadat hibái és egyoldalúságai megjelenhetnek a válaszokban.'],['Túlzott bizalom','Az MI javaslat, nem döntés. A felelősség a felhasználónál marad.']]),
  note('Ökölszabály: amit nem tűzne ki a nyilvános hirdetőtáblára, azt ne írja be nyilvános MI-szolgáltatásba. A konkrét esetben a szervezeti biztonsági előírás az irányadó.','warn'),
  h('Három kérdés minden válasz előtt'),
  ul(['**Honnan tudja?** Van-e ellenőrizhető forrás?','**Mi történik, ha téved?** Minél nagyobb a tét, annál alaposabb az ellenőrzés.','**Megadhattam-e ezt az adatot?** Ha bizonytalan, ne adja meg.']),
  q('Egy nyilvános csevegőrobot nem létező utasításra hivatkozik. Mi a helyes lépés?',['Az utasítást az eredeti, hivatalos forrásban ellenőrzöm','Elfogadom, mert magabiztosan fogalmaz','Megkérem, hogy ismételje meg, és ha ugyanazt mondja, elfogadom'],0,'A magabiztos vagy megismételt válasz nem bizonyíték. Csak az eredeti forrás az.'),
  q('Mit írhat be nyilvános MI-szolgáltatásba?',['Egy nyilvánosan is elérhető szöveg rövidítésének kérését','Beosztottak személyes adatait tartalmazó táblázatot','Minősített jelentés részletét'],0,'Nyilvános, nem érzékeny tartalommal dolgozhat. A másik két eset tilos vagy külön engedélyhez és rendszerhez kötött.')
]}
]});
