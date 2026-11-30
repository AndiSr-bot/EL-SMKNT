/* =====================================================================
   APP CORE: language, progress storage, XP & levels, badges, navigation,
   home page, report card, sound effects, confetti, and toasts.
   ===================================================================== */

window.App = (function () {
  const D = window.APP_DATA;
  const STORAGE_KEY = 'dte_state_v1';
  const LANG_KEY = 'dte_lang';

  /* ---------------- LANGUAGE ---------------- */
  let lang = (function () {
    try { const v = localStorage.getItem(LANG_KEY); if (v === 'en' || v === 'id') return v; } catch (e) { }
    return D.settings.defaultLanguage === 'id' ? 'id' : 'en';
  })();

  /* Interface text: t('key', { var: value }) */
  function t(key, vars) {
    const dict = window.I18N[lang] || {};
    let s = dict[key] != null ? dict[key] : (window.I18N.en[key] != null ? window.I18N.en[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  }

  /* Learning-content field in the current language: L(obj, 'explanation') reads explanationId in Indonesian mode */
  function L(obj, field) {
    if (!obj) return '';
    if (lang === 'id' && obj[field + 'Id'] != null) return obj[field + 'Id'];
    return obj[field];
  }

  /* ---------------- MODULE LIST ---------------- */
  function mod(id, group, href, icon, tone) {
    return { id, group, href, icon, tone, get title() { return t(`mod.${id}.title`); }, get desc() { return t(`mod.${id}.desc`); } };
  }
  const MODULES = [
    mod('materi', 'materi', '#/materi', '📖', 'purple'),
    mod('tour', 'games', '#/games/tour', '🗺️', 'sky'),
    mod('detektif', 'games', '#/games/detektif', '🕵️', 'amber'),
    mod('kata', 'games', '#/games/kata', '🧩', 'teal'),
    mod('susun', 'games', '#/games/susun', '🧱', 'pink'),
    mod('tebak', 'games', '#/games/tebak', '❓', 'green'),
    mod('tp', 'latihan', '#/latihan/tp', '🎯', 'purple'),
    mod('tka', 'latihan', '#/latihan/tka', '🏆', 'red'),
    mod('kuis', 'latihan', '#/latihan/kuis', '🎓', 'pink')
  ];

  const LEVELS = [
    { min: 0, icon: '🌱' },
    { min: 60, icon: '🧭' },
    { min: 150, icon: '🕵️' },
    { min: 270, icon: '✍️' },
    { min: 400, icon: '👑' }
  ];

  function badge(id, icon, test) {
    return { id, icon, test, get name() { return t(`badge.${id}.name`); }, get desc() { return t(`badge.${id}.desc`); } };
  }
  const BADGES = [
    badge('reader', '📚', s => s.materi.check.done),
    badge('explorer', '🗺️', s => s.tour.length >= totalHotspots()),
    badge('detective', '🔎', s => s.detektif.best >= D.detective.length * 10),
    badge('dictionary', '🧠', s => D.vocabRounds.every((_, i) => s.kata[i] && s.kata[i].done)),
    badge('builder', '🏗️', s => Object.values(s.susun).some(v => v >= 100)),
    badge('guesser', '🎯', s => s.tebak.best >= 150),
    badge('tka', '🏆', s => s.quiz.tka.best >= 80),
    badge('perfect', '💯', s => ['tp', 'tka', 'kuis'].some(k => s.quiz[k].best >= 100)),
    badge('master', '👑', s => computeXP(s) >= LEVELS[LEVELS.length - 1].min)
  ];

  const AVATARS = ['😎', '🤓', '😊', '🦊', '🐼', '🐯', '🦁', '🐸', '🚀', '⚡', '🎧', '🌟'];

  /* ---------------- STATE (student progress) ---------------- */
  function defaultState() {
    return {
      v: 1,
      student: null,
      sound: true,
      materi: { seen: [], check: { done: false, score: 0 } },
      tour: [],
      detektif: { best: 0, done: false },
      kata: {},
      susun: {},
      tebak: { best: 0, done: false },
      quiz: {
        tp: { best: 0, last: null, attempts: 0 },
        tka: { best: 0, last: null, attempts: 0 },
        kuis: { best: 0, last: null, attempts: 0 }
      },
      badges: []
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const p = JSON.parse(raw);
      const d = defaultState();
      return {
        ...d, ...p,
        materi: { ...d.materi, ...(p.materi || {}), check: { ...d.materi.check, ...((p.materi || {}).check || {}) } },
        detektif: { ...d.detektif, ...(p.detektif || {}) },
        tebak: { ...d.tebak, ...(p.tebak || {}) },
        quiz: {
          tp: { ...d.quiz.tp, ...((p.quiz || {}).tp || {}) },
          tka: { ...d.quiz.tka, ...((p.quiz || {}).tka || {}) },
          kuis: { ...d.quiz.kuis, ...((p.quiz || {}).kuis || {}) }
        },
        tour: Array.isArray(p.tour) ? p.tour : [],
        kata: p.kata && typeof p.kata === 'object' ? p.kata : {},
        susun: p.susun && typeof p.susun === 'object' ? p.susun : {},
        badges: Array.isArray(p.badges) ? p.badges : []
      };
    } catch (e) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }

  /* Call after progress changes: save, refresh XP, check level-ups & badges */
  function commit() {
    const before = lastXP;
    const levelBefore = levelOf(before);
    save();
    const xp = computeXP(state);
    lastXP = xp;
    renderHeader();
    if (xp > before) {
      const pill = document.getElementById('xp-pill');
      pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    }
    const levelAfter = levelOf(xp);
    if (levelAfter.index > levelBefore.index) {
      setTimeout(() => {
        sfx('win'); confetti(160);
        toast(t('toast.levelUp', { name: levelAfter.name, icon: levelAfter.icon }), '🎉', 4500);
      }, 400);
    }
    BADGES.forEach(b => {
      if (!state.badges.includes(b.id) && b.test(state)) {
        state.badges.push(b.id);
        save();
        setTimeout(() => toast(t('toast.newBadge', { name: b.name }), b.icon, 4500), 900);
      }
    });
  }

  /* ---------------- XP & LEVELS ---------------- */
  function totalHotspots() { return D.tour.reduce((a, r) => a + r.hotspots.length, 0); }

  function computeXP(s) {
    let xp = 0;
    xp += s.materi.seen.length * 5;
    if (s.materi.check.done) xp += Math.round(s.materi.check.score / 4);
    xp += s.tour.length * 3;
    xp += s.detektif.best;
    D.vocabRounds.forEach((_, i) => { const r = s.kata[i]; if (r && r.done) xp += 15 + (r.stars || 0) * 5; });
    Object.values(s.susun).forEach(v => { xp += Math.round(v / 4); });
    xp += Math.round(s.tebak.best / 3);
    xp += Math.round(s.quiz.tp.best / 2);
    xp += s.quiz.tka.best;
    xp += Math.round(s.quiz.kuis.best / 2);
    return xp;
  }

  function levelOf(xp) {
    let idx = 0;
    LEVELS.forEach((l, i) => { if (xp >= l.min) idx = i; });
    const cur = LEVELS[idx], next = LEVELS[idx + 1];
    const pct = next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100;
    return { index: idx, ...cur, name: t(`level.${idx}`), next, pct };
  }

  let lastXP = computeXP(state);

  /* ---------------- MODULE STATUS ---------------- */
  function moduleStatus(id) {
    const s = state;
    switch (id) {
      case 'materi': {
        const p = Math.min(1, s.materi.seen.length / 5 * .7 + (s.materi.check.done ? .3 : 0));
        return { done: s.materi.check.done, progress: p, label: s.materi.check.done ? t('status.materiDone', { n: s.materi.check.score }) : t('status.materiRead', { n: s.materi.seen.length }) };
      }
      case 'tour': {
        const total = totalHotspots();
        return { done: s.tour.length >= total, progress: s.tour.length / total, label: t('status.tour', { n: s.tour.length, t: total }) };
      }
      case 'detektif': {
        const max = D.detective.length * 10;
        return { done: s.detektif.done, progress: s.detektif.done ? 1 : 0, label: s.detektif.done ? t('status.bestOf', { n: s.detektif.best, t: max }) : t('status.notPlayed') };
      }
      case 'kata': {
        const n = D.vocabRounds.filter((_, i) => s.kata[i] && s.kata[i].done).length;
        return { done: n === D.vocabRounds.length, progress: n / D.vocabRounds.length, label: t('status.rounds', { n, t: D.vocabRounds.length }) };
      }
      case 'susun': {
        const n = Object.keys(s.susun).length;
        return { done: n >= D.arrange.length, progress: n / D.arrange.length, label: t('status.texts', { n, t: D.arrange.length }) };
      }
      case 'tebak':
        return { done: s.tebak.done, progress: s.tebak.done ? 1 : 0, label: s.tebak.done ? t('status.bestPoints', { n: s.tebak.best }) : t('status.notPlayed') };
      default: {
        const q = s.quiz[id];
        return { done: q.attempts > 0, progress: q.attempts > 0 ? 1 : 0, label: q.attempts > 0 ? t('status.best', { n: q.best }) : t('status.notDone') };
      }
    }
  }

  function overallProgress() {
    const sum = MODULES.reduce((a, m) => a + moduleStatus(m.id).progress, 0);
    return Math.round(sum / MODULES.length * 100);
  }

  function nextModule() {
    return MODULES.find(m => !moduleStatus(m.id).done) || null;
  }

  /* ---------------- HELPERS ---------------- */
  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function toast(msg, icon = '✨', ms = 3000) {
    const wrap = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="t-ico">${icon}</span><span>${esc(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, ms);
  }

  /* Simple sound effects generated by the browser (no audio files) */
  let audioCtx = null;
  function sfx(type) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = {
        correct: [[660, 0, .09], [880, .09, .14]],
        wrong: [[220, 0, .12], [180, .12, .18]],
        click: [[520, 0, .05]],
        flip: [[440, 0, .06], [560, .05, .06]],
        win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1046, .36, .25]]
      }[type] || [];
      const now = audioCtx.currentTime;
      notes.forEach(([f, st, d]) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = type === 'wrong' ? 'square' : 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(.0001, now + st);
        g.gain.exponentialRampToValueAtTime(type === 'wrong' ? .05 : .14, now + st + .015);
        g.gain.exponentialRampToValueAtTime(.0001, now + st + d);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now + st); o.stop(now + st + d + .02);
      });
    } catch (e) { /* audio not supported */ }
  }

  /* Read English text aloud.
     Devices ship many English voices, including novelty or robotic ones
     (e.g. macOS "Albert", "Bubbles", "Zarvox"). Pick the most natural one. */
  const NOVELTY_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|rocko|eddy|flo|reed|sandy|shelley)\b/i;
  const PREFERRED_VOICES = [
    [/(natural|neural|premium|enhanced)/i, 100],
    [/^google us english/i, 90],
    [/^microsoft (aria|jenny|guy|ava|andrew|emma|brian)/i, 85],
    [/^(samantha|ava|allison|susan|nicky|zoe|tom|evan|alex)\b/i, 80],
    [/^google uk english/i, 70],
    [/^microsoft (zira|david|mark)/i, 60],
    [/^(daniel|karen|moira|tessa|serena|kate|oliver)\b/i, 50]
  ];
  let bestVoice = null;

  function scoreVoice(v) {
    if (!/^en/i.test(v.lang) || NOVELTY_VOICES.test(v.name)) return -1;
    let score = /en[-_]US/i.test(v.lang) ? 10 : 5;
    for (const [re, pts] of PREFERRED_VOICES) if (re.test(v.name)) { score += pts; break; }
    return score;
  }

  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    let best = null, bestScore = -1;
    voices.forEach(v => { const s = scoreVoice(v); if (s > bestScore) { best = v; bestScore = s; } });
    bestVoice = best;
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) { toast(t('tts.unsupported'), '🔇'); return; }
    window.speechSynthesis.cancel();
    if (!bestVoice) pickVoice();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = bestVoice ? bestVoice.lang : 'en-US';
    u.rate = .92;
    if (bestVoice) u.voice = bestVoice;
    window.speechSynthesis.speak(u);
  }

  /* Confetti burst for celebrations */
  function confetti(count = 120) {
    const cv = document.getElementById('confetti');
    if (!cv || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ['#5b47e0', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#fde047'];
    const parts = Array.from({ length: count }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3,
      vx: (Math.random() - .5) * 14, vy: Math.random() * -14 - 4,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frame = 0;
    (function tick() {
      frame++;
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(p => {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (frame < 200) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
    })();
  }

  function stars(n, max = 3) {
    return `<span class="stars" aria-label="${t('stars.aria', { n, t: max })}">${Array.from({ length: max }, (_, i) => `<span class="${i < n ? '' : 'off'}">⭐</span>`).join('')}</span>`;
  }

  function ring(pct, big, label, size = 120, color) {
    return `<div class="ring" style="--p:${pct};--size:${size}px;${color ? `--c:${color}` : ''}"><div><div class="big">${big}</div><div class="lbl">${label}</div></div></div>`;
  }

  function pageHead(m, subtitle) {
    const backTo = m.group === 'games' ? '#/games' : m.group === 'latihan' ? '#/latihan' : '#/';
    const backLbl = m.group === 'games' ? t('back.games') : m.group === 'latihan' ? t('back.practice') : t('back.home');
    return `
      <a class="back-link" href="${backTo}">← ${backLbl}</a>
      <div class="page-head tone-${m.tone}">
        <div class="p-ico">${m.icon}</div>
        <div><h1>${m.title}</h1><p>${subtitle || m.desc}</p></div>
      </div>`;
  }

  function moduleCard(m) {
    const st = moduleStatus(m.id);
    return `
      <a class="module-card tone-${m.tone}" href="${m.href}">
        ${st.done ? `<span class="m-done" title="${t('card.done')}">✓</span>` : ''}
        <div class="m-ico">${m.icon}</div>
        <div class="m-title">${m.title}</div>
        <div class="m-desc">${m.desc}</div>
        <div class="bar ${st.done ? 'green' : ''}"><span style="width:${Math.round(st.progress * 100)}%"></span></div>
        <div class="m-foot"><span class="small muted">${st.label}</span><span class="chip ${st.done ? 'green' : ''}">${st.done ? t('card.replay') : st.progress > 0 ? t('card.continue') : t('card.start')} →</span></div>
      </a>`;
  }

  /* ---------------- NAVIGATION ---------------- */
  const NAV = [
    { href: '#/', icon: '🏠', key: 'nav.home', match: /^\/$/ },
    { href: '#/materi', icon: '📖', key: 'nav.lesson', match: /^\/materi/ },
    { href: '#/games', icon: '🎮', key: 'nav.games', match: /^\/games/ },
    { href: '#/latihan', icon: '📝', key: 'nav.practice', match: /^\/latihan/ },
    { href: '#/rapor', icon: '🏅', key: 'nav.report', match: /^\/rapor/ }
  ];

  function renderNav(path) {
    const top = NAV.map(n => `<a href="${n.href}" class="${n.match.test(path) ? 'active' : ''}">${t(n.key)}</a>`).join('');
    const bottom = NAV.map(n => `<a href="${n.href}" class="${n.match.test(path) ? 'active' : ''}"><span class="ico">${n.icon}</span>${t(n.key)}</a>`).join('');
    document.getElementById('top-nav').innerHTML = top;
    document.getElementById('bottom-nav').innerHTML = bottom;
  }

  function renderHeader() {
    document.documentElement.lang = lang;
    document.title = `${D.settings.appName} • ${t('app.subject')}`;
    document.getElementById('xp-value').textContent = computeXP(state);
    document.getElementById('xp-pill').title = t('header.xp');
    const sb = document.getElementById('sound-btn');
    sb.textContent = state.sound ? '🔊' : '🔇';
    sb.title = t('header.sound'); sb.setAttribute('aria-label', t('header.sound'));
    const lt = document.getElementById('lang-toggle');
    lt.title = t('header.lang'); lt.setAttribute('aria-label', t('header.lang'));
    lt.querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', b.dataset.l === lang);
      b.setAttribute('aria-pressed', b.dataset.l === lang ? 'true' : 'false');
    });
    document.getElementById('avatar-btn').title = t('header.report');
    document.getElementById('brand-sub').textContent = t('app.subject');
    document.getElementById('app-footer').textContent = t('app.footer');
    const s = state.student;
    document.getElementById('avatar-ico').textContent = s ? s.avatar : '🙂';
    document.getElementById('avatar-name').textContent = s ? s.name.split(' ')[0] : t('student');
  }

  const routes = {};
  let cleanup = null;
  let guard = null;
  let currentHash = location.hash || '#/';

  function route(pattern, fn) { routes[pattern] = fn; }

  function resolve(keepScroll) {
    const hash = location.hash || '#/';
    if (guard && hash !== currentHash) {
      const msg = guard();
      if (msg && !window.confirm(msg)) {
        history.replaceState(null, '', currentHash);
        return;
      }
    }
    guard = null;
    currentHash = hash;
    const path = hash.replace(/^#/, '') || '/';
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const fn = routes[path] || routes['/'];
    const el = document.getElementById('app');
    const y = scrollY;
    el.innerHTML = '';
    el.classList.remove('page-enter'); void el.offsetWidth; el.classList.add('page-enter');
    renderNav(path);
    renderHeader();
    const res = fn(el);
    if (typeof res === 'function') cleanup = res;
    window.scrollTo({ top: keepScroll === true ? y : 0 });
  }

  function setGuard(fn) { guard = fn; }

  function setLang(l) {
    if (l === lang) return;
    if (guard && guard()) { toast(t('lang.blocked'), '⏳', 3500); return; }
    lang = l;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { }
    sfx('click');
    const modal = document.querySelector('.modal-back');
    if (modal && modal.dataset.kind === 'identity') { modal.remove(); showIdentity(!state.student); }
    resolve(true);
    toast(t('lang.switched'), lang === 'id' ? '🇮🇩' : '🇬🇧', 1500);
  }

  /* ---------------- STUDENT IDENTITY ---------------- */
  function showIdentity(force) {
    if (document.querySelector('.modal-back')) return;
    const s = state.student || {};
    let avatar = s.avatar || AVATARS[0];
    const back = document.createElement('div');
    back.className = 'modal-back';
    back.dataset.kind = 'identity';
    back.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="id-title">
        <div class="modal-head">
          <div class="m-emoji"><span class="wave">👋</span></div>
          <h2 id="id-title">${t('id.title')}</h2>
          <p>${t('id.sub')}</p>
        </div>
        <form class="modal-body" id="id-form" autocomplete="off">
          <div class="field">
            <label>${t('id.avatar')}</label>
            <div class="avatar-pick">${AVATARS.map(a => `<button type="button" data-a="${a}" class="${a === avatar ? 'on' : ''}">${a}</button>`).join('')}</div>
          </div>
          <div class="field"><label for="f-name">${t('id.name')}</label><input id="f-name" required maxlength="60" placeholder="${t('id.namePh')}" value="${esc(s.name || '')}"></div>
          <div class="grid grid-2" style="gap:12px">
            <div class="field"><label for="f-kelas">${t('id.class')}</label><input id="f-kelas" required maxlength="30" placeholder="${t('id.classPh')}" value="${esc(s.kelas || '')}"></div>
            <div class="field"><label for="f-absen">${t('id.roll')}</label><input id="f-absen" required maxlength="20" placeholder="${t('id.rollPh')}" value="${esc(s.absen || '')}"></div>
          </div>
          <button class="btn btn-primary btn-block" type="submit">${t('id.start')}</button>
          ${force ? '' : `<button class="btn btn-ghost btn-block" type="button" id="id-cancel" style="margin-top:8px">${t('id.cancel')}</button>`}
        </form>
      </div>`;
    document.body.appendChild(back);
    back.querySelectorAll('.avatar-pick button').forEach(b => b.addEventListener('click', () => {
      avatar = b.dataset.a; sfx('click');
      back.querySelectorAll('.avatar-pick button').forEach(x => x.classList.toggle('on', x === b));
    }));
    const cancel = back.querySelector('#id-cancel');
    if (cancel) cancel.addEventListener('click', () => back.remove());
    back.querySelector('#id-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = back.querySelector('#f-name').value.trim();
      const kelas = back.querySelector('#f-kelas').value.trim();
      const absen = back.querySelector('#f-absen').value.trim();
      if (!name || !kelas || !absen) return;
      state.student = { name, kelas, absen, avatar };
      save(); back.remove(); sfx('win');
      toast(t('id.welcome', { name: name.split(' ')[0] }), avatar);
      resolve();
    });
    setTimeout(() => back.querySelector('#f-name').focus(), 50);
  }

  function resetStudent() {
    if (!window.confirm(t('id.resetConfirm'))) return;
    const sound = state.sound;
    state = defaultState();
    state.sound = sound;
    lastXP = 0;
    save();
    location.hash = '#/';
    resolve();
    showIdentity(true);
  }

  /* ---------------- SCORE REPORT ---------------- */
  function reportRows() {
    const s = state.student || { name: '-', kelas: '-', absen: '-' };
    const rows = [
      [t('rep.time'), new Date().toLocaleString(lang === 'id' ? 'id-ID' : 'en-GB')],
      [t('rep.name'), s.name], [t('rep.class'), s.kelas], [t('rep.roll'), s.absen],
      [t('rep.xp'), computeXP(state)], [t('rep.level'), levelOf(computeXP(state)).name], [t('rep.progress'), overallProgress() + '%']
    ];
    MODULES.forEach(m => rows.push([m.title, moduleStatus(m.id).label]));
    rows.push([t('rep.badges'), state.badges.map(id => (BADGES.find(b => b.id === id) || {}).name).filter(Boolean).join(', ') || '-']);
    return rows;
  }

  function downloadCSV() {
    const rows = [[t('rep.item'), t('rep.value')], ...reportRows()];
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${t('rep.file')}_${(state.student ? state.student.name : t('student')).replace(/[^a-zA-Z0-9_-]/g, '_')}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast(t('rep.downloaded'), '📥');
  }

  async function sendToTeacher(btn) {
    const url = (D.settings.googleSheetsUrl || '').trim();
    if (!url) {
      downloadCSV();
      toast(t('rep.notSetup'), 'ℹ️', 4500);
      return;
    }
    const payload = {};
    reportRows().forEach(([k, v]) => { payload[k] = v; });
    const old = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = t('rep.sending');
    try {
      await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      toast(t('rep.sent'), '✅'); sfx('correct');
    } catch (e) {
      downloadCSV();
      toast(t('rep.failed'), '⚠️', 4500);
    } finally {
      btn.disabled = false; btn.innerHTML = old;
    }
  }

  /* ---------------- PAGE: HOME ---------------- */
  function homePage(el) {
    const s = state.student;
    const xp = computeXP(state);
    const lv = levelOf(xp);
    const prog = overallProgress();
    const next = nextModule();
    const firstName = s ? esc(s.name.split(' ')[0]) : t('student');
    const unlocked = state.badges.length;
    const group = g => MODULES.filter(m => m.group === g).map(moduleCard).join('');

    el.innerHTML = `
      <section class="hero">
        <div class="hero-inner">
          <div>
            <span class="eyebrow" style="background:rgba(255,255,255,.18);color:#fff">${t('app.subject')}</span>
            <h1 style="margin-top:12px">${t('home.hi', { name: firstName })} <span class="wave">👋</span></h1>
            <p>${t('home.intro')}</p>
            <div class="level-box">
              <div class="row between small" style="font-weight:800"><span>${lv.icon} Level ${lv.index + 1}: ${lv.name}</span><span>${lv.next ? `${xp}/${lv.next.min} XP` : t('home.maxLevel')}</span></div>
              <div class="bar" style="margin-top:8px"><span style="width:${lv.pct}%"></span></div>
              <div class="only-mobile small" style="margin-top:8px;font-weight:800">${t('home.mobileProgress', { p: prog, n: unlocked, t: BADGES.length })}</div>
            </div>
            <div class="row" style="margin-top:18px">
              ${next ? `<a class="btn" style="background:#fff;color:var(--primary)" href="${next.href}">${prog > 0 ? t('home.continue') : t('home.start')}: ${next.title} →</a>` : `<a class="btn" style="background:#fff;color:var(--primary)" href="#/rapor">${t('home.seeReport')}</a>`}
            </div>
          </div>
          ${ring(prog, prog + '%', t('home.progress'), 140)}
        </div>
      </section>

      <div class="section-head"><div><span class="eyebrow">${t('home.step', { n: 1 })}</span><h2 style="margin-top:6px">${t('home.learn')}</h2></div></div>
      <div class="grid grid-3">${group('materi')}
        <div class="card" style="display:flex;flex-direction:column;justify-content:center;gap:8px;background:linear-gradient(160deg,#fff,#fdf2f8)">
          <div style="font-size:2rem">💡</div>
          <b>${t('home.tipTitle')}</b>
          <span class="small muted">${t('home.tip')}</span>
        </div>
      </div>

      <div class="section-head"><div><span class="eyebrow">${t('home.step', { n: 2 })}</span><h2 style="margin-top:6px">${t('home.play')}</h2></div><a class="btn btn-ghost btn-sm" href="#/games">${t('home.seeAll')}</a></div>
      <div class="grid grid-3">${group('games')}</div>

      <div class="section-head"><div><span class="eyebrow">${t('home.step', { n: 3 })}</span><h2 style="margin-top:6px">${t('home.practice')}</h2></div><a class="btn btn-ghost btn-sm" href="#/latihan">${t('home.seeAll')}</a></div>
      <div class="grid grid-3">${group('latihan')}</div>

      <div class="section-head"><div><span class="eyebrow">${t('home.collection')}</span><h2 style="margin-top:6px">${t('home.badges', { n: unlocked, t: BADGES.length })}</h2></div><a class="btn btn-ghost btn-sm" href="#/rapor">${t('home.myReport')}</a></div>
      <div class="badges">${badgeGrid()}</div>
    `;
  }

  function badgeGrid() {
    return BADGES.map(b => {
      const on = state.badges.includes(b.id);
      return `<div class="badge ${on ? 'unlocked' : 'locked'}" title="${esc(b.desc)}"><div class="b-ico">${b.icon}</div><div class="b-name">${b.name}</div><div class="b-desc">${b.desc}</div></div>`;
    }).join('');
  }

  /* ---------------- PAGE: GAMES / PRACTICE LISTS ---------------- */
  function hubPage(el, group, title, icon, desc) {
    el.innerHTML = `
      <div class="page-head"><div class="p-ico">${icon}</div><div><h1>${title}</h1><p>${desc}</p></div></div>
      <div class="grid grid-3">${MODULES.filter(m => m.group === group).map(moduleCard).join('')}</div>`;
  }

  /* ---------------- PAGE: REPORT CARD ---------------- */
  function raporPage(el) {
    const s = state.student || { name: '-', kelas: '-', absen: '-', avatar: '🙂' };
    const xp = computeXP(state);
    const lv = levelOf(xp);
    const prog = overallProgress();
    el.innerHTML = `
      <div class="page-head tone-amber"><div class="p-ico">🏅</div><div><h1>${t('rep.title')}</h1><p>${t('rep.sub')}</p></div></div>
      <div class="grid grid-2">
        <div class="card pad-lg">
          <div class="row" style="gap:16px">
            <div class="avatar" style="width:72px;height:72px;font-size:40px">${s.avatar}</div>
            <div>
              <h2 style="margin:0">${esc(s.name)}</h2>
              <div class="muted">${esc(s.kelas)} • ${t('rep.rollShort')} ${esc(s.absen)}</div>
              <div class="row" style="margin-top:8px"><span class="chip amber">⭐ ${xp} XP</span><span class="chip">${lv.icon} ${lv.name}</span></div>
            </div>
          </div>
          <div style="margin-top:18px">
            <div class="row between small" style="font-weight:800"><span>${t('rep.progressLbl')}</span><span>${prog}%</span></div>
            <div class="bar" style="margin-top:6px"><span style="width:${prog}%"></span></div>
          </div>
          <div class="grid" style="margin-top:20px;gap:10px">
            <button class="btn btn-primary" id="btn-send">${t('rep.send')}</button>
            <div class="row" style="gap:10px">
              <button class="btn btn-ghost" id="btn-dl" style="flex:1">${t('rep.download')}</button>
              <button class="btn btn-ghost" id="btn-print" style="flex:1">${t('rep.print')}</button>
            </div>
            <div class="row no-print" style="gap:10px">
              <button class="btn btn-soft btn-sm" id="btn-edit" style="flex:1">${t('rep.edit')}</button>
              <button class="btn btn-soft btn-sm" id="btn-reset" style="flex:1">${t('rep.switch')}</button>
            </div>
          </div>
        </div>
        <div class="card pad-lg">
          <h3>${t('rep.byActivity')}</h3>
          <table class="score-table">
            <thead><tr><th>${t('rep.activity')}</th><th style="text-align:right">${t('rep.result')}</th></tr></thead>
            <tbody>${MODULES.map(m => { const st = moduleStatus(m.id); return `<tr><td>${m.icon} ${m.title}</td><td>${st.done ? '✅ ' : ''}${st.label}</td></tr>`; }).join('')}</tbody>
          </table>
        </div>
      </div>
      <div class="section-head"><h2>${t('rep.badgesHead', { n: state.badges.length, t: BADGES.length })}</h2></div>
      <div class="badges">${badgeGrid()}</div>`;
    el.querySelector('#btn-send').addEventListener('click', e => sendToTeacher(e.currentTarget));
    el.querySelector('#btn-dl').addEventListener('click', downloadCSV);
    el.querySelector('#btn-print').addEventListener('click', () => window.print());
    el.querySelector('#btn-edit').addEventListener('click', () => showIdentity(false));
    el.querySelector('#btn-reset').addEventListener('click', resetStudent);
  }

  /* ---------------- START ---------------- */
  function start() {
    route('/', homePage);
    route('/games', el => hubPage(el, 'games', t('hub.games'), '🎮', t('hub.gamesDesc')));
    route('/latihan', el => hubPage(el, 'latihan', t('hub.practice'), '📝', t('hub.practiceDesc')));
    route('/rapor', raporPage);

    document.getElementById('sound-btn').addEventListener('click', () => {
      state.sound = !state.sound; save(); renderHeader();
      if (state.sound) sfx('correct');
      toast(state.sound ? t('sound.on') : t('sound.off'), state.sound ? '🔊' : '🔇', 1500);
    });
    document.querySelectorAll('#lang-toggle button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
    window.addEventListener('hashchange', () => resolve());
    window.addEventListener('beforeunload', e => {
      if (guard && guard()) { e.preventDefault(); e.returnValue = ''; }
    });
    if ('speechSynthesis' in window) {
      pickVoice();
      if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
      else window.speechSynthesis.onvoiceschanged = pickVoice;
    }
    resolve();
    if (!state.student) showIdentity(true);
  }

  return {
    get state() { return state; },
    get lang() { return lang; },
    D, MODULES, BADGES, LETTERS,
    start, route, commit, save, setGuard, t, L,
    esc, shuffle, toast, sfx, speak, confetti, stars, ring, pageHead,
    moduleById: id => MODULES.find(m => m.id === id),
    totalHotspots
  };
})();
