/* =====================================================================
   LESSON & EXAMPLES PAGE
   ===================================================================== */
(function () {
  const { D, esc, sfx, speak, confetti, LETTERS, t, tr, trUI, trData } = App;
  const M = D.materi;

  const STEPS = ['def', 'fungsi', 'struktur', 'kaidah', 'bedah', 'cek'];
  const stepLabel = k => t(`les.step.${k}`);

  function markup(text) {
    return esc(text)
      .replace(/\{a\|([^}]+)\}/g, '<span class="w-adj">$1</span>')
      .replace(/\{v\|([^}]+)\}/g, '<span class="w-verb">$1</span>');
  }
  const plain = text => text.replace(/\{[av]\|([^}]+)\}/g, '$1');

  App.route('/materi', function (el) {
    const S = App.state;
    const mod = App.moduleById('materi');
    let step = Math.min(S.materi.seen.length, 4);
    if (S.materi.check.done) step = 0;
    let sampleIdx = 0;
    const view = { adj: false, verb: false, struct: true };

    el.innerHTML = `
      ${App.pageHead(mod, t('les.sub'), trUI('les.sub'))}
      <div class="stepper" id="stepper" role="tablist"></div>
      <div id="lesson"></div>
      <div class="row between" style="margin-top:16px">
        <button class="btn btn-ghost" id="prev">${t('les.prev')}</button>
        <button class="btn btn-primary" id="next">${t('les.next')}</button>
      </div>`;

    const stepper = el.querySelector('#stepper');
    const lesson = el.querySelector('#lesson');
    const prevBtn = el.querySelector('#prev');
    const nextBtn = el.querySelector('#next');

    function markSeen(i) {
      if (i < 5 && !S.materi.seen.includes(i)) {
        S.materi.seen.push(i);
        App.commit();
      }
    }

    function renderStepper() {
      stepper.innerHTML = STEPS.map((k, i) => {
        const seen = i < 5 ? S.materi.seen.includes(i) : S.materi.check.done;
        return `<button role="tab" data-i="${i}" class="${i === step ? 'active' : ''} ${seen ? 'seen' : ''}"><span class="n">${seen ? '✓' : i + 1}</span>${stepLabel(k)}</button>`;
      }).join('');
      stepper.querySelectorAll('button').forEach(b => b.addEventListener('click', () => go(+b.dataset.i)));
      const active = stepper.querySelector('.active');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }

    function go(i) {
      step = Math.max(0, Math.min(STEPS.length - 1, i));
      sfx('click');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const eyebrow = i => `<span class="eyebrow">${t('les.eyebrow', { n: i + 1, name: stepLabel(STEPS[i]) })}</span>`;
    const listenBtn = text => `<button class="btn btn-soft btn-sm" data-speak="${esc(text)}">${t('listen')}</button>`;

    function render(quiet) {
      markSeen(step);
      if (!quiet) renderStepper();
      prevBtn.disabled = step === 0;
      nextBtn.classList.toggle('hidden', step === STEPS.length - 1);
      nextBtn.textContent = step === STEPS.length - 2 ? t('les.toCheck') : t('les.next');
      const k = STEPS[step];
      let html = '';

      if (k === 'def') {
        html = `
          <div class="card pad-lg lesson">
            ${eyebrow(0)}
            <h2 style="margin-top:10px">${t('les.defTitle')} ${tr(trUI('les.defTitle'))}</h2>
            <div class="big-quote">${esc(M.definition)} ${tr(trData(M.definition))}</div>
            <div class="row" style="margin-top:12px">${listenBtn(M.definition)}</div>
            <div class="grid grid-3" style="margin-top:20px">
              ${[['🧑‍🏫', 'Person', 'My English teacher'], ['🏫', 'Place', 'Our computer lab'], ['📷', 'Thing', 'A digital camera']].map(([i, en, ex]) => `
                <div class="card" style="text-align:center;background:var(--surface-2)">
                  <div style="font-size:2.4rem">${i}</div><b>${en}</b>
                  <div class="small muted" style="margin-top:4px">${t('les.eg')} <i>${ex}</i></div>
                  <div style="margin-top:6px">${tr(trData(en) && trData(ex) ? `<b>${trData(en)}</b> — ${trUI('les.eg')} ${trData(ex)}` : '')}</div>
                </div>`).join('')}
            </div>
            <p class="small muted" style="margin-top:14px">${t('les.focus')} ${tr(trUI('les.focus'))}</p>
          </div>`;
      }

      if (k === 'fungsi') {
        html = `
          <div class="card pad-lg lesson">
            ${eyebrow(1)}
            <h2 style="margin-top:10px">${t('les.whyTitle')} ${tr(trUI('les.whyTitle'))}</h2>
            <div class="big-quote">${esc(M.socialFunction)} ${tr(trData(M.socialFunction))}</div>
            <div class="row" style="margin-top:12px">${listenBtn(M.socialFunction)}</div>
            <div class="feedback info" style="margin-top:18px"><strong>${t('les.rememberTitle')}</strong>${t('les.remember')} ${tr(trUI('les.remember'))}</div>
          </div>`;
      }

      if (k === 'struktur') {
        html = `
          <div class="lesson">
            <div class="card pad-lg" style="margin-bottom:16px">
              ${eyebrow(2)}
              <h2 style="margin-top:10px">${t('les.structTitle')}</h2>
              <p class="muted">${t('les.structSub')} ${tr(`<b>${trUI('les.structTitle')}</b>`, trUI('les.structSub'))}</p>
            </div>
            <div class="grid grid-2">
              ${M.structure.map((s, i) => `
                <div class="struct-card tone-${i === 0 ? 'sky' : 'pink'}">
                  <div class="s-head"><span class="s-ico">${s.icon}</span><div><div class="s-nick">${t('les.part', { n: i + 1 })} • ${esc(s.nick)}</div><h3 style="margin:0">${s.title}</h3></div></div>
                  <p style="margin:10px 0 4px"><b>${esc(s.desc)}</b></p>
                  <div class="s-example">"${esc(s.example)}"</div>
                  <div style="margin-top:10px">${tr(
                    `<b>${trUI('les.part', { n: i + 1 })} • ${trData(s.nick) || esc(s.nick)}: ${trData(s.title) || esc(s.title)}</b>`,
                    trData(s.desc),
                    trData(s.example) && `${trUI('les.eg')} "${trData(s.example)}"`
                  )}</div>
                </div>`).join('')}
            </div>
          </div>`;
      }

      if (k === 'kaidah') {
        html = `
          <div class="lesson">
            <div class="card pad-lg" style="margin-bottom:16px">
              ${eyebrow(3)}
              <h2 style="margin-top:10px">${t('les.featTitle')}</h2>
              <p class="muted" style="margin:0">${t('les.featSub')} ${tr(`<b>${trUI('les.featTitle')}</b>`, trUI('les.featSub'))}</p>
            </div>
            <div class="grid grid-4">
              ${M.features.map((f, i) => `
                <div class="flip-wrap">
                <div class="flip tone-${['purple', 'green', 'amber', 'sky'][i]}" tabindex="0" role="button" aria-label="${esc(f.title)}">
                  <div class="flip-inner">
                    <div class="flip-face flip-front"><div class="f-ico">${f.icon}</div><h3 style="margin:8px 0 4px">${f.title}</h3><div class="small muted">${esc(f.desc)}</div><div class="f-hint">${t('les.tapFlip')}</div></div>
                    <div class="flip-face flip-back"><h3 style="color:#fff;margin:0">${f.title}</h3><div class="small" style="opacity:.85">${t('les.examples')}</div><div class="ex">${f.examples.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
                  </div>
                </div>
                ${tr(
                  `<b>${trData(f.title) || esc(f.title)}</b>`,
                  trData(f.desc),
                  trUI('les.examples'),
                  ...f.examples.map(x => trData(x) && `• ${esc(x)} → ${trData(x)}`)
                )}
                </div>`).join('')}
            </div>
          </div>`;
      }

      if (k === 'bedah') {
        const tx = M.sampleTexts[sampleIdx];
        html = `
          <div class="card pad-lg ${quiet ? '' : 'lesson'}">
            ${eyebrow(4)}
            <h2 style="margin-top:10px">${t('les.breakTitle')}</h2>
            <p class="muted">${t('les.breakSub')} ${tr(`<b>${trUI('les.breakTitle')}</b>`, trUI('les.breakSub'))}</p>
            <div class="tabs-pill" id="samples">${M.sampleTexts.map((s, i) => `<button data-i="${i}" class="${i === sampleIdx ? 'active' : ''}">${s.icon} ${s.label}</button>`).join('')}</div>
            <div class="toggles" style="margin-top:14px">
              <button class="toggle ${view.struct ? 'on' : ''}" data-v="struct"><span class="dot" style="background:linear-gradient(90deg,var(--sky) 50%,var(--pink) 50%)"></span>${t('les.tStruct')}</button>
              <button class="toggle ${view.adj ? 'on' : ''}" data-v="adj"><span class="dot" style="background:#fde68a"></span>${t('les.tAdj')}</button>
              <button class="toggle ${view.verb ? 'on' : ''}" data-v="verb"><span class="dot" style="background:#a7f3d0"></span>${t('les.tVerb')}</button>
            </div>
            <div class="analyzer ${view.struct ? 'show-struct' : ''} ${view.adj ? 'show-adj' : ''} ${view.verb ? 'show-verb' : ''}" style="margin-top:20px">
              <div class="row between"><h3 style="margin:0">${esc(tx.title)} ${tr(trData(tx.title))}</h3>${listenBtn(tx.title + '. ' + plain(tx.ident) + ' ' + plain(tx.desc))}</div>
              <div style="margin-top:16px">
                <div class="text-part ident"><span class="part-tag">IDENTIFICATION</span><p class="model-text" style="margin:0">${markup(tx.ident)} ${tr(trData(plain(tx.ident)))}</p></div>
                <div class="text-part desc"><span class="part-tag">DESCRIPTION</span><p class="model-text" style="margin:0">${markup(tx.desc)} ${tr(trData(plain(tx.desc)))}</p></div>
              </div>
              <div class="legend" style="margin-top:14px">
                <span style="--c:var(--sky)">Identification</span><span style="--c:var(--pink)">Description</span><span style="--c:#fde68a">${t('les.lAdj')}</span><span style="--c:#a7f3d0">${t('les.lVerb')}</span>
              </div>
            </div>
          </div>`;
      }

      if (k === 'cek') {
        html = `<div class="card pad-lg lesson" id="check"></div>`;
      }

      lesson.innerHTML = html;

      lesson.querySelectorAll('[data-speak]').forEach(b => b.addEventListener('click', () => speak(b.dataset.speak)));
      lesson.querySelectorAll('.flip').forEach(f => {
        const flip = () => { f.classList.toggle('flipped'); sfx('flip'); };
        f.addEventListener('click', flip);
        f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      });
      lesson.querySelectorAll('#samples button').forEach(b => b.addEventListener('click', () => { sampleIdx = +b.dataset.i; sfx('click'); render(true); }));
      lesson.querySelectorAll('.toggle').forEach(b => b.addEventListener('click', () => {
        const v = b.dataset.v;
        view[v] = !view[v];
        sfx('click');
        b.classList.toggle('on', view[v]);
        lesson.querySelector('.analyzer').classList.toggle('show-' + v, view[v]);
      }));
      if (k === 'cek') runCheck(lesson.querySelector('#check'));
    }

    function runCheck(box) {
      let i = 0, correct = 0;
      function show() {
        const q = M.check[i];
        box.innerHTML = `
          ${eyebrow(5)}
          <h2 style="margin-top:10px">${t('les.checkTitle')}</h2>
          <p class="muted" style="margin:0">${t('les.checkSub', { t: M.check.length })} ${tr(`<b>${trUI('les.checkTitle')}</b>`, trUI('les.checkSub', { t: M.check.length }))}</p>
          <div class="quiz-top" style="margin-top:14px"><div class="bar"><span style="width:${(i / M.check.length) * 100}%"></span></div><span class="quiz-count">${i + 1}/${M.check.length}</span></div>
          <div class="q-text">${esc(q.question)} ${tr(trData(q.question))}</div>
          <div class="options">${q.options.map((o, j) => `<button class="option" data-j="${j}"><span class="letter">${LETTERS[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>
          <div id="fb"></div>`;
        box.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => answer(+b.dataset.j)));
      }
      function answer(j) {
        const q = M.check[i];
        const ok = j === q.answer;
        if (ok) correct++;
        sfx(ok ? 'correct' : 'wrong');
        box.querySelectorAll('.option').forEach((b, k) => {
          b.disabled = true;
          if (k === q.answer) b.classList.add('correct');
          else if (k === j) b.classList.add('wrong');
          else b.classList.add('dim');
        });
        box.querySelector('#fb').innerHTML = `
          <div class="feedback ${ok ? 'ok' : 'no'}"><strong>${ok ? t('les.ok') : t('les.no')}</strong>${esc(q.explanation)} ${tr(trData(q.explanation))}</div>
          <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn btn-primary" id="go">${i < M.check.length - 1 ? t('les.nextQ') : t('les.seeRes')}</button></div>`;
        box.querySelector('#go').addEventListener('click', () => { i++; if (i < M.check.length) show(); else finish(); });
      }
      function finish() {
        const score = Math.round(correct / M.check.length * 100);
        const first = !S.materi.check.done;
        S.materi.check.done = true;
        S.materi.check.score = Math.max(S.materi.check.score, score);
        App.commit();
        if (score >= 66) { confetti(); App.sfx('win'); }
        box.innerHTML = `
          <div class="result-hero">
            ${App.ring(score, score, t('les.score'), 130, score >= 66 ? 'var(--green)' : 'var(--amber)')}
            <h2>${score === 100 ? t('les.r100') : score >= 66 ? t('les.r66') : t('les.rLow')}</h2>
            <div style="margin-bottom:8px">${tr(trUI(score === 100 ? 'les.r100' : score >= 66 ? 'les.r66' : 'les.rLow'))}</div>
            <p class="muted">${t('les.correctOf', { n: correct, t: M.check.length })}${first ? t('les.marked') : ''}</p>
            <div class="row" style="justify-content:center">
              <button class="btn btn-ghost" id="again">${t('les.again')}</button>
              <a class="btn btn-primary" href="#/games">${t('les.toGames')}</a>
            </div>
          </div>`;
        box.querySelector('#again').addEventListener('click', () => runCheck(box));
        renderStepper();
      }
      show();
    }

    prevBtn.addEventListener('click', () => go(step - 1));
    nextBtn.addEventListener('click', () => go(step + 1));
    render();
  });
})();
