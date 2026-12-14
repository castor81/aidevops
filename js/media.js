/* Ábrák és videók beillesztése a leckékbe: [a hányadik eredeti blokk után, blokk] */
(() => {
  const fig = (id, caption) => ({ t: 'fig', id, caption });
  const video = (id, title, channel, about) => ({ t: 'video', id, title, channel, about });
  const M = {
    l01: [[1, fig('everyday', 'MI a mindennapokban')], [5, fig('rules', 'Szabálykövetés és tanulás összevetése')]],
    l02: [[5, fig('circles', 'Egymásba ágyazott fogalmak')], [6, fig('neuron', 'Leegyszerűsített neurális hálózat')], [6, video('aircAruvnKk', 'But what is a neural network? | Deep learning chapter 1', '3Blue1Brown', 'Mi az a neurális hálózat? Látványos, animált magyarázat.')]],
    l03: [[2, fig('check', 'Ellenőrzés és adatkezelés')]],
    l11: [[1, video('LPZh9BOjkQs', 'Large Language Models explained briefly', '3Blue1Brown', 'Rövid, animált áttekintés a nagy nyelvi modellekről.')], [1, fig('tokens', 'Tokenizálás')], [1, fig('attention', 'Önfigyelem: mire „figyel” a „fáradt” szó?')], [1, fig('embed', 'Beágyazás: jelentés a térben')], [2, fig('window', 'Kontextusablak')], [2, fig('nexttoken', 'A következő token kiválasztása')], [2, fig('temperature', 'A hőmérséklet hatása')]],
    l12: [[1, fig('prompt', 'Egy jó kérés felépítése')], [2, fig('toolcall', 'Eszközhívás lépésről lépésre')]],
    l13: [[1, fig('rag', 'A RAG négy lépése')], [1, video('T-D1OfcDW1M', 'What is Retrieval-Augmented Generation (RAG)?', 'IBM Technology', 'A RAG magyarázata táblán.')], [2, fig('chunk', 'Darabolás és beágyazás')], [3, fig('cosine', 'Koszinusz-hasonlóság')], [3, fig('hybrid', 'Hibrid keresés újrarangsorolással')]],
    l14: [[1, fig('agentloop', 'Az ágens ciklusa')], [1, video('F8NKVhkZZWI', 'What are AI Agents?', 'IBM Technology', 'Mitől „ágens” egy MI-rendszer?')], [2, fig('inject', 'Prompt-injekció és védelem')]],
    l15: [[1, fig('choose', 'Prompt, RAG vagy finomhangolás?')], [2, fig('lora', 'A LoRA elve')], [2, fig('quant', 'Kvantálás')], [2, fig('metrics', 'RAG-mérőszámok')]],
    l21: [[1, fig('arch', 'Egy MI-alkalmazás felépítése (egyszerűsítve)')]],
    l22: [[2, fig('localcloud', 'Helyben vagy felhőben')], [7, fig('mcp', 'Az MCP szerepe')]],
    l23: [[1, fig('monitor', 'A megfigyelés riaszt, ha baj van')]],
    l31: [[1, video('UbtB4sMaaNM', 'What is DevOps?', 'IBM Technology', 'A DevOps lényege röviden.')], [3, fig('devloop', 'A DevOps végtelen ciklusa')]],
    l32: [[1, fig('gitline', 'Ágak és mentett állapotok a Gitben')], [1, video('hwP7WQkmECE', 'Git Explained in 100 Seconds', 'Fireship', 'A Git alapjai nagyon tömören.')], [2, fig('cicd', 'A CI/CD folyamat')]],
    l33: [[1, video('Gjnup-PuquQ', 'Docker in 100 Seconds', 'Fireship', 'Mire való a Docker?')], [3, fig('vmcontainer', 'Virtuális gép és konténer')], [5, fig('k8s', 'A Kubernetes felépítése')], [5, video('PziYflu8cB8', 'Kubernetes Explained in 100 Seconds', 'Fireship', 'A konténervezénylés alapjai.')], [7, fig('iac', 'Infrastruktúra mint kód')]],
    l34: [[3, fig('release', 'Két kiadási stratégia')], [5, fig('monitor', 'Metrika és riasztás')]],
    l35: [[1, fig('devsec', 'DevSecOps')]]
  };
  for (const l of COURSE.chapters.flatMap(c => c.lessons)) {
    l.audio = `assets/audio/${l.id}.mp3`;
    const extra = [...(M[l.id] || []), ...Photos.inline(l.id).map(([i, n]) => [i, { t: 'photo', n }])];
    l.blocks = l.blocks.flatMap((b, i) => [b, ...extra.filter(x => x[0] === i + 1).map(x => x[1])]);
  }
})();
