/* =====================================================================
   GAMES: Virtual Tour, Description Detective, Word Match,
          Sentence Order, Who Am I?
   ===================================================================== */
(function () {
  const { D, esc, sfx, speak, toast, confetti, shuffle, LETTERS, t, L } = App;

  /* ===================== 1. VIRTUAL TOUR ===================== */
  App.route('/games/tour', function (el) {
    const S = App.state;
    const mod = App.moduleById('tour');
    let roomIdx = 0;
    let activeId = null;
    const total = App.totalHotspots();

    el.innerHTML = `
      ${App.pageHead(mod, t('tour.sub'))}
      <div class="row between" style="margin-bottom:14px">
        <div class="tabs-pill" id="rooms"></div>
        <div class="stat">🧭 <span id="count"></span><small>/ ${total} ${t('tour.objects')}</small></div>
      </div>
      <div class="bar" style="margin-bottom:16px"><span id="tour-bar"></span></div>
      <div class="tour-layout">
        <div class="scene-wrap" id="scene"></div>
        <div class="card info-panel" id="info"></div>
      </div>`;

    function renderRooms() {
      el.querySelector('#rooms').innerHTML = D.tour.map((r, i) => {
        const done = r.hotspots.every(h => S.tour.includes(h.id));
        return `<button data-i="${i}" class="${i === roomIdx ? 'active' : ''}">${done ? '✅ ' : ''}${esc(r.name)}</button>`;
      }).join('');
      el.querySelectorAll('#rooms button').forEach(b => b.addEventListener('click', () => { roomIdx = +b.dataset.i; activeId = null; sfx('click'); render(); }));
      el.querySelector('#count').textContent = S.tour.length;
      el.querySelector('#tour-bar').style.width = (S.tour.length / total * 100) + '%';
    }

    function renderScene() {
      const room = D.tour[roomIdx];
      el.querySelector('#scene').innerHTML = window.SCENES[room.scene] + room.hotspots.map((h, i) => `
        <button class="hotspot ${S.tour.includes(h.id) ? 'visited' : ''} ${activeId === h.id ? 'active' : ''}" style="left:${h.x}%;top:${h.y}%" data-id="${h.id}" aria-label="${esc(h.name)}">${i + 1}</button>`).join('');
      el.querySelectorAll('.hotspot').forEach(b => b.addEventListener('click', () => pick(b.dataset.id)));
    }

    function renderInfo() {
      const room = D.tour[roomIdx];
      const h = room.hotspots.find(x => x.id === activeId);
      const box = el.querySelector('#info');
      if (!h) {
        box.innerHTML = `<div class="info-empty"><div><div class="big">👆</div><h3>${esc(room.name)}</h3><p class="muted small">(🇮🇩 ${esc(room.nameId)})<br>${t('tour.empty')}</p></div></div>`;
        return;
      }
      box.innerHTML = `
        <div class="lesson">
          <span class="chip sky">${esc(room.name)}</span>
          <h2 style="margin:10px 0 2px">${esc(h.name)}</h2>
          <div class="muted" style="font-weight:700">🇮🇩 ${esc(h.idMeaning)}</div>
          <div class="passage" style="margin-top:14px">
            <div class="p-title">${t('tour.sentence')}</div>
            <p style="margin:0;font-weight:700">"${esc(h.desc)}"</p>
            <p class="id-text" style="margin:6px 0 0">🇮🇩 ${esc(h.descId)}</p>
          </div>
          <div style="margin-top:14px"><div class="small muted" style="font-weight:800;margin-bottom:6px">${t('tour.vocab')}</div>
            <div class="vocab-tags">${h.vocab.map(v => `<span class="chip">${esc(v)}</span>`).join('')}</div>
          </div>
          <button class="btn btn-primary btn-block" id="say" style="margin-top:16px">${t('tour.listen')}</button>
        </div>`;
      box.querySelector('#say').addEventListener('click', () => speak(`${h.name}. ${h.desc}`));
    }

    function pick(id) {
      activeId = id;
      if (!S.tour.includes(id)) {
        S.tour.push(id);
        sfx('correct');
        App.commit();
        if (S.tour.length === total) {
          setTimeout(() => { confetti(); sfx('win'); toast(t('tour.all'), '🗺️', 4000); }, 300);
        }
      } else sfx('click');
      render();
      if (innerWidth < 900) el.querySelector('#info').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function render() { renderRooms(); renderScene(); renderInfo(); }
    render();
  });

  /* ===================== 2. DESCRIPTION DETECTIVE ===================== */
  App.route('/games/detektif', function (el) {
    const S = App.state;
    const mod = App.moduleById('detektif');
    const cases = D.detective;
    const max = cases.length * 10;
    let idx = 0, score = 0, answered = false;

    el.innerHTML = `${App.pageHead(mod, t('det.sub'))}<div id="game"></div>`;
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
            <p class="center muted small" style="margin-top:8px"><b>${esc(c.room)}</b> (🇮🇩 ${esc(c.roomId)})</p>
          </div>
          <div class="card">
            <h3>${t('det.q')}</h3>
            <p class="small muted">${t('det.qSub')}</p>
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
        <div class="feedback ${ok ? 'ok' : 'no'}"><strong>${ok ? t('det.ok') : t('det.no')}</strong>${esc(L(c, 'explanation'))}</div>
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

  /* ===================== 3. WORD MATCH ===================== */
  App.route('/games/kata', function (el) {
    const S = App.state;
    const mod = App.moduleById('kata');
    let round = 0, timer = null;

    el.innerHTML = `${App.pageHead(mod, t('kata.sub'))}
      <div class="tabs-pill" id="rounds" style="margin-bottom:14px"></div>
      <div id="game"></div>`;
    const game = el.querySelector('#game');

    function renderRounds() {
      el.querySelector('#rounds').innerHTML = D.vocabRounds.map((r, i) => {
        const rec = S.kata[i];
        return `<button data-i="${i}" class="${i === round ? 'active' : ''}">${rec && rec.done ? '⭐'.repeat(rec.stars) + ' ' : ''}${esc(L(r, 'title'))}</button>`;
      }).join('');
      el.querySelectorAll('#rounds button').forEach(b => b.addEventListener('click', () => { round = +b.dataset.i; sfx('click'); play(); }));
    }

    function play() {
      clearInterval(timer);
      renderRounds();
      const r = D.vocabRounds[round];
      const pairs = r.pairs.map((p, i) => ({ ...p, k: i }));
      const left = shuffle(pairs), right = shuffle(pairs);
      const matched = new Set();
      let sel = null, mistakes = 0, secs = 0, started = false;

      game.innerHTML = `
        <div class="card lesson">
          <div class="row between" style="margin-bottom:14px">
            <div><h3 style="margin:0">${esc(L(r, 'title'))}</h3><span class="small muted">${esc(L(r, 'subtitle'))}</span></div>
            <div class="game-stats">
              <div class="stat">✅ <span id="m">0</span><small>/ ${pairs.length}</small></div>
              <div class="stat">❌ <span id="x">0</span></div>
              <div class="stat">⏱️ <span id="t">0</span><small>${t('kata.sec')}</small></div>
            </div>
          </div>
          <div class="match-board">
            <div class="match-col"><h4>🇬🇧 English</h4>${left.map(p => `<button class="tile en" data-side="en" data-k="${p.k}">${esc(p.en)}</button>`).join('')}</div>
            <div class="match-col"><h4>${t('kata.meaning')}</h4>${right.map(p => `<button class="tile" data-side="id" data-k="${p.k}">${esc(p.id)}</button>`).join('')}</div>
          </div>
        </div>`;

      const tiles = game.querySelectorAll('.tile');
      tiles.forEach(tile => tile.addEventListener('click', () => tap(tile)));

      function tap(tile) {
        if (!started) {
          started = true;
          timer = setInterval(() => { secs++; const te = game.querySelector('#t'); if (te) te.textContent = secs; }, 1000);
        }
        if (tile.disabled) return;
        if (!sel || sel.dataset.side === tile.dataset.side) {
          if (sel) sel.classList.remove('sel');
          sel = tile; tile.classList.add('sel'); sfx('click');
          if (tile.dataset.side === 'en') speak(tile.textContent);
          return;
        }
        const a = sel, b = tile;
        sel = null;
        a.classList.remove('sel');
        if (a.dataset.k === b.dataset.k) {
          [a, b].forEach(x => { x.classList.add('matched'); x.disabled = true; });
          matched.add(a.dataset.k);
          sfx('correct');
          game.querySelector('#m').textContent = matched.size;
          if (matched.size === pairs.length) finish();
        } else {
          mistakes++;
          game.querySelector('#x').textContent = mistakes;
          sfx('wrong');
          [a, b].forEach(x => { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 450); });
        }
      }

      function finish() {
        clearInterval(timer);
        const st = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
        const prev = S.kata[round] || {};
        S.kata[round] = { done: true, stars: Math.max(prev.stars || 0, st), best: prev.best != null ? Math.min(prev.best, secs) : secs };
        App.commit();
        confetti(); sfx('win');
        const nextRound = round < D.vocabRounds.length - 1;
        setTimeout(() => {
          game.innerHTML = `
            <div class="card pad-lg result-hero lesson">
              <div style="font-size:3.5rem">🧩</div>
              ${App.stars(st)}
              <h2>${t('kata.r' + st)}</h2>
              <p class="muted">${t('kata.stats', { s: secs, m: mistakes })}${S.kata[round].best === secs ? t('kata.bestTime') : ''}</p>
              <div class="row" style="justify-content:center">
                <button class="btn btn-ghost" id="again">${t('playAgain')}</button>
                ${nextRound ? `<button class="btn btn-primary" id="next">${t('kata.nextRound')}</button>` : `<a class="btn btn-primary" href="#/games/susun">${t('nextGame')}</a>`}
              </div>
            </div>`;
          renderRounds();
          game.querySelector('#again').addEventListener('click', play);
          const n = game.querySelector('#next');
          if (n) n.addEventListener('click', () => { round++; play(); });
        }, 500);
      }
    }

    play();
    return () => clearInterval(timer);
  });

  /* ===================== 4. SENTENCE ORDER ===================== */
  App.route('/games/susun', function (el) {
    const S = App.state;
    const mod = App.moduleById('susun');
    let topic = 0, order = [], checked = false;

    el.innerHTML = `${App.pageHead(mod, t('sus.sub'))}
      <div class="tabs-pill" id="topics" style="margin-bottom:14px"></div>
      <div class="card lesson">
        <div class="feedback info" style="margin:0 0 16px"><strong>${t('sus.hintTitle')}</strong>${t('sus.hint')}</div>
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
        return `<button data-i="${i}" class="${i === topic ? 'active' : ''}">${a.icon} ${esc(L(a, 'title'))}${best != null ? ` • ${best}` : ''}</button>`;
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
        fb.innerHTML = `<div class="feedback no"><strong>${t('sus.partial', { s: score, n: correct, t: order.length })}</strong>${t('sus.partialSub')}
          <details style="margin-top:8px"><summary style="cursor:pointer;font-weight:800">${t('sus.showOrder')}</summary><ol style="margin:8px 0 0;padding-left:20px">${sents.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details></div>`;
      }
    });

    load();
  });

  /* ===================== 5. WHO AM I? ===================== */
  App.route('/games/tebak', function (el) {
    const S = App.state;
    const mod = App.moduleById('tebak');
    const items = D.whoami;
    const maxPts = items.length * 30;
    let idx = 0, total = 0, shown = 1, opts = [], done = false, wrongs = [];

    el.innerHTML = `${App.pageHead(mod, t('teb.sub'))}<div id="game"></div>`;
    const game = el.querySelector('#game');

    function start() {
      shown = 1; done = false; wrongs = [];
      opts = shuffle(items[idx].options);
      render();
    }

    function render() {
      const it = items[idx];
      const pts = [30, 20, 10][shown - 1];
      game.innerHTML = `
        <div class="row between" style="margin-bottom:14px">
          <div class="game-stats"><div class="stat">❓ ${t('teb.riddle')} ${idx + 1}<small>/ ${items.length}</small></div><div class="stat">⭐ ${total}<small>${t('points')}</small></div></div>
          <div class="stat"><small>${t('best')}</small> ${S.tebak.best}</div>
        </div>
        <div class="bar" style="margin-bottom:16px"><span style="width:${idx / items.length * 100}%"></span></div>
        <div class="grid grid-2 lesson">
          <div class="card">
            <div class="mystery ${done ? 'reveal' : ''}">${done ? it.emoji : '🎁'}</div>
            <h3 class="center" style="margin-bottom:14px">${done ? esc(it.answer) : 'Who am I?'}</h3>
            <div class="clue-list">
              ${it.clues.map((c, i) => `<div class="clue ${i < shown || done ? 'show' : 'locked'}"><span class="c-num">${i + 1}</span><span>${i < shown || done ? esc(c) : t('teb.locked')}</span></div>`).join('')}
            </div>
            ${!done && shown < it.clues.length ? `<button class="btn btn-soft btn-block" id="hint" style="margin-top:14px">${t('teb.hint', { n: [30, 20, 10][shown] })}</button>` : ''}
            <button class="btn btn-ghost btn-sm" id="listen" style="margin-top:10px">${t('teb.listen')}</button>
          </div>
          <div class="card">
            <h3>${t('teb.choose')}</h3>
            ${!done ? `<p class="small muted">${t('teb.now', { n: pts })}</p>` : ''}
            <div class="whoami-opts">${opts.map(o => `<button class="option ${wrongs.includes(o) ? 'wrong' : ''}" ${wrongs.includes(o) ? 'disabled' : ''} data-o="${esc(o)}" style="justify-content:center;text-align:center">${esc(o)}</button>`).join('')}</div>
            <div id="fb"></div>
          </div>
        </div>`;
      const hint = game.querySelector('#hint');
      if (hint) hint.addEventListener('click', () => { shown++; sfx('flip'); render(); });
      game.querySelector('#listen').addEventListener('click', () => speak(it.clues.slice(0, done ? 3 : shown).join(' ')));
      game.querySelectorAll('.option').forEach(b => b.addEventListener('click', () => guess(b)));
    }

    function guess(b) {
      if (done || b.disabled) return;
      const it = items[idx];
      if (b.dataset.o === it.answer) {
        const pts = [30, 20, 10][shown - 1];
        total += pts; done = true;
        sfx('correct');
        render();
        markOptions();
        speak(`I am a ${it.answer}.`);
        feedback(true, t('teb.ok', { n: pts }), t('teb.okBody', { a: esc(it.answer) }));
      } else {
        sfx('wrong');
        wrongs.push(b.dataset.o);
        if (shown < it.clues.length) {
          shown++;
          render();
          toast(t('teb.wrongToast'), '💡', 2000);
        } else {
          done = true;
          render();
          markOptions();
          feedback(false, t('teb.fail'), t('teb.failBody', { a: esc(it.answer) }));
        }
      }
    }

    function markOptions() {
      game.querySelectorAll('.option').forEach(x => {
        x.disabled = true;
        x.classList.add(x.dataset.o === items[idx].answer ? 'correct' : 'dim');
      });
    }

    function feedback(ok, title, body) {
      game.querySelector('#fb').innerHTML = `
        <div class="feedback ${ok ? 'ok' : 'no'}"><strong>${title}</strong>${body}</div>
        <button class="btn btn-primary btn-block" id="next" style="margin-top:12px">${idx < items.length - 1 ? t('teb.next') : t('seeResult')}</button>`;
      game.querySelector('#next').addEventListener('click', () => { idx++; idx < items.length ? start() : finish(); });
    }

    function finish() {
      const isBest = total > S.tebak.best;
      S.tebak.best = Math.max(S.tebak.best, total);
      S.tebak.done = true;
      App.commit();
      const st = total >= maxPts * .8 ? 3 : total >= maxPts * .5 ? 2 : 1;
      if (st >= 2) { confetti(); sfx('win'); }
      game.innerHTML = `
        <div class="card pad-lg result-hero lesson">
          <div style="font-size:3.5rem">🏁</div>
          ${App.stars(st)}
          <h2>${t('teb.r' + st)}</h2>
          <p class="muted">${t('teb.total', { n: total, t: maxPts })}${isBest ? t('newRecord') : ''}</p>
          <div class="row" style="justify-content:center">
            <button class="btn btn-ghost" id="again">${t('playAgain')}</button>
            <a class="btn btn-primary" href="#/latihan">${t('teb.toPractice')}</a>
          </div>
        </div>`;
      game.querySelector('#again').addEventListener('click', () => { idx = 0; total = 0; start(); });
    }

    start();
  });
})();
