/* Wikimedia Commons fotók (assets/photos). Forrásadatok a Commons fájllapjairól, 2026-12-13. */
const Photos = (() => {
  const P = {
 "robot": {
  "cap": "Humanoid robot: az MI leglátványosabb, de nem leggyakoribb formája",
  "title": "UBTECH Alpha 1PRO Humanoid Robot - hack4no 2016.jpg",
  "author": "Kartverket",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:UBTECH_Alpha_1PRO_Humanoid_Robot_-_hack4no_2016.jpg"
 },
 "eniac": {
  "cap": "Az ENIAC, az egyik első elektronikus számítógép (részlet)",
  "title": "ENIAC Penn1.jpg",
  "author": "TexasDex (angol Wikipédia)",
  "lic": "CC BY-SA 3.0",
  "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:ENIAC_Penn1.jpg"
 },
 "neurons2": {
  "cap": "Idegsejtek mikroszkóp alatt: a neurális hálók távoli ihletője",
  "title": "Interstellar neurons.jpg",
  "author": "Luisa Demarchi, Ilaria Bertocchi and Alessandra Oberto",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Interstellar_neurons.jpg"
 },
 "library": {
  "cap": "Olvasóterem: az állítások ellenőrzéséhez forrás kell",
  "title": "Hamamatsu Municipal Sakuma Library reading room ac (1).jpg",
  "author": "Asturio Cantabrio",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Hamamatsu_Municipal_Sakuma_Library_reading_room_ac_(1).jpg"
 },
 "boardlines": {
  "cap": "Nyomtatott áramkör vezetősávjai",
  "title": "Labyrinthine circuit board lines - Flickr - quapan.jpg",
  "author": "quapan",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Labyrinthine_circuit_board_lines_-_Flickr_-_quapan.jpg"
 },
 "cardpunch": {
  "cap": "IBM lyukkártyalyukasztó: így adtak egykor utasítást a gépnek",
  "title": "IBM Card punch (51333058324).jpg",
  "author": "Steve Elliott from UK",
  "lic": "CC BY-SA 2.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:IBM_Card_punch_(51333058324).jpg"
 },
 "catalog": {
  "cap": "Cédulakatalógus: a keresés elve a RAG-nál is ugyanez",
  "title": "Wooden Card Catalog Furniture.jpg",
  "author": "MarkBuckawicki",
  "lic": "CC0",
  "licurl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Wooden_Card_Catalog_Furniture.jpg"
 },
 "board": {
  "cap": "Elektronikai alkatrészek egy áramköri lapon",
  "title": "Macro circuit board.JPG",
  "author": "Ingo Dierking",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Macro_circuit_board.JPG"
 },
 "gpu": {
  "cap": "Grafikus kártya; a modellek futtatásához ilyen elven működő gyorsítók kellenek",
  "title": "Sapphire-Radeon-HD-5570-Video-Card.jpg",
  "author": "Evan-Amos",
  "lic": "közkincs",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
 },
 "patch": {
  "cap": "Hálózati kapcsolók és rendezőpanelek",
  "title": "19-inch rackmount Ethernet switches and patch panels.jpg",
  "author": "Dsimic",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:19-inch_rackmount_Ethernet_switches_and_patch_panels.jpg"
 },
 "datacenter": {
  "cap": "Szerverszekrények egy adatközpontban",
  "title": "Datacenter Server Racks (22370909788).jpg",
  "author": "Carl Lender from Sunrise, USA",
  "lic": "CC BY 2.0",
  "licurl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg"
 },
 "control2": {
  "cap": "Megfigyelő képernyők a Wendelstein 7-X kísérleti berendezés vezérlőtermében",
  "title": "Diagnostic monitors in the control room of Wendelstein 7-X.jpg",
  "author": "Siarhei Besarab",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Diagnostic_monitors_in_the_control_room_of_Wendelstein_7-X.jpg"
 },
 "ship": {
  "cap": "Konténerhajó rakodás közben: a szoftvert is „szállítjuk”",
  "title": "MAERSK HANOI Container Ship (Port Koper SIKOP, 2023).jpg",
  "author": "Petar Milošević",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:MAERSK_HANOI_Container_Ship_(Port_Koper_SIKOP,_2023).jpg"
 },
 "cards": {
  "cap": "Lyukkártyacsomag: egy program régi, fizikai formája",
  "title": "Punched card program deck.agr.jpg",
  "author": "ArnoldReinhold",
  "lic": "CC BY-SA 3.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Punched_card_program_deck.agr.jpg"
 },
 "containers": {
  "cap": "Konténerterminál Reykjavíkban: a szoftverkonténer névadó hasonlata",
  "title": "Eimskip container terminal at Port of Reykjavík.jpg",
  "author": "Quintin Soloviev",
  "lic": "CC BY 4.0",
  "licurl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Eimskip_container_terminal_at_Port_of_Reykjav%C3%ADk.jpg"
 },
 "port": {
  "cap": "Konténerkikötő darukkal Tacomában",
  "title": "Aerial view of shipping containers, and big container cranes at Tacoma's container port -a.jpg",
  "author": "Brian Harris",
  "lic": "közkincs",
  "licurl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_shipping_containers,_and_big_container_cranes_at_Tacoma%27s_container_port_-a.jpg"
 },
 "control": {
  "cap": "Többmonitoros munkaállomások egy vezérlőteremben",
  "title": "Multi-monitor workstations in the Wendelstein 7-X control room.jpg",
  "author": "Siarhei Besarab",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Multi-monitor_workstations_in_the_Wendelstein_7-X_control_room.jpg"
 },
 "racks": {
  "cap": "Zárt szerverszekrények folyosója",
  "title": "Racks Amravati Data Center.jpg",
  "author": "PiDatacenters",
  "lic": "CC BY-SA 4.0",
  "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Racks_Amravati_Data_Center.jpg"
 }
};
  const HERO = {
 "l01": "robot",
 "l02": "eniac",
 "l03": "library",
 "l11": "boardlines",
 "l12": "cardpunch",
 "l13": "catalog",
 "l14": "board",
 "l15": "gpu",
 "l21": "patch",
 "l22": "datacenter",
 "l23": "control2",
 "l31": "ship",
 "l32": "cards",
 "l33": "containers",
 "l34": "control",
 "l35": "racks"
};
  const INLINE = {
 "l02": [
  [
   6,
   "neurons2"
  ]
 ],
 "l33": [
  [
   4,
   "port"
  ]
 ]
};
  const lic = p => p.licurl ? `<a href="${p.licurl}" target="_blank" rel="noopener">${p.lic}</a>` : p.lic;
  const credit = p => `Fotó: ${p.author} · ${lic(p)} · <a href="${p.page}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
  const src = n => `assets/photos/${n}.jpg`;
  const figure = (n, cls = 'photo') => `<figure class="${cls}"><img src="${src(n)}" alt="${P[n].cap}" loading="lazy"><figcaption>${P[n].cap}<span>${credit(P[n])}</span></figcaption></figure>`;
  const list = () => `<article><header class="lhead"><p class="kicker">Források</p><h1>Képjegyzék</h1></header>
    <section class="glass block"><p>A fotók a Wikimedia Commonsból származnak. Átméreteztük és tömörítettük őket; a megjelenítés a képeket körbevághatja. Az ábrák, ikonok és illusztrációk saját készítésűek.</p></section>
    <ol class="credits">${Object.entries(P).map(([n, p]) => `<li class="glass"><img src="${src(n)}" alt="" loading="lazy"><div><b>${p.title}</b><span>${credit(p)}</span></div></li>`).join('')}</ol>
    <footer class="lfoot"><button data-go="">← Kezdőlap</button></footer></article>`;
  return { figure, list, src, hero: id => HERO[id], inline: id => INLINE[id] || [] };
})();
