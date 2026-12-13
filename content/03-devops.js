/* 3. fejezet – DevOps */
COURSE.chapters.push({ id:'c3', title:'3. fejezet: DevOps, a fejlesztéstől az üzemeltetésig', short:'DevOps', lessons:[
{ id:'l31', title:'Hogyan készül egy szoftver, és mi a DevOps?',
  goals:['leírni egy szoftver útját az ötlettől a használatig','elmondani, mit old meg a DevOps'],
  blocks:[
  p('A szoftver nem egyszer készül el. Megírják, kipróbálják, átadják a felhasználóknak, majd javítják és bővítik, újra és újra.'),
  flow([['Tervezés','Mire van szüksége a felhasználónak?'],['Kódolás','A fejlesztő megírja a programot.'],['Tesztelés','Azt csinálja-e, amit kell?'],['Kiadás','Az új változat eljut a felhasználókhoz.'],['Üzemeltetés','Fut, figyeljük, a visszajelzés új tervezést indít.']]),
  p('Hagyományosan a **fejlesztők** (*Development*) átadták a kész programot az **üzemeltetőknek** (*Operations*), mint egy csomagot a kerítés fölött. Ha baj volt, egymásra mutogattak. A **DevOps** kultúra, gyakorlat és eszközkészlet, amely a két felet közös felelősséggel, automatizálva dolgoztatja együtt.'),
  table(['Szempont','Hagyományos','DevOps'],[
    ['Kiadás','Ritka, nagy csomagokban','Gyakori, kis lépésekben'],
    ['Együttműködés','Elkülönült csoportok','Közös felelősség'],
    ['Telepítés','Kézi','Automatizált'],
    ['Visszajelzés','Késői','Folyamatos'],
    ['Hiba esetén','Lassú helyreállítás','Gyors visszaállás']]),
  q('Mi a DevOps lényege?',['A fejlesztés és az üzemeltetés együttműködése automatizálással','Egy konkrét program neve','A tesztelés elhagyása a gyorsaság kedvéért'],0,'A DevOps nem egyetlen eszköz, hanem munkamód, amelyet eszközök támogatnak.')
]},
{ id:'l32', title:'Verziókezelés és automatizált folyamat (CI/CD)',
  goals:['elmagyarázni, mire való a verziókezelés','megkülönböztetni a CI és a CD fogalmát','sorba rendezni a folyamat lépéseit'],
  blocks:[
  p('A **verziókezelő** (leggyakrabban a **Git**) minden módosítást eltárol: ki, mikor, mit és miért változtatott. Bármelyik korábbi állapot visszahozható. A **GitHub** és a **GitLab** a közös munka felülete.'),
  cards([
  ['CI – folyamatos integráció','Continuous Integration','Minden módosítás után a rendszer automatikusan összeállítja és teszteli a programot.','A hiba perceken belül kiderül.'],
  ['CD – folyamatos szállítás vagy telepítés','Continuous Delivery / Deployment','Szállításnál a kipróbált változat kiadásra kész, az élesítés emberi döntés. Telepítésnél az élesítés is automatikus.','A különbség: van-e gomb, amit ember nyom meg.']]),
  flow([['Kód','A módosítás bekerül a Gitbe.'],['Összeállítás','A forráskódból futtatható program készül.'],['Teszt','Automatikus ellenőrzések futnak.'],['Csomagolás','A program konténerképbe kerül.'],['Telepítés','Az új változat elindul a célkörnyezetben.'],['Megfigyelés','Figyeljük, és a tapasztalat visszajut a tervezéshez.']]),
  p('Az automatizálást végző eszközök például a **Jenkins**, a **GitHub Actions** és a **GitLab CI**.'),
  extra('Néhány Git-parancs','git clone <cím>   – tár lemásolása\ngit add .         – módosítások előkészítése\ngit commit -m "…" – mentés üzenettel\ngit push          – feltöltés\ngit pull          – frissítés'),
  q('Mi a helyes sorrend?',['Összeállítás → teszt → telepítés → megfigyelés','Megfigyelés → telepítés → teszt → összeállítás','Telepítés → összeállítás → megfigyelés → teszt'],0,'Előbb elkészül és ellenőrzik, aztán telepítik, és az éles működést figyelik.')
]},
{ id:'l33', title:'Konténerek, vezénylés, infrastruktúra',
  goals:['megérteni, mit ad a konténer','megkülönböztetni a konténert és a virtuális gépet','értelmezni a vezénylés és az infrastruktúra mint kód fogalmát'],
  blocks:[
  p('„Az én gépemen működik!” – ezt a gondot oldja meg a **konténer**: a programot a függőségeivel együtt csomagolja be. A legismertebb eszköz a **Docker**.'),
  flow([['Dockerfile','A recept: mi kell a csomagba.'],['Image (kép)','A receptből elkészített, változatlan csomag.'],['Konténer','A képből elindított, futó példány.']]),
  table(['Szempont','Virtuális gép','Konténer'],[
    ['Felépítés','Saját teljes operációs rendszer','A gazdagép rendszermagján osztozik'],
    ['Erőforrásigény','Nagyobb','Kisebb'],
    ['Indulás','Lassabb','Általában másodpercek'],
    ['Elszigetelés','Erősebb','Gyengébb, folyamatszintű']]),
  h('Vezénylés: Kubernetes'),
  p('Ha sok konténer fut, kell valaki, aki elosztja, pótolja és szaporítja őket. Ez a **Kubernetes** (K8s). A *vezérlősík* dönt, a *csomópontok* (gépek) futtatják a *podokat* (a konténerek legkisebb egységeit).'),
  h('Infrastruktúra mint kód (IaC)'),
  p('A szervereket és hálózatokat nem kattintgatva, hanem leíró fájlokból hozzuk létre. Így megismételhető, verziókezelt és ellenőrizhető. Eszközök: **Terraform**, **AWS CloudFormation**; beállításkezelésre **Ansible**.'),
  extra('Néhány Docker- és Kubernetes-parancs','docker build -t <név> .   – kép készítése\ndocker run <név>          – konténer indítása\ndocker ps                 – futó konténerek\nkubectl get pods          – podok listája\nkubectl logs <pod>        – pod naplója\nkubectl rollout undo …    – visszaállás előző változatra'),
  q('Mit csinál a Kubernetes?',['Konténereket oszt el, skáláz és pótol','Forráskódot ír','Verziókat tárol, mint a Git'],0,'A Kubernetes a konténerek vezénylője.')
]},
{ id:'l34', title:'Környezetek, kiadás, megfigyelés',
  goals:['felsorolni a tipikus környezeteket','összehasonlítani a kiadási stratégiákat','ismerni a fő mérőszámokat'],
  blocks:[
  flow([['Fejlesztői','Itt írják és próbálgatják a kódot.'],['Teszt (QA)','Funkciók és az együttműködés ellenőrzése.'],['Előéles (staging)','Az éles rendszer mása, végső ellenőrzés.'],['Éles (production)','A felhasználók ezt használják.']]),
  h('Kiadási stratégiák'),
  table(['Stratégia','Lényege','Mikor jó?'],[
    ['Kék–zöld','Két azonos környezet; a forgalmat átkapcsoljuk','Szinte leállás nélküli váltás, gyors visszaállás'],
    ['Kanári','Először a felhasználók kis része kapja','Kockázat csökkentése valós használattal'],
    ['Gördülő','A példányokat fokozatosan cseréljük','A szolgáltatás végig elérhető'],
    ['Újraindításos','A régit leállítjuk, az újat elindítjuk','Egyszerű, de leállással jár']]),
  h('Megfigyelés és naplózás'),
  p('A **metrika** szám (processzorterhelés, válaszidő, hibaarány), a **napló** eseménybejegyzés. A metrikákat gyakran a **Prometheus** gyűjti és a **Grafana** jeleníti meg; a naplókhoz elterjedt az **ELK** (Elasticsearch, Logstash, Kibana).'),
  h('Négy bevett mérőszám és a rendelkezésre állás'),
  ul(['**Telepítési gyakoriság:** milyen sűrűn adunk ki?','**Átfutási idő:** a módosítástól az éles használatig.','**Hibás változtatások aránya:** a kiadások hány százaléka okoz gondot?','**Helyreállítási idő (MTTR):** mennyi idő alatt áll vissza a szolgáltatás?','**Rendelkezésre állás:** az idő hány százalékában érhető el?']),
  q('Melyik stratégiánál kapja először a felhasználók kis része az új változatot?',['Kanári','Kék–zöld','Újraindításos'],0,'A név a bányákban jelzőmadárként használt kanárira utal.')
]},
{ id:'l35', title:'Biztonság és gyakorlati helyzetek (DevSecOps)',
  goals:['érteni, hogy a biztonság a folyamat minden lépésében feladat','végiggondolni egy hibaelhárítási helyzetet'],
  blocks:[
  p('A **DevSecOps** a biztonságot nem a végén, hanem minden lépésbe beépíti.'),
  cards([
  ['Statikus kódelemzés','SonarQube','A forráskód vizsgálata futtatás nélkül.','Helyesírás-ellenőrző a biztonsági hibákra.'],
  ['Sérülékenység-vizsgálat','Trivy','Ismert sebezhetőségek keresése a csomagokban és konténerképekben.','Lejárt, hibás alkatrész keresése.'],
  ['Titokkezelés','Vault, Secrets Manager','Jelszót és kulcsot soha nem írunk a kódba; védett tárban kezeljük.','Kulcsszekrény naplóval.'],
  ['Jogosultságkezelés','RBAC','Mindenki csak a szerepéhez szükséges jogot kapja.','A legkisebb jogosultság elve.'],
  ['GitOps','Argo CD, Flux','A kívánt állapot a Gitben van leírva, az eszköz ehhez igazítja a rendszert.','Egyetlen hiteles forrás.']]),
  h('Két helyzet'),
  acc([['Elakad a telepítés. Mit tesz?','Megnézi a folyamat naplóját, a teszteredményeket, a függőségeket és a beállításokat. Megkeresi a gyökérokot. Ha az éles szolgáltatás sérült, előbb visszaáll az utolsó stabil változatra.'],['Lassú az éles rendszer. Mit tesz?','Megvizsgálja a metrikákat és a naplókat, azonosítja a szűk keresztmetszetet (kód, adatbázis, infrastruktúra), és csak ezután skáláz, optimalizál vagy indít újra.']]),
  q('Hol a helye egy adatbázis-jelszónak?',['Védett titoktárban','A forráskódban','A közös levelezőlistán'],0,'A kódba írt jelszó a verziótörténetben is megmarad.'),
  q('Hibás kiadás után leállt a szolgáltatás. Mi a sürgős első lépés?',['Visszaállás az utolsó stabil változatra','Új funkció fejlesztése','A naplók törlése'],0,'Előbb a szolgáltatást állítjuk helyre, utána elemzünk.')
]}
]});
