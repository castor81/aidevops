(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  const lessons = COURSE.chapters.flatMap(c => c.lessons.map(l => ({ ...l, chapter: c })));
  const state = Store.load();
  state.d = state.d.filter(id => lessons.some(l => l.id === id));
  const solved = new Set(); // a megnyitott leckében helyesen megválaszolt kérdések
  for (const k of Object.keys(state.f)) if (!k.includes('.q')) delete state.f[k];
  let cur = null;

  const persist = () => Store.save(state, lessons.length);
  const isDone = id => state.d.includes(id);

  function nav() {
    let html = `<button data-go="" class="${cur ? '' : 'on'}">⌂ Kezdőlap</button>`;
    for (const c of COURSE.chapters) {
      html += `<h2>${esc(c.title)}</h2><ol>` + c.lessons.map(l =>
        `<li><button data-go="${l.id}" class="${cur === l.id ? 'on' : ''}" ${cur === l.id ? 'aria-current="page"' : ''}><span class="dot ${isDone(l.id) ? 'done' : ''}">${isDone(l.id) ? '✓' : ''}</span>${esc(l.title)}${isDone(l.id) ? '<span class="sr"> (teljesítve)</span>' : ''}</button></li>`).join('') + '</ol>';
    }
    html += '<button data-go="kepek">Képjegyzék</button>';
    $('#side').innerHTML = html;
    const pct = Math.round(100 * state.d.length / lessons.length);
    $('#bar').value = pct; $('#pct').textContent = pct + '%';
  }

  function block(b, i) {
    switch (b.t) {
      case 'h': return `<h3>${md(b.v)}</h3>`;
      case 'p': return `<p>${md(b.v)}</p>`;
      case 'ul': return `<ul>${b.v.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
      case 'note': return `<aside class="note ${b.kind}"><b>${b.kind === 'warn' ? 'Figyelem' : 'Jegyezze meg'}</b><p>${md(b.v)}</p></aside>`;
      case 'table': return `<div class="scroll"><table><thead><tr>${b.head.map(x => `<th scope="col">${md(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((x, j) => j ? `<td data-h="${esc(b.head[j])}">${md(x)}</td>` : `<th scope="row">${md(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'flow': return `<ol class="flow">${b.v.map(([t, d]) => `<li><b>${md(t)}</b><span>${md(d)}</span></li>`).join('')}</ol>`;
      case 'cards': return `<div class="cards">${b.v.map(([hu, en, d, ex]) => `<details class="card"><summary>${Art.icon(hu)}<b>${md(hu)}</b><small lang="en">${esc(en)}</small></summary><p>${md(d)}</p><p class="ex"><span>Példa</span> ${md(ex)}</p></details>`).join('')}</div>`;
      case 'acc': return `<div class="acc">${b.v.map(([t, d]) => `<details><summary>${md(t)}</summary><p>${md(d)}</p></details>`).join('')}</div>`;
      case 'extra': return `<details class="extra"><summary>Érdekességként: ${esc(b.title)} (nem számonkért)</summary><pre>${esc(b.code)}</pre></details>`;
      case 'photo': return Photos.figure(b.n);
      case 'fig': return Art.figure(b.id, b.caption);
      case 'video': return `<div class="video"><button type="button" data-video="${b.id}" data-title="${esc(b.title)}" aria-label="Videó indítása: ${esc(b.title)}"><i aria-hidden="true">▶</i><b lang="en">${esc(b.title)}</b><small>Kattintásra töltődik be a YouTube-ról</small></button><p>${esc(b.about)} <em>Angol nyelvű, kiegészítő anyag.</em></p><p class="src">Forrás: ${esc(b.channel)}, YouTube – <a href="https://www.youtube.com/watch?v=${b.id}" target="_blank" rel="noopener">youtube.com/watch?v=${b.id}</a></p></div>`;
      case 'q': {
        const order = b.options.map((_, k) => k).sort(() => Math.random() - .5);
        return `<fieldset class="quiz" data-q="${i}"><legend>Ellenőrző kérdés</legend><p>${md(b.question)}</p>${order.map(k => `<button type="button" data-a="${k}">${md(b.options[k])}</button>`).join('')}<div class="fb" role="status"></div></fieldset>`;
      }
    }
    return '';
  }

  const AK = 'aidevops-autonarr';
  const autoOn = () => { try { return localStorage.getItem(AK) === '1'; } catch (e) { return false; } };
  const setAuto = v => { try { localStorage.setItem(AK, v ? '1' : '0'); } catch (e) {} };
  function home() {
    const next = lessons.find(l => l.id === state.l && !isDone(l.id)) || lessons.find(l => !isDone(l.id));
    return `<section class="hero glass home"><img class="bg" src="${Photos.src('racks')}" alt=""><p class="kicker">Digitális tananyag</p><h1>MI és DevOps alapok</h1>
      <p>Előzetes informatikai ismeret nélkül is követhető. Haladjon a leckéken fentről lefelé, nyissa ki a kártyákat, és válaszoljon az ellenőrző kérdésekre.</p>
      <p class="muted">${state.d.length} / ${lessons.length} lecke teljesítve</p>
      <button class="primary" data-go="${next ? next.id : lessons[0].id}">${!next ? 'Újraolvasás' : state.d.length ? 'Folytatás' : 'Kezdés'}</button>
      <label class="autonarr"><input type="checkbox" id="autonarr" role="switch" ${autoOn() ? 'checked' : ''}><i aria-hidden="true"></i><span>Automatikus narráció<small>A lecke megnyitásakor magától elindul a hang.</small></span></label></section>
      <div class="chapters">${COURSE.chapters.map(c => `<button class="glass chapter" data-go="${c.lessons[0].id}"><img src="${Photos.src(Photos.hero(c.lessons[0].id))}" alt=""><b>${esc(c.short)}</b><span>${c.lessons.filter(l => isDone(l.id)).length} / ${c.lessons.length} lecke</span></button>`).join('')}</div>
      <p class="homefoot"><button data-go="kepek">Képjegyzék és források</button></p>`;
  }

  function lesson(l) {
    const i = lessons.findIndex(x => x.id === l.id), prev = lessons[i - 1];
    return `<article><header class="lhead"><p class="kicker">${esc(l.chapter.title)}</p><h1>${esc(l.title)}</h1></header>
      ${l.audio ? `<div class="narr glass"><span>Narráció meghallgatása</span><audio controls preload="metadata" src="${esc(l.audio)}" aria-label="A lecke narrációja"></audio></div>` : ''}
      ${Photos.hero(l.id) ? Photos.figure(Photos.hero(l.id), 'photo lead') : Art.hero(l.id)}
      <section class="glass block goals"><h3>A lecke végére képes lesz…</h3><ul>${l.goals.map(g => `<li>${md(g)}</li>`).join('')}</ul></section>
      ${l.blocks.map((b, k) => `<section class="glass block">${block(b, k)}</section>`).join('')}
      <footer class="lfoot">${prev ? `<button data-go="${prev.id}">← Előző</button>` : '<span></span>'}<span id="hint" class="muted"></span><button class="primary" id="next">${lessons[i + 1] ? 'Lecke kész, tovább →' : 'Tananyag befejezése'}</button></footer></article>`;
  }

  function gate() {
    const l = lessons.find(x => x.id === cur);
    if (!l || !$('#next')) return;
    const left = isDone(l.id) ? 0 : l.blocks.filter(b => b.t === 'q').length - solved.size;
    $('#next').disabled = left > 0;
    $('#hint').textContent = left > 0 ? `Még ${left} kérdés vár helyes válaszra.` : '';
  }

  function show(id) {
    const l = lessons.find(x => x.id === id);
    cur = l ? l.id : null; solved.clear();
    $('#main').innerHTML = l ? lesson(l) : id === 'kepek' ? Photos.list() : home();
    if (l) { state.l = l.id; persist(); }
    nav(); gate();
    document.body.classList.remove('menuopen'); $('#menu').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0); $('#main').focus({ preventScroll: true });
    reveal();
    const au = document.querySelector('.narr audio');
    if (au && autoOn()) au.play().catch(() => {});
  }

  function reveal() {
    const items = document.querySelectorAll('.block');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px' });
    items.forEach(el => { el.classList.add('wait'); io.observe(el); });
  }

  function answer(btn) {
    const box = btn.closest('.quiz'), k = +box.dataset.q;
    const l = lessons.find(x => x.id === cur), b = l.blocks[k], ok = +btn.dataset.a === b.correct;
    const key = `${l.id}.q${l.blocks.filter(x => x.t === 'q').indexOf(b)}`;
    if (!(key in state.f)) { state.f[key] = ok ? 1 : 0; persist(); }
    box.querySelectorAll('button').forEach(x => x.classList.remove('right', 'wrong'));
    btn.classList.add(ok ? 'right' : 'wrong');
    box.querySelector('.fb').innerHTML = ok ? `<p class="ok"><b>Helyes.</b> ${md(b.why)}</p>` : '<p class="no"><b>Nem ez.</b> Gondolja át, és próbálja újra.</p>';
    if (ok) { solved.add(k); box.querySelectorAll('button').forEach(x => x.disabled = true); gate(); }
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button, #autonarr');
    if (!t) return;
    if ('go' in t.dataset) return show(t.dataset.go);
    if (t.id === 'autonarr') { setAuto(t.checked); if (t.checked) { const m = document.querySelector('.narr audio'); if (m) m.play().catch(() => {}); } return; }
    if ('a' in t.dataset) return answer(t);
    if (t.dataset.video) {
      document.querySelectorAll('audio').forEach(x => x.pause());
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${t.dataset.video}?autoplay=1&cc_load_policy=1&hl=hu&rel=0`;
      f.title = t.dataset.title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      return t.replaceWith(f);
    }
    if (t.id === 'menu') { const o = document.body.classList.toggle('menuopen'); t.setAttribute('aria-expanded', o); return; }
    if (t.id === 'next') {
      if (!isDone(cur)) { state.d.push(cur); persist(); }
      const i = lessons.findIndex(x => x.id === cur);
      return show(lessons[i + 1] ? lessons[i + 1].id : '');
    }
    if (t.id === 'logout') { try { sessionStorage.removeItem('aidevops-login'); } catch {} location.reload(); }
  });

  const unlock = () => { document.body.classList.remove('locked'); show(''); };
  $('#ver').textContent = `${COURSE.version} · ${COURSE.date}`;
  $('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    if ($('#lu').value.trim() === 'test' && $('#lp').value === 'test') { try { sessionStorage.setItem('aidevops-login', '1'); } catch {} unlock(); }
    else $('#loginError').textContent = 'Hibás felhasználónév vagy jelszó.';
  });
  let logged = false;
  try { logged = sessionStorage.getItem('aidevops-login') === '1'; } catch {}
  if (SCORM_BUILD) { $('#logout').hidden = true; unlock(); } // LMS-ben a keretrendszer azonosít
  else if (logged) unlock();
})();
