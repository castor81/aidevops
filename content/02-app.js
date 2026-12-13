/* 2. fejezet – MI-alkalmazás felépítése */
COURSE.chapters.push({ id:'c2', title:'2. fejezet: Egy MI-alkalmazás felépítése', short:'MI-alkalmazás', lessons:[
{ id:'l21', title:'A rétegek térképe',
  goals:['felsorolni egy MI-alkalmazás fő rétegeit','végigkövetni egy kérés útját','érteni, miért nem jelent a „0 forint” teljes ingyenességet'],
  blocks:[
  p('Egy MI-alkalmazás nem egyetlen program, hanem egymásra épülő **rétegek** együttese. Gondoljon egy ügyfélszolgálatra: van pult, van ügyintéző, van irattár és van szakértő.'),
  flow([['Felhasználói felület','Itt írja be a kérést. Ez a „pult”. Eszközpéldák: Next.js, Streamlit.'],['Irányító (orchestrator)','Megtervezi és vezényli a lépéseket. Eszközpéldák: LangGraph, CrewAI.'],['Kell külső tudás?','Ha igen, a kérés a keresőrétegen megy keresztül; ha nem, egyenesen a modellhez.'],['RAG-folyamat','Kikeresi a releváns részleteket. Eszközpéldák: LlamaIndex, ChromaDB, Qdrant.'],['Nyelvi modell','Megfogalmazza a választ. Helyben futtatható például az Ollama segítségével.'],['Eszközök (MCP)','Szükség esetén külső rendszereket ér el: adatbázist, fájlokat, verziókezelőt.']]),
  p('A háttérben végig működik az **adatréteg** (SQLite, DuckDB, Supabase), a **megfigyelés** (például Phoenix) és a **telepítés** (Docker, felhőszolgáltatások).'),
  note('A „0 $-os MI-alkalmazás” jelszó a szoftverlicencekre vonatkozik. A gép, az áram, az üzemeltetés és a fejlesztő ideje nem ingyenes. Az ingyenes csomagoknak korlátaik vannak: a Vercel Hobby csomagja például csak személyes, nem kereskedelmi használatra szól.','warn'),
  q('Mikor megy a kérés a RAG-folyamaton keresztül?',['Ha a válaszhoz külső tudás, például dokumentum kell','Minden esetben','Ha a felület nem működik'],0,'Az irányító dönt: kell-e külső tudás.')
]},
{ id:'l22', title:'Modell, adatok, eszközök',
  goals:['mérlegelni a helyben futtatott modell előnyeit és árát','megkülönböztetni a vektoradatbázist és az alkalmazás adatbázisát','érteni az MCP és a kódoló ágens szerepét'],
  blocks:[
  h('Helyben vagy felhőben?'),
  table(['Szempont','Helyben futtatott modell','Felhőszolgáltatás'],[
    ['Adatok útja','A saját gépen maradhatnak','A szolgáltatóhoz kerülnek'],
    ['Költség','Gép és üzemeltetés','Használat szerinti díj'],
    ['Teljesítmény','A hardver korlátozza','Nagy modellek is elérhetők'],
    ['Karbantartás','A mi feladatunk','A szolgáltatóé']]),
  p('A forrásábra példái: Gemma, Llama, Mistral. A kis modellek erős laptopon is futhatnak; egy 70 milliárd paraméteres modellhez, mint a Llama 3.3 70B, tömörítve is több tíz gigabájt memória kell. A modellek gyorsan cserélődnek, a konkrét választást mindig a pillanatnyi kínálatból végezze.'),
  note('A helyi futtatás önmagában nem jelent biztonságot: ha a rendszer felhős eszközhöz vagy szolgáltatáshoz kapcsolódik, az adat mégis kijuthat.','key'),
  h('Két különböző tár'),
  ul(['**Vektoradatbázis:** a dokumentumrészletek beágyazásai, jelentés szerinti kereséshez.','**Alkalmazás adatbázisa:** felhasználók, beszélgetések, beállítások, az alkalmazás állapota.']),
  h('Eszközök és kódoló ágensek'),
  p('Az **MCP** egységes módon köti a modellt külső rendszerekhez. A **kódoló ágens** (például Claude Code vagy Aider) programkódot ír és módosít. A fejlesztést segíti, nem minden felhasználói kérés halad át rajta. A Claude Code az Ollamán keresztül helyi modellel is használható.'),
  q('Miért kell ellenőrizni a kódoló ágens munkáját?',['Mert a generált kód hibás vagy sérülékeny lehet','Mert nem tud kódot írni','Mert csak angolul működik'],0,'A generált kód is átnézést és tesztelést igényel.')
]},
{ id:'l23', title:'Üzemeltetés és döntési szempontok',
  goals:['érteni a megfigyelés és a telepítés szerepét','feltenni a helyes kérdéseket egy MI-alkalmazás tervezése előtt'],
  blocks:[
  p('Az elkészült alkalmazást **telepíteni** kell (hogy mások is elérjék), majd **figyelni** (hogy lássuk, jól működik-e).'),
  acc([['Megfigyelés','Naplózza, mi történt egy kérésnél: melyik részleteket találta meg, mennyi ideig tartott, hol hibázott. A forrásábra a saját szerveren futtatható Phoenix eszközt mutatja.'],['Docker','Az alkalmazást a szükséges összetevőivel egy „konténerbe” csomagolja, hogy máshol is ugyanúgy fusson.'],['Felhős telepítés','Például Vercel, Cloudflare Workers, Hugging Face Spaces. Gyors, de az adat és a feltételek a szolgáltatóhoz kötnek.']]),
  h('Öt kérdés a tervezés előtt'),
  ul(['Milyen problémát oldunk meg, és kell-e hozzá egyáltalán MI?','Milyen adattal dolgozik, és hová kerülhet az az adat?','Mi történik, ha rossz választ ad, és ki veszi észre?','Ki üzemelteti és tartja karban?','Mennyibe kerül egy év alatt, nem csak az indulás?']),
  q('Egy minősítetlen, de belső használatú dokumentumokkal dolgozó alkalmazást terveznek. Mi az első teendő?',['Tisztázni, hol tárolható és dolgozható fel az adat','Kiválasztani a legnagyobb modellt','Azonnal nyilvános felhőbe telepíteni'],0,'Az adatkezelés szabályai határozzák meg, milyen felépítés jöhet szóba.')
]}
]});
