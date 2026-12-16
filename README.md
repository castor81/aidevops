# MI és DevOps alapok – digitális tananyag

Verzió: **v0.8** (2026-12-13) · prototípus

Sorrend: AI-alapok bevezető → 1. Generatív MI (50 fogalom) → 2. MI-alkalmazás felépítése → 3. DevOps.

- Webes próba: statikus oldal (Vercel), belépés `test` / `test` (csak bemutató célú, nem védelem).
- ILIAS: `python3 scripts/build_scorm.py` → `dist/…zip`, SCORM 1.2 tananyagként importálható. LMS-ben nincs belépő képernyő.
- Haladás: leckénként; teljesítés az ellenőrző kérdések helyes megválaszolásával. Pontszám: az első próbálkozások aránya.
- Hang: `assets/audio/<lecke-id>.mp3` + a leckében `audio:` mező.
- v0.2: saját SVG ábrák (`js/figures.js`), YouTube-videók kattintásra (`js/media.js`, internet kell).
- v0.3: 18 Wikimedia Commons fotó (`assets/photos`, adatok: `js/photos.js`), képjegyzék a tananyagban.
- v0.4: átfedésmentes ábrák, átlátszatlan fejléc; narrációs szövegek: `docs/narration/`.
- v0.5: leckénkénti narráció (`assets/audio/<lecke-id>.mp3`, mono 64 kbps).
- v0.6: „Automatikus narráció” kapcsoló a kezdőlapon (alapból ki, böngészőben megjegyzi).
- v0.7: a belépőfelület (test/test) kikerült, a tananyag közvetlenül nyílik; a központi bejelentkezést a befogadó oldal adja.
- v0.8: `middleware.js` (Vercel) – a webes változat csak a központi kapun (ktvktraining.vercel.app) át, egyszer használható jeggyel nyitható. A SCORM-csomag ettől független, nem tartalmazza.
