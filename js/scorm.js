/* SCORM 1.2 kapcsolat; SCORM nélkül a böngésző helyi tárhelye */
const Store = (() => {
  const KEY = 'aidevops-progress';
  function find(w) {
    for (let i = 0; w && i < 10; i++) {
      try { if (w.API) return w.API; } catch { return null; }
      if (w === w.parent) break;
      w = w.parent;
    }
    return null;
  }
  const api = SCORM_BUILD ? (find(window) || (window.opener && find(window.opener))) : null;
  const start = Date.now();
  let open = false;
  if (api) {
    open = String(api.LMSInitialize('')) === 'true';
    const st = api.LMSGetValue('cmi.core.lesson_status');
    if (open && (!st || st === 'not attempted')) { api.LMSSetValue('cmi.core.lesson_status', 'incomplete'); api.LMSCommit(''); }
  }
  const parse = s => { try { const o = JSON.parse(s); return { d: o.d || [], f: o.f || {}, l: o.l || '' }; } catch { return { d: [], f: {}, l: '' }; } };
  function load() {
    if (open) return parse(api.LMSGetValue('cmi.suspend_data'));
    try { return parse(localStorage.getItem(KEY)); } catch { return parse(''); }
  }
  function save(state, total) {
    const s = JSON.stringify(state);
    if (!open) { try { localStorage.setItem(KEY, s); } catch { /* privát mód */ } return; }
    api.LMSSetValue('cmi.suspend_data', s);
    api.LMSSetValue('cmi.core.lesson_location', state.l);
    if (state.d.length >= total) {
      const first = Object.values(state.f);
      api.LMSSetValue('cmi.core.score.min', '0');
      api.LMSSetValue('cmi.core.score.max', '100');
      api.LMSSetValue('cmi.core.score.raw', String(first.length ? Math.round(100 * first.filter(Boolean).length / first.length) : 100));
      api.LMSSetValue('cmi.core.lesson_status', 'completed');
    }
    api.LMSCommit('');
  }
  function finish() {
    if (!open) return;
    const t = Math.floor((Date.now() - start) / 1000), pad = n => String(n).padStart(2, '0');
    api.LMSSetValue('cmi.core.session_time', `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`);
    api.LMSSetValue('cmi.core.exit', 'suspend');
    api.LMSCommit(''); api.LMSFinish(''); open = false;
  }
  window.addEventListener('pagehide', finish);
  window.addEventListener('beforeunload', finish);
  return { load, save };
})();
