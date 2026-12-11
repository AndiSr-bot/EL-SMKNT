/* =====================================================================
   PRACTICE QUESTIONS
   - TP Practice & Final Quiz : one question per screen, instant explanation
   - TKA Simulation           : exam mode (timer, question grid, "not sure" flag)
   ===================================================================== */
(function () {
  const { D, esc, sfx, confetti, toast, LETTERS, t, tr, trUI, trData } = App;

  function message(score) {
    if (score === 100) return [t('q.msg100'), t('q.sub100')];
    if (score >= 80) return [t('q.msg80'), t('q.sub80')];
    if (score >= 60) return [t('q.msg60'), t('q.sub60')];
    return [t('q.msgLow'), t('q.subLow')];
  }

  function saveResult(key, score) {
    const q = App.state.quiz[key];
    const isBest = score > q.best;
    q.best = Math.max(q.best, score);
    q.last = score;
    q.attempts++;
    App.commit();
    return isBest;
  }

  function reviewList(questions, answers, stimuli) {
    return questions.map((q, i) => {
      const a = answers[i];
      const ok = a === q.answer;
      return `
        <div class="review-item ${ok ? 'ok' : 'no'}">
          <div class="r-head"><span class="chip gray">${t('q.question')} ${i + 1} • ${esc(q.label || '')}</span><span class="chip ${ok ? 'green' : 'pink'}">${ok ? '✓ ' + t('correct') : '✗ ' + t('wrong')}</span></div>
          ${stimuli && q.stimulus ? `<div class="small muted">${t('q.text')} ${esc(stimuli[q.stimulus].title)}</div>` : ''}
          <div style="font-weight:800;margin:4px 0 6px">${esc(q.question)}</div>
          <div class="ans">${t('q.yours')} <b>${a != null ? `${LETTERS[a]}. ${esc(q.options[a])}` : t('q.none')}</b></div>
          ${ok ? '' : `<div class="ans" style="color:#047857">${t('q.right')} <b>${LETTERS[q.answer]}. ${esc(q.options[q.answer])}</b></div>`}
          <div class="exp">💬 <b>${t('q.expl')}</b> ${esc(q.explanation)}</div>
        </div>`;
    }).join('');
  }

  function intro(el, key, quiz, rules, rulesTr, onStart) {
    const mod = App.moduleById(key);
    const rec = App.state.quiz[key];
    el.innerHTML = `
      ${App.pageHead(mod, quiz.subtitle, trData(quiz.subtitle))}
      <div class="card pad-lg lesson" style="max-width:720px">
        <div class="row" style="gap:20px;align-items:center">
          <div style="font-size:4rem;line-height:1">${quiz.icon}</div>
          <div style="flex:1;min-width:220px">
            <h2 style="margin:0 0 6px">${esc(quiz.title)}</h2>
            <div class="row"><span class="chip">${t('q.count', { n: quiz.questions.length })}</span>${rec.attempts ? `<span class="chip green">${t('q.best', { n: rec.best })}</span><span class="chip gray">${t('q.taken', { n: rec.attempts })}</span>` : `<span class="chip amber">${t('q.notTaken')}</span>`}</div>
          </div>
        </div>
        <ul style="margin:20px 0 10px;padding-left:20px;display:grid;gap:6px">${rules.map(r => `<li>${r}</li>`).join('')}</ul>
        <div style="margin-bottom:20px">${tr(...rulesTr.map(r => r && `• ${r}`))}</div>
        <button class="btn btn-primary btn-block" id="start">${rec.attempts ? t('q.retry') : t('q.start')}</button>
      </div>`;
    el.querySelector('#start').addEventListener('click', () => { sfx('click'); onStart(); });
  }

  /* ------------------------------------------------------------------
     PRACTICE MODE (one at a time + instant explanation)
     ------------------------------------------------------------------ */
  function practice(key) {
    return function (el) {
      const quiz = D.quizzes[key];
      const mod = App.moduleById(key);

      function begin() {
        const qs = quiz.questions;
        const answers = [];
        let i = 0, streak = 0;

        function show() {
          const q = qs[i];
          el.innerHTML = `
            ${App.pageHead(mod, quiz.subtitle, trData(quiz.subtitle))}
            <div class="card pad-lg lesson" style="max-width:820px">
              <div class="quiz-top">
                <span class="quiz-count">${t('q.question')} ${i + 1}/${qs.length}</span>
                <div class="bar"><span style="width:${i / qs.length * 100}%"></span></div>
                ${streak >= 2 ? `<span class="streak">${t('q.streak', { n: streak })}</span>` : ''}
              </div>
              <span class="chip">${esc(q.label || '')}</span>
              ${q.passage ? `<div class="passage" style="margin-top:12px"><div class="p-title">📄 ${esc(q.passageTitle || t('q.read'))}</div>${esc(q.passage)}</div>` : ''}
              <div class="q-text">${esc(q.question)} ${tr(trData(q.question))}</div>
              <div class="options">${q.options.map((o, j) => `<button class="option" data-j="${j}"><span class="letter">${LETTERS[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>
              <div id="fb"></div>
            </div>`;
          el.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => answer(+b.dataset.j)));
        }

        function answer(j) {
          const q = qs[i];
          answers[i] = j;
          const ok = j === q.answer;
          streak = ok ? streak + 1 : 0;
          sfx(ok ? 'correct' : 'wrong');
          el.querySelectorAll('.option').forEach((b, k) => {
            b.disabled = true;
            if (k === q.answer) b.classList.add('correct');
            else if (k === j) b.classList.add('wrong');
            else b.classList.add('dim');
          });
          const cheers = t('q.cheers').split('|');
          el.querySelector('#fb').innerHTML = `
            <div class="feedback ${ok ? 'ok' : 'no'}"><strong>${ok ? cheers[Math.floor(Math.random() * cheers.length)] : t('q.notQuite')}</strong>${esc(q.explanation)}</div>
            <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn-primary" id="next">${i < qs.length - 1 ? t('q.next') : t('q.seeScore')}</button></div>`;
          const nb = el.querySelector('#next');
          nb.focus({ preventScroll: true });
          nb.addEventListener('click', () => { i++; if (i < qs.length) { show(); window.scrollTo({ top: 0, behavior: 'smooth' }); } else finish(); });
        }

        function finish() {
          const correct = qs.filter((q, k) => answers[k] === q.answer).length;
          const score = Math.round(correct / qs.length * 100);
          const isBest = saveResult(key, score);
          const [title, sub] = message(score);
          if (score >= 80) { confetti(); sfx('win'); }
          el.innerHTML = `
            ${App.pageHead(mod, quiz.subtitle, trData(quiz.subtitle))}
            <div class="card pad-lg result-hero lesson">
              ${App.ring(score, score, t('q.score'), 150, score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--amber)' : 'var(--red)')}
              ${App.stars(score >= 90 ? 3 : score >= 60 ? 2 : 1)}
              <h2>${title}</h2>
              <p class="muted" style="max-width:480px">${sub}</p>
              <div class="row" style="justify-content:center"><span class="chip green">${t('q.correctN', { n: correct })}</span><span class="chip pink">${t('q.wrongN', { n: qs.length - correct })}</span>${isBest ? `<span class="chip amber">${t('q.record')}</span>` : ''}</div>
              <div class="row" style="justify-content:center;margin-top:6px">
                <button class="btn btn-ghost" id="again">${t('tryAgain')}</button>
                <a class="btn btn-primary" href="#/latihan">${t('q.more')}</a>
              </div>
            </div>
            <div class="section-head"><h2>${t('q.explanations')}</h2></div>
            <div class="stack">${reviewList(qs, answers)}</div>`;
          el.querySelector('#again').addEventListener('click', begin);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        show();
      }

      const ruleKeys = ['q.rule1', 'q.rule2', 'q.rule3', 'q.rule4'];
      intro(el, key, quiz, ruleKeys.map(k => t(k)), ruleKeys.map(k => trUI(k)), begin);
    };
  }

  /* ------------------------------------------------------------------
     LET'S CREATE YOUR OWN DESCRIPTIVE TEXT (writing practice)
     Step 1: choose a picture. Step 2: write a text about it.
     ------------------------------------------------------------------ */
  App.route('/latihan/tulis', function (el) {
    const S = App.state;
    const W = D.writing;
    const mod = App.moduleById('tulis');
    const ADJ = new Set(W.adjectives.map(a => a.toLowerCase()));
    const VERB = /^(is|are|am|has|have|looks?|consists?|stands?|sells?|holds?|hangs?|provides?|contains?|keeps?|sits?|displays?|helps?|uses?|lies|lie|faces?)$/i;
    let saveTimer = null;
    let pendingSave = null; // saves the draft that is still waiting to be saved

    const words = text => text.trim().split(/\s+/).filter(Boolean);
    const tokens = text => (text.toLowerCase().match(/[a-z]+(?:-[a-z]+)*/g) || []);

    function analyse(place, text) {
      const tk = tokens(text);
      const adjs = new Set(tk.filter(w => ADJ.has(w)));
      return {
        words: words(text).length,
        ident: tk.some(w => place.keywords.includes(w)),
        adjCount: adjs.size,
        verb: tk.some(w => VERB.test(w))
      };
    }

    /* The student's text with adjectives (yellow) and Simple Present verbs (green) highlighted */
    function highlight(text) {
      return esc(text).replace(/[A-Za-z]+(?:-[A-Za-z]+)*/g, w =>
        ADJ.has(w.toLowerCase()) ? `<span class="w-adj">${w}</span>` : VERB.test(w) ? `<span class="w-verb">${w}</span>` : w
      ).replace(/\n/g, '<br>');
    }

    /* ---- Step 1: choose the place ---- */
    function choose() {
      el.innerHTML = `
        ${App.pageHead(mod, t('tulis.sub'), trUI('tulis.sub'))}
        <div class="card pad-lg lesson">
          <h2 style="margin:0 0 4px">${t('tulis.choose')}</h2>
          <p class="muted" style="margin:0 0 6px">${t('tulis.chooseSub')} ${tr(
            `<b>${trUI('tulis.choose')}</b>`, trUI('tulis.chooseSub'),
            ...W.places.map(p => trData(p.name) && `• ${esc(p.name)} = ${trData(p.name)}`)
          )}</p>
          <div class="place-grid" style="margin-top:16px">
            ${W.places.map(p => {
              const st = S.tulis.done && S.tulis.place === p.key ? `<span class="chip green">✓ ${t('card.done')}</span>`
                : (S.tulis.drafts[p.key] || '').trim() ? `<span class="chip amber">${t('status.draft')}</span>` : '';
              return `<button class="place-card" data-k="${p.key}">${window.SCENES[p.scene]}<span class="pc-name">${p.icon} ${esc(p.name)}</span>${st ? `<span class="pc-status">${st}</span>` : ''}</button>`;
            }).join('')}
          </div>
        </div>`;
      el.querySelectorAll('.place-card').forEach(b => b.addEventListener('click', () => { sfx('click'); write(W.places.find(p => p.key === b.dataset.k)); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    }

    /* ---- Step 2: write the text ---- */
    function write(place) {
      const starter = `The ${place.name} at our school is ...`;
      el.innerHTML = `
        ${App.pageHead(mod, t('tulis.sub'), trUI('tulis.sub'))}
        <button class="btn btn-ghost btn-sm" id="change" style="margin-bottom:14px">${t('tulis.change')}</button>
        <div class="write-layout lesson">
          <div>
            <div class="det-scene">${window.SCENES[place.scene]}</div>
            <p class="center" style="margin:10px 0 4px"><b>${place.icon} ${esc(place.name)}</b></p>
            <p class="center small muted" style="margin:0">${t('tulis.look')} ${tr(trData(place.name) && `<b>${trData(place.name)}</b>`, trUI('tulis.look'))}</p>
            <div class="card" style="margin-top:14px">
              <h4 style="margin:0">${t('tulis.bank')}</h4>
              <p class="small muted" style="margin:2px 0 10px">${t('tulis.bankSub')} ${tr(
                trUI('tulis.bankSub'),
                ...place.wordBank.map(w => trData(w) && `• ${esc(w)} = ${trData(w)}`)
              )}</p>
              <div class="word-bank">${place.wordBank.map(w => `<button type="button" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
            </div>
          </div>
          <div class="card pad-lg">
            <div class="feedback info" style="margin:0 0 14px"><strong>${t('tulis.tipTitle')}</strong>${t('tulis.tip', { starter: esc(starter) })} ${tr(`<b>${trUI('tulis.tipTitle')}</b>`, trUI('tulis.tip', { starter: esc(starter) }))}</div>
            <h3 style="margin:0 0 8px">${t('tulis.writeTitle')} ${tr(`<b>${trUI('tulis.writeTitle')}</b>`, trUI('tulis.placeholder'))}</h3>
            <textarea class="write-area" id="text" placeholder="${t('tulis.placeholder')}" spellcheck="true" aria-label="${t('tulis.writeTitle')}">${esc(S.tulis.drafts[place.key] || '')}</textarea>
            <div class="row between small muted" style="margin-top:6px"><span id="count"></span><span id="saved" style="opacity:0;transition:opacity .3s">${t('tulis.saved')}</span></div>
            <h4 style="margin:16px 0 8px">${t('tulis.checkTitle')}</h4>
            <ul class="checklist" id="checklist"></ul>
            <div>${tr(`<b>${trUI('tulis.checkTitle')}</b>`, ...['tulis.c1', 'tulis.c2', 'tulis.c3', 'tulis.c4'].map(k => trUI(k, { min: W.minWords }) && `• ${trUI(k, { min: W.minWords })}`))}</div>
            <div class="row" style="margin-top:16px">
              <button class="btn btn-ghost" id="listen">${t('listen')}</button>
              <button class="btn btn-primary" id="finish" style="flex:1"></button>
            </div>
          </div>
        </div>`;

      const ta = el.querySelector('#text');
      const finishBtn = el.querySelector('#finish');

      function update() {
        const a = analyse(place, ta.value);
        const ok = a.words >= W.minWords;
        el.querySelector('#count').textContent = t('tulis.words', { n: a.words });
        const items = [
          [a.ident, t('tulis.c1')],
          [a.adjCount >= 3, t('tulis.c2', { n: a.adjCount })],
          [a.verb, t('tulis.c3')],
          [ok, t('tulis.c4', { n: a.words, min: W.minWords })]
        ];
        el.querySelector('#checklist').innerHTML = items.map(([done, txt]) => `<li class="${done ? 'done' : ''}"><span class="tick">${done ? '✓' : ''}</span>${txt}</li>`).join('');
        finishBtn.disabled = !ok;
        finishBtn.textContent = ok ? t('tulis.finish') : t('tulis.needWords', { min: W.minWords });
        return a;
      }

      function saveDraft() {
        clearTimeout(saveTimer);
        pendingSave = null;
        S.tulis.drafts[place.key] = ta.value;
        if (S.tulis.done && S.tulis.place === place.key) S.tulis.words = words(ta.value).length;
        App.save();
        const sv = el.querySelector('#saved');
        if (sv) { sv.style.opacity = 1; setTimeout(() => { sv.style.opacity = 0; }, 1200); }
      }

      ta.addEventListener('input', () => {
        update();
        clearTimeout(saveTimer);
        pendingSave = saveDraft;
        saveTimer = setTimeout(saveDraft, 600);
      });

      el.querySelectorAll('.word-bank button').forEach(b => b.addEventListener('click', () => {
        const w = b.dataset.w;
        const start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
        const end = ta.selectionEnd != null ? ta.selectionEnd : start;
        const before = ta.value.slice(0, start), after = ta.value.slice(end);
        const ins = (before && !/\s$/.test(before) ? ' ' : '') + w + (after && /^\s/.test(after) ? '' : ' ');
        ta.value = before + ins + after;
        const pos = before.length + ins.length;
        ta.focus();
        ta.setSelectionRange(pos, pos);
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        sfx('click');
        ta.dispatchEvent(new Event('input'));
      }));

      el.querySelector('#listen').addEventListener('click', () => { if (ta.value.trim()) App.speak(ta.value); });
      el.querySelector('#change').addEventListener('click', () => { saveDraft(); sfx('click'); choose(); });
      finishBtn.addEventListener('click', () => {
        saveDraft();
        const a = update();
        if (a.words < W.minWords) return;
        S.tulis.done = true;
        S.tulis.place = place.key;
        S.tulis.words = a.words;
        App.commit();
        confetti(); sfx('win');
        done(place, a);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      update();
    }

    /* ---- Step 3: celebrate and show the finished text ---- */
    function done(place, a) {
      const text = S.tulis.drafts[place.key] || '';
      el.innerHTML = `
        ${App.pageHead(mod, t('tulis.sub'), trUI('tulis.sub'))}
        <div class="card pad-lg lesson">
          <div class="result-hero">
            <div style="font-size:4rem;line-height:1">✍️</div>
            <h2 style="margin:0">${t('tulis.doneTitle')}</h2>
            <p class="muted" style="margin:0">${t('tulis.doneSub', { n: a.words, place: esc(place.name) })}</p>
            <div class="row" style="justify-content:center">
              <span class="chip ${a.adjCount >= 3 ? 'green' : 'gray'}">🎨 ${a.adjCount} ${t('les.tAdj').toLowerCase()}</span>
              <span class="chip ${a.verb ? 'green' : 'gray'}">⏱️ ${t('les.tVerb')} ${a.verb ? '✓' : '—'}</span>
              <span class="chip sky">📝 ${t('tulis.words', { n: a.words })}</span>
            </div>
          </div>
          <div class="grid grid-2" style="margin-top:20px;align-items:start">
            <div class="det-scene">${window.SCENES[place.scene]}</div>
            <div class="analyzer show-adj show-verb">
              <div class="row between"><h3 style="margin:0">${place.icon} ${esc(place.name)}</h3><button class="btn btn-soft btn-sm" id="listen">${t('listen')}</button></div>
              <p class="model-text" style="margin:10px 0 0">${highlight(text)}</p>
              <div class="legend" style="margin-top:12px"><span style="--c:#fde68a">${t('les.lAdj')}</span><span style="--c:#a7f3d0">${t('les.lVerb')}</span></div>
            </div>
          </div>
          <p class="small muted center" style="margin:18px 0 0">${t('tulis.doneNote')} ${tr(trUI('tulis.doneNote'))}</p>
          <div class="row" style="justify-content:center;margin-top:16px">
            <button class="btn btn-ghost" id="edit">${t('tulis.edit')}</button>
            <button class="btn btn-ghost" id="another">${t('tulis.another')}</button>
            <a class="btn btn-primary" href="#/latihan/tp">${t('q.more')}</a>
          </div>
        </div>`;
      el.querySelector('#listen').addEventListener('click', () => App.speak(text));
      el.querySelector('#edit').addEventListener('click', () => { sfx('click'); write(place); });
      el.querySelector('#another').addEventListener('click', () => { sfx('click'); choose(); });
    }

    choose();
    return () => { if (pendingSave) pendingSave(); };
  });

  App.route('/latihan/tp', practice('tp'));
  App.route('/latihan/kuis', practice('kuis'));

  /* ------------------------------------------------------------------
     EXAM MODE: TKA SIMULATION
     ------------------------------------------------------------------ */
  App.route('/latihan/tka', function (el) {
    const quiz = D.quizzes.tka;
    const mod = App.moduleById('tka');
    const qs = quiz.questions;
    const minutes = D.settings.tkaMinutes || 20;
    let timer = null;

    function begin() {
      const answers = Array(qs.length).fill(null);
      const doubt = Array(qs.length).fill(false);
      let cur = 0, left = minutes * 60, finished = false;

      App.setGuard(() => finished ? null : t('tka.leave'));

      el.innerHTML = `
        <div class="exam-bar">
          <div><span class="eyebrow">🏆 ${esc(quiz.title)}</span><div class="exam-title">${t('tka.bar')} • <span id="pos">${t('tka.qOf', { n: 1, t: qs.length })}</span></div></div>
          <div class="timer" id="timer">⏱️ --:--</div>
        </div>
        <div class="exam">
          <div class="card pad-lg" id="qbox"></div>
          <div class="exam-side">
            <div class="card">
              <h3 style="margin-bottom:10px">${t('tka.grid')}</h3>
              <div class="num-grid" id="nums"></div>
              <div class="exam-legend">
                <span style="--c:var(--green)">${t('tka.answered')}</span>
                <span style="--c:var(--amber)">${t('tka.unsure')}</span>
                <span style="--c:#fff;--b:var(--line)">${t('tka.empty')}</span>
              </div>
              <button class="btn btn-pink btn-block" id="submit" style="margin-top:16px">${t('tka.submit')}</button>
            </div>
          </div>
        </div>`;

      const qbox = el.querySelector('#qbox');
      const nums = el.querySelector('#nums');
      el.querySelector('#submit').addEventListener('click', confirmSubmit);

      function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
      function tick() {
        const tm = el.querySelector('#timer');
        if (!tm) return;
        tm.textContent = '⏱️ ' + fmt(left);
        tm.classList.toggle('warn', left <= 60);
        if (left <= 0) { clearInterval(timer); toast(t('tka.timeUp'), '⏰', 4000); finish(); }
        left--;
      }
      tick();
      timer = setInterval(tick, 1000);

      function renderNums() {
        nums.innerHTML = qs.map((_, i) => `<button data-i="${i}" class="${doubt[i] ? 'doubt' : answers[i] != null ? 'answered' : ''} ${i === cur ? 'current' : ''}" aria-label="${t('q.question')} ${i + 1}">${i + 1}</button>`).join('');
        nums.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { cur = +b.dataset.i; sfx('click'); render(); }));
      }

      function render() {
        const q = qs[cur];
        const st = quiz.stimuli[q.stimulus];
        qbox.innerHTML = `
          <div class="row between" style="margin-bottom:12px"><span class="chip">${t('tka.qOfLong', { n: cur + 1, t: qs.length })}</span><span class="chip gray">${esc(q.label)}</span></div>
          <div class="exam-q ${st ? 'has-stim' : ''}">
            ${st ? `<div class="passage"><div class="p-title">📄 ${esc(st.title)}</div>${st.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
            <div>
              <div class="q-text" style="margin-top:0">${esc(q.question)}</div>
              <div class="options">${q.options.map((o, j) => `<button class="option ${answers[cur] === j ? 'selected' : ''}" data-j="${j}"><span class="letter">${LETTERS[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>
            </div>
          </div>
          <div class="row between" style="margin-top:20px">
            <button class="btn btn-ghost" id="prev" ${cur === 0 ? 'disabled' : ''}>${t('tka.prev')}</button>
            <label class="doubt-toggle ${doubt[cur] ? 'on' : ''}"><input type="checkbox" id="doubt" ${doubt[cur] ? 'checked' : ''}> ${t('tka.unsure')}</label>
            <button class="btn btn-primary" id="nextq">${cur === qs.length - 1 ? t('tka.finish') : t('tka.next')}</button>
          </div>`;
        qbox.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => {
          answers[cur] = +b.dataset.j; sfx('click');
          qbox.querySelectorAll('.option').forEach(x => x.classList.toggle('selected', x === b));
          renderNums();
        }));
        qbox.querySelector('#prev').addEventListener('click', () => { cur--; render(); });
        qbox.querySelector('#nextq').addEventListener('click', () => { if (cur === qs.length - 1) confirmSubmit(); else { cur++; render(); } });
        qbox.querySelector('#doubt').addEventListener('change', e => { doubt[cur] = e.target.checked; render(); });
        renderNums();
        el.querySelector('#pos').textContent = t('tka.qOf', { n: cur + 1, t: qs.length });
        const bar = el.querySelector('.exam-bar');
        const top = qbox.getBoundingClientRect().top + scrollY - bar.offsetHeight - 70;
        if (scrollY > top + 10) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }

      function confirmSubmit() {
        if (finished || document.querySelector('.modal-back')) return;
        const empty = answers.filter(a => a == null).length;
        const unsure = doubt.filter(Boolean).length;
        const back = document.createElement('div');
        back.className = 'modal-back';
        back.innerHTML = `
          <div class="modal" role="dialog" aria-modal="true">
            <div class="modal-head"><div class="m-emoji">📝</div><h2>${t('tka.confirmTitle')}</h2><p>${t('tka.confirmSub')} ${tr(trUI('tka.confirmSub'))}</p></div>
            <div class="modal-body">
              <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:10px;text-align:center">
                <div class="stat" style="justify-content:center;flex-direction:column">${qs.length - empty}<small>${t('tka.cAnswered')}</small></div>
                <div class="stat" style="justify-content:center;flex-direction:column">${empty}<small>${t('tka.cEmpty')}</small></div>
                <div class="stat" style="justify-content:center;flex-direction:column">${unsure}<small>${t('tka.cUnsure')}</small></div>
              </div>
              ${empty ? `<div class="feedback info"><strong>${t('tka.emptyWarn', { n: empty })}</strong>${t('tka.emptyWarnSub')} ${tr(`<b>${trUI('tka.emptyWarn', { n: empty })}</b>`, trUI('tka.emptyWarnSub'))}</div>` : ''}
              <div class="row" style="margin-top:16px">
                <button class="btn btn-ghost" id="no" style="flex:1">${t('tka.checkAgain')}</button>
                <button class="btn btn-pink" id="yes" style="flex:1">${t('tka.yes')}</button>
              </div>
            </div>
          </div>`;
        document.body.appendChild(back);
        back.querySelector('#no').addEventListener('click', () => back.remove());
        back.querySelector('#yes').addEventListener('click', () => { back.remove(); finish(); });
      }

      function finish() {
        if (finished) return;
        finished = true;
        clearInterval(timer);
        App.setGuard(null);
        const used = minutes * 60 - Math.max(0, left);
        const correct = qs.filter((q, k) => answers[k] === q.answer).length;
        const score = Math.round(correct / qs.length * 100);
        const isBest = saveResult('tka', score);
        const [title, sub] = message(score);
        if (score >= 80) { confetti(); sfx('win'); }

        const comp = {};
        qs.forEach((q, k) => {
          const lbl = q.label;
          comp[lbl] = comp[lbl] || { ok: 0, n: 0 };
          comp[lbl].n++;
          if (answers[k] === q.answer) comp[lbl].ok++;
        });

        el.innerHTML = `
          ${App.pageHead(mod, quiz.subtitle, trData(quiz.subtitle))}
          <div class="grid grid-2">
            <div class="card pad-lg result-hero lesson">
              ${App.ring(score, score, t('tka.score'), 150, score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--amber)' : 'var(--red)')}
              <h2>${title}</h2>
              <p class="muted">${sub}</p>
              <div class="row" style="justify-content:center"><span class="chip green">${t('q.correctN', { n: correct })}</span><span class="chip pink">${t('q.wrongN', { n: qs.length - correct })}</span><span class="chip sky">${t('tka.time', { m: Math.floor(used / 60), s: used % 60 })}</span>${isBest ? `<span class="chip amber">${t('q.record')}</span>` : ''}</div>
              <div class="row" style="justify-content:center;margin-top:6px">
                <button class="btn btn-ghost" id="again">${t('tka.retake')}</button>
                <a class="btn btn-primary" href="#/rapor">${t('tka.seeReport')}</a>
              </div>
            </div>
            <div class="card pad-lg">
              <h3>${t('tka.skills')}</h3>
              <p class="small muted">${t('tka.skillsSub')}</p>
              <div class="stack">${Object.entries(comp).map(([k, v]) => `
                <div><div class="row between small" style="font-weight:800"><span>${esc(k)}</span><span>${v.ok}/${v.n}</span></div>
                <div class="bar ${v.ok === v.n ? 'green' : ''}" style="margin-top:4px"><span style="width:${v.ok / v.n * 100}%"></span></div></div>`).join('')}</div>
            </div>
          </div>
          <div class="section-head"><h2>${t('q.explanations')}</h2></div>
          <div class="stack">${reviewList(qs, answers, quiz.stimuli)}</div>`;
        el.querySelector('#again').addEventListener('click', () => { sfx('click'); begin(); });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      render();
    }

    const ruleKeys = ['tka.rule1', 'tka.rule2', 'tka.rule3', 'tka.rule4', 'tka.rule5'];
    intro(el, 'tka', quiz, ruleKeys.map(k => t(k, { m: minutes })), ruleKeys.map(k => trUI(k, { m: minutes })), begin);

    return () => { clearInterval(timer); App.setGuard(null); };
  });
})();
