/* =====================================================================
   GAMES: Description Detective, Word Match, Sentence Order
   ===================================================================== */
(function () {
  const { D, esc, sfx, speak, toast, confetti, shuffle, LETTERS, t, tr, trUI } = App;

  /* ===================== 1. DESCRIPTION DETECTIVE ===================== */
  App.route('/games/detektif', function (el) {
    const S = App.state;
    const mod = App.moduleById('detektif');
    const cases = D.detective;
    const max = cases.length * 10;
    let idx = 0, score = 0, answered = false;

    el.innerHTML = `${App.pageHead(mod, t('det.sub'), trUI('det.sub'))}<div id="game"></div>`;
    const game = el.querySelector('#game');

    function show() {
      const c = cases[idx];
      answered = false;
      game.innerHTML = `
        <div class="row between" style="margin-bottom:14px">
          <div class="game-stats"><div class="stat">🕵️ ${t('det.case')} ${idx + 1}<small>/ ${cases.length}</small></div><div class="stat">⭐ ${score}<small>${t('points')}</small></div></div>
          <div class="stat"><small>${t('best')}</small> ${S.detektif.best}/${max}</div>
        </div>
        <div class="bar" style="margin-bottom:16px"><span style="width:${idx / cases.length * 100}%"></span></div>
        <div class="grid grid-2 lesson">
          <div>
            <div class="det-scene">${window.SCENES[c.scene]}<span class="magnifier">${t('det.look')}</span></div>
            <p class="center muted small" style="margin-top:8px"><b>${esc(c.room)}</b></p>
          </div>
          <div class="card">
            <h3>${t('det.q')}</h3>
            <p class="small muted">${t('det.qSub')} ${tr(`<b>${trUI('det.q')}</b>`, trUI('det.qSub'))}</p>
            <div class="options">${c.options.map((o, i) => `<button class="option" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span>${esc(o.text)}</span></button>`).join('')}</div>
            <div id="fb"></div>
          </div>
        </div>`;
      game.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => answer(+b.dataset.i)));
    }

    function answer(i) {
      if (answered) return;
      answered = true;
      const c = cases[idx];
      const ok = c.options[i].correct;
      if (ok) score += 10;
      sfx(ok ? 'correct' : 'wrong');
      game.querySelectorAll('.option').forEach((b, k) => {
        b.disabled = true;
        if (c.options[k].correct) b.classList.add('correct');
        else if (k === i) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      game.querySelector('#fb').innerHTML = `
        <div class="feedback ${ok ? 'ok' : 'no'}"><strong>${ok ? t('det.ok') : t('det.no')}</strong>${esc(c.explanation)}</div>
        <button class="btn btn-primary btn-block" id="next" style="margin-top:12px">${idx < cases.length - 1 ? t('det.next') : t('seeResult')}</button>`;
      game.querySelector('#next').addEventListener('click', () => { idx++; idx < cases.length ? show() : finish(); });
    }

    function finish() {
      const isBest = score > S.detektif.best;
      S.detektif.best = Math.max(S.detektif.best, score);
      S.detektif.done = true;
      App.commit();
      const st = score === max ? 3 : score >= max * .6 ? 2 : 1;
      if (st >= 2) { confetti(); sfx('win'); }
      game.innerHTML = `
        <div class="card pad-lg result-hero lesson">
          <div style="font-size:3.5rem">🕵️</div>
          ${App.stars(st)}
          <h2>${t('det.r' + st)}</h2>
          <p class="muted">${t('det.score', { n: score, t: max })}${isBest ? t('newRecord') : ''}</p>
          <div class="row" style="justify-content:center">
            <button class="btn btn-ghost" id="again">${t('playAgain')}</button>
            <a class="btn btn-primary" href="#/games/kata">${t('nextGame')}</a>
          </div>
        </div>`;
      game.querySelector('#again').addEventListener('click', () => { idx = 0; score = 0; show(); });
    }
    show();
  });

  /* ===================== 2. WORD MATCH =====================
     Students pair every word first. Nothing is marked right or wrong
     until they press "Check answers"; then all results appear at once. */
  App.route('/games/kata', function (el) {
    const S = App.state;
    const mod = App.moduleById('kata');
    const LINK_COLORS = ['#5b47e0', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#a855f7', '#f97316', '#14b8a6'];
    let round = 0, timer = null;

    el.innerHTML = `${App.pageHead(mod, t('kata.sub'), trUI('kata.sub'))}
      <div class="tabs-pill" id="rounds" style="margin-bottom:14px"></div>
      <div id="game"></div>`;
    const game = el.querySelector('#game');

    function renderRounds() {
      el.querySelector('#rounds').innerHTML = D.vocabRounds.map((r, i) => {
        const rec = S.kata[i];
        return `<button data-i="${i}" class="${i === round ? 'active' : ''}">${rec && rec.done ? '⭐'.repeat(rec.stars) + ' ' : ''}${esc(r.title)}</button>`;
      }).join('');
      el.querySelectorAll('#rounds button').forEach(b => b.addEventListener('click', () => { round = +b.dataset.i; sfx('click'); play(); }));
    }

    function play() {
      clearInterval(timer);
      renderRounds();
      const r = D.vocabRounds[round];
      const pairs = r.pairs.map((p, i) => ({ ...p, k: String(i) }));
      const left = shuffle(pairs), right = shuffle(pairs);
      const links = {};      // English key -> meaning key chosen by the student
      const colorOf = {};    // English key -> color slot of that link
      let sel = null, secs = 0, started = false, checked = false;

      game.innerHTML = `
        <div class="card lesson">
          <div class="row between" style="margin-bottom:14px">
            <div><h3 style="margin:0">${esc(r.title)}</h3><span class="small muted">${esc(r.subtitle)}</span></div>
            <div class="game-stats">
              <div class="stat">🔗 <span id="m">0</span><small>/ ${pairs.length} ${t('kata.paired')}</small></div>
              <div class="stat">⏱️ <span id="t">0</span><small>${t('kata.sec')}</small></div>
            </div>
          </div>
          <div class="feedback info" style="margin:0 0 16px" id="hint"><strong>${t('kata.hintTitle')}</strong>${t('kata.hint')} ${tr(`<b>${trUI('kata.hintTitle')}</b>`, trUI('kata.hint'))}</div>
          <div class="match-board">
            <div class="match-col"><h4>${t('kata.words')}</h4>${left.map(p => `<button class="tile en" data-side="en" data-k="${p.k}"><span class="link-no"></span><span class="tile-txt">${esc(p.en)}</span></button>`).join('')}</div>
            <div class="match-col"><h4>${t('kata.meaning')}</h4>${right.map(p => `<button class="tile" data-side="id" data-k="${p.k}"><span class="link-no"></span><span class="tile-txt">${esc(p.id)}</span></button>`).join('')}</div>
          </div>
          <div class="row" style="margin-top:16px;justify-content:flex-end">
            <button class="btn btn-ghost" id="clear">${t('kata.clear')}</button>
            <button class="btn btn-primary" id="check" disabled>${t('kata.check')}</button>
          </div>
          <div id="result"></div>
        </div>`;

      const tiles = [...game.querySelectorAll('.tile')];
      const tileOf = (side, k) => tiles.find(x => x.dataset.side === side && x.dataset.k === k);
      const checkBtn = game.querySelector('#check');
      tiles.forEach(tile => tile.addEventListener('click', () => tap(tile)));
      game.querySelector('#clear').addEventListener('click', () => {
        if (checked) return;
        Object.keys(links).forEach(k => { delete links[k]; delete colorOf[k]; });
        sel = null; sfx('click'); paint();
      });
      checkBtn.addEventListener('click', check);

      function startTimer() {
        if (started) return;
        started = true;
        timer = setInterval(() => { secs++; const te = game.querySelector('#t'); if (te) te.textContent = secs; }, 1000);
      }

      // Which English key is this tile linked to (or null)?
      function linkedEn(tile) {
        if (tile.dataset.side === 'en') return links[tile.dataset.k] != null ? tile.dataset.k : null;
        return Object.keys(links).find(k => links[k] === tile.dataset.k) || null;
      }

      function unlink(enK) { delete links[enK]; delete colorOf[enK]; }

      function freeColor() {
        const used = Object.values(colorOf);
        for (let i = 0; i < LINK_COLORS.length; i++) if (!used.includes(i)) return i;
        return used.length % LINK_COLORS.length;
      }

      function tap(tile) {
        if (checked) return;
        startTimer();
        if (tile.dataset.side === 'en') speak(tile.querySelector('.tile-txt').textContent);
        // Tapping a tile that is already paired undoes that pair so it can be changed
        const existing = linkedEn(tile);
        if (existing != null) unlink(existing);

        if (!sel || sel === tile || sel.dataset.side === tile.dataset.side) {
          sel = sel === tile && existing == null ? null : tile;
          sfx('click');
          paint();
          return;
        }
        const en = sel.dataset.side === 'en' ? sel : tile;
        const id = sel.dataset.side === 'en' ? tile : sel;
        links[en.dataset.k] = id.dataset.k;
        colorOf[en.dataset.k] = freeColor();
        sel = null;
        sfx('flip');
        paint();
      }

      function paint() {
        tiles.forEach(x => {
          x.classList.remove('sel', 'linked');
          x.style.removeProperty('--lc');
          x.querySelector('.link-no').textContent = '';
        });
        Object.keys(links).forEach(enK => {
          const c = colorOf[enK];
          [tileOf('en', enK), tileOf('id', links[enK])].forEach(x => {
            x.classList.add('linked');
            x.style.setProperty('--lc', LINK_COLORS[c]);
            x.querySelector('.link-no').textContent = c + 1;
          });
        });
        if (sel) sel.classList.add('sel');
        const n = Object.keys(links).length;
        game.querySelector('#m').textContent = n;
        checkBtn.disabled = n < pairs.length;
      }

      function check() {
        if (checked || Object.keys(links).length < pairs.length) return;
        checked = true;
        clearInterval(timer);
        let correct = 0;
        tiles.forEach(x => { x.disabled = true; x.classList.remove('sel'); });
        Object.keys(links).forEach(enK => {
          const ok = links[enK] === enK;
          if (ok) correct++;
          [tileOf('en', enK), tileOf('id', links[enK])].forEach(x => x.classList.add(ok ? 'right' : 'wrong'));
        });
        game.querySelector('#hint').remove();
        game.querySelector('#clear').parentElement.remove();

        const total = pairs.length;
        const st = correct === total ? 3 : correct >= total * .75 ? 2 : 1;
        const prev = S.kata[round] || {};
        const best = correct === total ? (prev.best != null ? Math.min(prev.best, secs) : secs) : prev.best;
        S.kata[round] = { done: true, stars: Math.max(prev.stars || 0, st), best };
        App.commit();
        if (st === 3) { confetti(); sfx('win'); } else sfx(st === 2 ? 'correct' : 'wrong');

        const nextRound = round < D.vocabRounds.length - 1;
        const review = left.map(p => {
          const ok = links[p.k] === p.k;
          const chosen = pairs.find(x => x.k === links[p.k]);
          return `
            <div class="review-item ${ok ? 'ok' : 'no'}">
              <div class="r-head"><b>${esc(p.en)}</b><span class="chip ${ok ? 'green' : 'pink'}">${ok ? '✓ ' + t('correct') : '✗ ' + t('wrong')}</span></div>
              <div class="ans">${t('kata.yours')} <b>${esc(chosen.id)}</b></div>
              ${ok ? '' : `<div class="ans" style="color:#047857">${t('kata.right')} <b>${esc(p.id)}</b></div>`}
            </div>`;
        }).join('');

        const box = game.querySelector('#result');
        box.innerHTML = `
          <div class="result-hero lesson" style="margin-top:24px">
            <div style="font-size:3.5rem">🧩</div>
            ${App.stars(st)}
            <h2>${t('kata.r' + st)}</h2>
            <p class="muted">${t('kata.stats', { c: correct, t: total, s: secs })}${correct === total && best === secs ? t('kata.bestTime') : ''}</p>
            <div class="row" style="justify-content:center">
              <button class="btn btn-ghost" id="again">${t('playAgain')}</button>
              ${nextRound ? `<button class="btn btn-primary" id="next">${t('kata.nextRound')}</button>` : `<a class="btn btn-primary" href="#/games/susun">${t('nextGame')}</a>`}
            </div>
          </div>
          <div class="section-head"><h3 style="margin:0">${t('kata.review')}</h3></div>
          <div class="stack">${review}</div>`;
        renderRounds();
        box.querySelector('#again').addEventListener('click', play);
        const n = box.querySelector('#next');
        if (n) n.addEventListener('click', () => { round++; play(); });
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    play();
    return () => clearInterval(timer);
  });

  /* ===================== 3. SENTENCE ORDER ===================== */
  App.route('/games/susun', function (el) {
    const S = App.state;
    const mod = App.moduleById('susun');
    let topic = 0, order = [], checked = false;

    el.innerHTML = `${App.pageHead(mod, t('sus.sub'), trUI('sus.sub'))}
      <div class="tabs-pill" id="topics" style="margin-bottom:14px"></div>
      <div class="card lesson">
        <div class="feedback info" style="margin:0 0 16px"><strong>${t('sus.hintTitle')}</strong>${t('sus.hint')} ${tr(`<b>${trUI('sus.hintTitle')}</b>`, trUI('sus.hint'))}</div>
        <ol class="sort-list" id="list"></ol>
        <div id="fb"></div>
        <div class="row" style="margin-top:16px;justify-content:flex-end">
          <button class="btn btn-ghost" id="shuffle">${t('sus.shuffle')}</button>
          <button class="btn btn-primary" id="check">${t('sus.check')}</button>
        </div>
      </div>`;
    const list = el.querySelector('#list');

    function renderTopics() {
      el.querySelector('#topics').innerHTML = D.arrange.map((a, i) => {
        const best = S.susun[i];
        return `<button data-i="${i}" class="${i === topic ? 'active' : ''}">${a.icon} ${esc(a.title)}${best != null ? ` • ${best}` : ''}</button>`;
      }).join('');
      el.querySelectorAll('#topics button').forEach(b => b.addEventListener('click', () => { topic = +b.dataset.i; sfx('click'); load(); }));
    }

    function load() {
      const n = D.arrange[topic].sentences.length;
      let o = shuffle([...Array(n).keys()]);
      if (o.every((v, i) => v === i)) o = [...o.slice(1), o[0]];
      order = o; checked = false;
      el.querySelector('#fb').innerHTML = '';
      renderTopics(); renderList();
    }

    function renderList() {
      const sents = D.arrange[topic].sentences;
      list.innerHTML = order.map((si, pos) => `
        <li class="sort-item ${checked ? (si === pos ? 'right' : 'wrongpos') : ''}" data-si="${si}">
          <span class="grip" title="${t('sus.drag')}">⠿</span>
          <span class="pos">${pos + 1}</span>
          <span class="txt">${esc(sents[si])}</span>
          <span class="arrows">
            <button data-mv="-1" ${pos === 0 ? 'disabled' : ''} aria-label="${t('sus.up')}">▲</button>
            <button data-mv="1" ${pos === order.length - 1 ? 'disabled' : ''} aria-label="${t('sus.down')}">▼</button>
          </span>
        </li>`).join('');
      list.querySelectorAll('.sort-item').forEach((li, pos) => {
        li.querySelectorAll('[data-mv]').forEach(b => b.addEventListener('click', () => move(pos, +b.dataset.mv)));
        li.querySelector('.grip').addEventListener('pointerdown', e => drag(e, li));
      });
    }

    function move(pos, d) {
      const target = pos + d;
      if (target < 0 || target >= order.length) return;
      [order[pos], order[target]] = [order[target], order[pos]];
      checked = false; sfx('click'); renderList();
    }

    function drag(e, li) {
      e.preventDefault();
      let startY = e.clientY;
      li.classList.add('dragging');
      li.setPointerCapture(e.pointerId);
      const gap = 10;
      const onMove = ev => {
        li.style.transform = `translateY(${ev.clientY - startY}px)`;
        const prev = li.previousElementSibling, next = li.nextElementSibling;
        if (prev) {
          const r = prev.getBoundingClientRect();
          if (ev.clientY < r.top + r.height / 2) { list.insertBefore(li, prev); startY -= r.height + gap; sfx('click'); }
        }
        if (next) {
          const r = next.getBoundingClientRect();
          if (ev.clientY > r.top + r.height / 2) { list.insertBefore(next, li); startY += r.height + gap; sfx('click'); }
        }
        li.style.transform = `translateY(${ev.clientY - startY}px)`;
      };
      const onUp = () => {
        li.removeEventListener('pointermove', onMove);
        li.removeEventListener('pointerup', onUp);
        li.removeEventListener('pointercancel', onUp);
        order = [...list.children].map(x => +x.dataset.si);
        checked = false;
        renderList();
      };
      li.addEventListener('pointermove', onMove);
      li.addEventListener('pointerup', onUp);
      li.addEventListener('pointercancel', onUp);
    }

    el.querySelector('#shuffle').addEventListener('click', () => { sfx('click'); load(); });
    el.querySelector('#check').addEventListener('click', () => {
      const correct = order.filter((si, pos) => si === pos).length;
      const score = Math.round(correct / order.length * 100);
      S.susun[topic] = Math.max(S.susun[topic] || 0, score);
      checked = true;
      App.commit();
      renderTopics(); renderList();
      const sents = D.arrange[topic].sentences;
      const fb = el.querySelector('#fb');
      if (score === 100) {
        confetti(); sfx('win');
        fb.innerHTML = `<div class="feedback ok"><strong>${t('sus.perfect', { s: score })}</strong>${t('sus.perfectSub')}</div>`;
      } else {
        sfx('wrong');
        fb.innerHTML = `<div class="feedback no"><strong>${t('sus.partial', { s: score, n: correct, t: order.length })}</strong>${t('sus.partialSub')} ${tr(trUI('sus.partialSub'))}
          <details style="margin-top:8px"><summary style="cursor:pointer;font-weight:800">${t('sus.showOrder')}</summary><ol style="margin:8px 0 0;padding-left:20px">${sents.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details></div>`;
      }
    });

    load();
  });
})();
