/* Tananyag-modell és blokktípusok. A leckéhez hang: audio: 'assets/audio/<lecke-id>.mp3' */
const COURSE = { version: 'v0.1', date: '2026-12-13', chapters: [] };
const h = t => ({ t: 'h', v: t });
const p = t => ({ t: 'p', v: t });
const ul = v => ({ t: 'ul', v });
const note = (v, kind) => ({ t: 'note', v, kind });
const table = (head, rows) => ({ t: 'table', head, rows });
const flow = v => ({ t: 'flow', v });
const cards = v => ({ t: 'cards', v });
const acc = v => ({ t: 'acc', v });
const extra = (title, code) => ({ t: 'extra', title, code });
const q = (question, options, correct, why) => ({ t: 'q', question, options, correct, why });
