/* Doomprompting prototype – scripted chat engine.
   The chat is scripted (agent replies are pre-written); the indicator, bubble and panel are real.
   Scoring follows D23 (example values, to be tuned). */

window.SCENARIOS = {};

/* ---------- helpers the scenario files use ---------- */
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
window.H = {
  diff(file, stat, lines) {
    return `<div class="diff"><div class="f"><span>${esc(file)}</span><span>${esc(stat)}</span></div><pre class="mono">${
      lines.map(l => `<span class="l ${l[0]==='-'?'m':l[0]==='+'?'p':''}">${esc(l)}</span>`).join('')}</pre></div>`;
  },
  result(text) { return `<div class="result">⬇ ${text}</div>`; },
  /* product-card grid preview for the "align" scenario */
  preview(v, label) {
    const P = t('products');
    const V = {
      v0:    { grid:'stretch', card:'', p:'', btn:'' },
      v1:    { grid:'stretch', card:'', p:'', btn:'display:block;margin:0 auto;' },
      v2:    { grid:'center',  card:'', p:'', btn:'display:block;margin:0 auto;' },
      v3:    { grid:'center',  card:'', p:'height:40px;overflow:hidden;', btn:'display:block;margin:0 auto;' },
      v4:    { grid:'center',  card:'', p:'min-height:60px;', btn:'display:block;margin:0 auto;' },
      v5:    { grid:'center',  card:'position:relative;height:200px;', p:'min-height:60px;', btn:'position:absolute;bottom:10px;left:50%;transform:translateX(-50%);' },
      grid:  { grid:'start',   card:'display:grid;grid-template-rows:auto auto auto auto;', p:'', btn:'justify-self:center;' },
      final: { grid:'stretch', card:'display:flex;flex-direction:column;', p:'', btn:'margin-top:auto;align-self:flex-start;' },
      top:   { grid:'stretch', card:'display:flex;flex-direction:column;', p:'order:2;', btn:'order:1;align-self:flex-start;margin-top:6px;' },
      clamp: { grid:'stretch', card:'', p:'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;', btn:'' }
    }[v];
    const cards = P.map(([name, desc]) => `
      <div style="background:#fff;border:1px solid #DDD;border-radius:8px;padding:10px;font:11px/14px system-ui,sans-serif;color:#222;${V.card}">
        <div style="height:46px;border-radius:5px;background:#E4E4E4;margin-bottom:7px"></div>
        <div style="font-weight:700;font-size:12px">${name}</div>
        <p style="margin:4px 0 8px;${V.p}">${desc}</p>
        <button style="font:700 12px system-ui,sans-serif;background:#5B3CC4;color:#fff;border:0;border-radius:5px;padding:7px 12px;cursor:default;white-space:nowrap;${V.btn}">${t('addToCart')}</button>
      </div>`).join('');
    const name = label || `preview-${v}.png`, lab = label || t('preview');
    return `<div class="preview" data-name="${name}" role="img" aria-label="${lab}: ${t('productCards')}" title="${t('clickToOpen')}"><div class="f">${lab}</div><div class="stage"><div style="display:grid;grid-template-columns:repeat(3,${t('cardWidth')}px);gap:10px;align-items:${V.grid}">${cards}</div></div></div>`;
  }
};

/* ---------- engine ---------- */
const App = (() => {
  const $ = id => document.getElementById(id);
  let FAST = false, PRESENT = false;   /* presentation mode: jump to a state instantly, no test scaffolding */
  const sleep = ms => FAST ? Promise.resolve() : new Promise(r => setTimeout(r, ms));
  /* bands after the tests (19 Dec): Medium from 20, High from 50, so a calm user reaches Medium at the 2nd repeat and High at the 3rd */
  const BAND = s => s === 0 ? 'empty' : s < 20 ? 'blue' : s < 50 ? 'amber' : 'red';
  const RANK = { empty:0, blue:1, amber:2, red:3, off:0 };
  const FILL = s => s === 0 ? 0 : Math.min(94, 14 + s * 0.85);

  let sc, S;

  function fresh() {
    return { queue: sc.script.slice(), pick:null, extended:false, score:0, sent:0, repeats:0, streak:0, emotions:0, positives:0, extraFacts:[],
      note:null, tracking:true, panel:false, about:false, badge:false, bubble:false, dismissedAt:null,
      understood: sc.understood, restarted:false, tab:0, own:'', run:0, busy:false, log:[] };
  }

  let wired = false;
  function boot() {
    const p = new URLSearchParams(location.search);
    const id = p.get('s') || location.hash.slice(1);
    if (p.get('debug')) $('debug').hidden = false;
    document.querySelectorAll('.choice').forEach(a => a.onclick = e => { e.preventDefault(); start(a.dataset.s); });
    document.querySelectorAll('.langsel button').forEach(b => b.onclick = () => setLang(b.dataset.lang));
    applyStatic();
    if (!id || !SCENARIOS[id]) { $('chooser').hidden = false; return; }
    PRESENT = p.has('present');
    FAST = PRESENT || p.has('do');
    document.body.classList.toggle('present', PRESENT);
    start(id);
    if (p.get('own')) S.own = p.get('own');
    if (PRESENT || p.get('do')) play((p.get('do') || '').split(',').filter(Boolean));
  }

  /* Presentation mode (for screenshots and demos): ?s=align&present&do=0,0,1,panel
     Steps, run instantly in order:
       0 1 2    pick that reply and send it (a turn without replies is sent as written)
       d0 d1 d2 put that reply in the message box without sending it
       panel close x (dismiss bubble) t0 t1 t2 (panel tab) edit (copy the alternative into "Write your own") go (start again) reset pause about
       more (open the last agent details) img (open the last preview large) task (show the task window) up (scroll to top)
     own=… fills "Write your own". */
  async function play(steps) {
    FAST = true; S.started = true; $('task').hidden = true;
    await S.ready;
    for (const st of steps) {
      const nx = S.queue[0];
      if (/^\d$/.test(st)) { if (nx && nx.opts) S.pick = +st; await send(); }
      else if (/^d\d$/.test(st)) { if (nx && nx.opts) { S.pick = +st[1]; $('input').value = nx.opts[S.pick].u; } fit(); render(); }
      else if (/^t\d$/.test(st)) { S.tab = +st[1]; render(); }
      else if (st === 'panel') openPanel();
      else if (st === 'close') closePanel();
      else if (st === 'x') $('bubbleX').click();
      else if (st === 'edit') { if ($('pEdit')) $('pEdit').click(); }
      else if (st === 'go') await $('pGo').onclick();
      else if (st === 'reset') await doReset();
      else if (st === 'pause') await doPause();
      else if (st === 'about') { S.about = !S.about; render(); }
      else if (st === 'more') { const m = [...document.querySelectorAll('#msgs .more')].pop(); if (m) m.click(); }
      else if (st === 'img') { const pv = [...document.querySelectorAll('#msgs .preview')].pop(); if (pv) openImage(pv); }
      else if (st === 'task') openTask(true);
      else console.warn('unknown step', st);
    }
    FAST = false; render();
    if (steps.includes('up')) $('scroll').scrollTop = 0; else if (!steps.includes('more')) scrollDown();
    if (steps.includes('more')) { const m = [...document.querySelectorAll('#msgs .more')].pop(); if (m) m.closest('.ma').scrollIntoView({ block: 'end' }); }
    document.body.dataset.ready = '1';
  }

  /* ----- language (selector in the chooser and in the task window) ----- */
  function applyStatic() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-t-html]').forEach(e => { e.innerHTML = t(e.dataset.tHtml); });
    document.querySelectorAll('[data-t-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.tAria)));
    document.querySelectorAll('[data-chat]').forEach(e => { e.textContent = t('chats')[+e.dataset.chat]; });
    document.querySelectorAll('.langsel button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  }
  function setLang(l) {
    if (!I18N[l] || l === LANG) return;
    LANG = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    try { const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); } catch (e) {}
    applyStatic();
    if (sc && !$('app').hidden) { S.run++; start(sc.id); }   /* only offered before the test starts */
  }

  function start(id) {
    sc = (LANG !== 'en' && SCENARIOS[id + '_' + LANG] || SCENARIOS[id])(H);
    S = fresh();
    $('chooser').hidden = true; $('app').hidden = false;
    $('msgs').innerHTML = '';
    intro();
    document.title = sc.title + ' – Assistant';
    $('chatTitle').textContent = sc.title; $('chatHead').textContent = sc.title;
    $('taskText').innerHTML = sc.task;
    $('taskHow').innerHTML = sc.how || t('how');
    if (!new URLSearchParams(location.search).has('present')) openTask(false);
    if (!wired) wire();
    render(); S.ready = advance();
  }

  function wire() {
    wired = true;
    $('taskGo').onclick = closeTask;
    $('taskBtn').onclick = () => openTask(true);
    $('task').addEventListener('click', e => { if (e.target.id === 'task' && S.started) closeTask(); });
    $('ind').onclick = () => S.panel ? closePanel() : openPanel('indicator');
    $('ind').addEventListener('animationend', e => { if (e.target === $('ind')) $('ind').classList.remove('nudge'); });
    $('bubbleOpen').onclick = () => openPanel('bubble');
    $('bubbleX').onclick = () => { S.bubble = false; S.dismissedAt = S.score; log('bubble dismissed'); render(); };
    $('send').onclick = send;
    $('input').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    document.addEventListener('keydown', e => {
      if (e.key === 'F2') { $('debug').hidden = !$('debug').hidden; renderDebug(); }
      if (e.key === 'Escape') { if (!$('lightbox').hidden) $('lightbox').hidden = true; else if (!$('task').hidden) { if (S.started) closeTask(); } else if (S.panel) closePanel(); }
    });
    /* previews behave like real images: click to open them large */
    document.addEventListener('click', e => {
      const p = e.target.closest('.preview');
      if (p && !e.target.closest('.lightbox')) openImage(p);
    });
    $('attach').onclick = () => {
      const html = S.queue[0] && S.queue[0].attach; if (!html) return;
      const d = document.createElement('div'); d.innerHTML = html; openImage(d.firstElementChild);
    };
    $('lightbox').onclick = () => { $('lightbox').hidden = true; };
    $('debug').addEventListener('click', e => {
      const a = e.target.closest('a[data-go]'); if (!a) return;
      e.preventDefault();
      if (a.dataset.go === 'copy') { navigator.clipboard.writeText(`${sc.id} | score ${S.score}\n` + S.log.join('\n')).then(() => { a.textContent = 'copied'; }, () => { a.textContent = 'copy failed'; }); return; }
      S.run++;
      if (a.dataset.go === 'menu') { $('app').hidden = true; $('chooser').hidden = false; } else start(a.dataset.go);
    });
  }

  /* ----- chat ----- */
  function addHTML(cls, html) {
    const d = document.createElement('div'); d.className = cls; d.innerHTML = html;
    $('msgs').appendChild(d); scrollDown(); return d;
  }
  function openImage(p) {
    $('lbName').textContent = p.dataset.name || 'preview.png';
    $('lbImg').innerHTML = p.querySelector('.stage').outerHTML;
    $('lightbox').hidden = false;
  }
  /* the task opens as a window over the chat, so it never squeezes the conversation */
  function openTask(again) {
    $('taskGo').textContent = again ? t('backToChat') : t('start');
    $('taskHow').hidden = again; $('taskLang').hidden = again;
    $('task').hidden = false; $('taskGo').focus();
  }
  function closeTask() { if (!S.t0) { S.t0 = Date.now(); log('task closed, test starts'); } S.started = true; $('task').hidden = true; $('input').focus(); }
  function fit() { const t = $('input'); t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
  function scrollDown() { const s = $('scroll'); s.scrollTop = s.scrollHeight; }

  /* Level 0: quick explanation first; details and code changes on demand.
     The preview comes after "Details and changes" (20 Dec), so the button sits right under the text it belongs to. */
  function agentHTML(it) {
    let h = `<p class="quick">${it.q}</p>`;
    if (it.result) h += H.result(it.result);
    const diffs = (it.diffs || []).map(([f, st, l]) => H.diff(f, st, l)).join('');
    if (it.d || diffs) h += `<button class="more" type="button" aria-expanded="false">${diffs ? t('detailsChanges') : t('details')} ${CHEV}</button><div class="detail" hidden>${it.d || ''}${diffs ? `<div class="sub">${t('changes')}</div>${diffs}` : ''}</div>`;
    if (it.preview) h += H.preview(it.preview);
    return h;
  }

  function wireMore(box) {
    const more = box.querySelector('.more');
    if (more) more.onclick = () => {
      const open = more.getAttribute('aria-expanded') !== 'true';
      more.setAttribute('aria-expanded', open); more.nextElementSibling.hidden = !open;
    };
  }

  /* opening exchange, already sent and answered: sets the context, not scored */
  function intro() {
    for (const it of sc.intro || []) {
      if (it.u != null) addHTML('mu', esc(it.u) + (it.attach ? `<div class="shot">${it.attach}</div>` : ''));   /* the opening message can carry the screenshot, so the problem is visible from the start */
      else wireMore(addHTML('ma', agentHTML(it)));
    }
  }

  /* "Working…" time grows with the amount of work in the reply (text and changed lines): about 1.5 s for a short answer, up to 3 s */
  function thinkMs(it) {
    const plain = x => String(x || '').replace(/<[^>]*>/g, '');
    const lines = (it.diffs || []).flatMap(d => d[2] || []).join('');
    const n = plain(it.q).length + plain(it.d).length + lines.length;
    return Math.min(3000, 1300 + n * 4) + Math.random() * 400;
  }

  async function agentSay(item, run) {
    S.busy = true; render();
    const box = addHTML('ma', `<div class="working">${t('working')}</div>`);
    await sleep(item.wait || thinkMs(item));
    if (run !== S.run) { box.remove(); return false; }
    box.innerHTML = '';
    const tmp = document.createElement('div'); tmp.innerHTML = agentHTML(item);
    for (const child of [...tmp.children]) {
      if (run !== S.run) return false;
      box.appendChild(child); scrollDown();
      if (!child.hidden) await sleep(child.classList.contains('preview') ? 450 : 260);
    }
    wireMore(box);
    S.busy = false; return true;
  }

  async function advance() {
    const run = S.run;
    for (;;) {
      while (S.queue.length && S.queue[0].q != null) {
        const it = S.queue.shift();
        if (!(await agentSay(it, run))) return;
      }
      /* bubble ignored, panel never used: the agent keeps looping, with no solution, until the panel is used */
      if (!S.queue.length && !S.restarted && sc.endless) { S.queue.push(...sc.endless); log('loop continues'); continue; }
      break;
    }
    S.busy = false;
    const next = S.queue[0];
    S.pick = null;
    /* the three replies come in a new random order at each turn (20 Dec), so "Option 1" is not always the calmest.
       Presentation mode keeps the written order, so screenshots are repeatable. */
    S.order = next && next.opts ? shuffle(next.opts.map((o, i) => i)) : null;
    $('input').value = next && !next.opts ? next.u : '';
    fit();
    $('input').placeholder = !next ? (PRESENT ? t('phMessage') : t('phEnd')) : next.opts && !PRESENT ? t('phPick') : t('phMessage');
    $('attach').hidden = !(next && next.attach);
    render();
    scrollDown();   /* the reply box takes space: keep the last message in view */
  }

  function send() {
    const next = S.queue[0];
    if (!isUser(next) || S.busy || S.panel) return;
    if (next.opts && S.pick == null) return;
    const said = next.opts ? next.opts[S.pick] : next;
    if (next.opts) log(`picked reply ${S.pick + 1} (shown as option ${S.order.indexOf(S.pick) + 1})`);
    S.queue.shift(); S.pick = null; S.sent++;
    addHTML('mu', esc(said.u) + (next.attach ? `<div class="shot">${next.attach}</div>` : ''));
    $('input').value = ''; $('attach').hidden = true; fit();
    if (next.facts) S.extraFacts = next.facts;
    score(said.sig || []);
    return advance();
  }

  function shuffle(a) {
    if (FAST) return a;
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function isUser(t) { return !!t && (t.u != null || !!t.opts); }

  /* Reset or Stop does not fix the conversation: the agent keeps looping, so the script gets longer (once) */
  function extend() {
    if (S.extended || S.restarted || !sc.extraLoop) return;
    S.extended = true; S.queue.push(...sc.extraLoop); log('script extended');
    if (!S.busy && S.queue[0] && S.queue[0].q != null) return advance();
  }

  /* ----- scoring (D23, weights changed after the tests on 19 Dec) -----
     repeat: the first report is normal (+0), then +10 × n, counted since the last reset or restart
     (S.repeats keeps the whole count for the facts). Emotion +25. Second positive in a row −10. */
  function score(sig) {
    if (!S.tracking) return;
    const before = S.score; let d = 0;
    for (const s of sig) {
      if (s === 'repeat') { S.repeats++; S.streak++; const add = S.streak < 2 ? 0 : 10 * S.streak; d += add; log(`repeat #${S.repeats} (since reset ${S.streak}) +${add}`); }
      if (s === 'emotion') { S.emotions++; d += 25; log('emotion +25'); }
    }
    if (sig.includes('positive')) { S.positives++; if (S.positives >= 2) { d -= 10; log('positive streak −10'); } else log('positive (no change)'); }
    else S.positives = 0;
    S.score = Math.max(0, S.score + d);
    log(`score ${before} → ${S.score}`);
    const was = BAND(before), now = BAND(S.score);
    /* Medium: "!" in amber and one pulse. High: "!" in red, one pulse, then the bubble. Below Medium: nothing. */
    if (RANK[now] < 2) { S.badge = false; S.bubble = false; }
    else if (RANK[now] > RANK[was]) {
      S.badge = true; nudge(); log(`badge shown (${now === 'red' ? 'high' : 'medium'})`);
      if (now === 'red') showBubble();
    }
    else if (now === 'red' && S.dismissedAt != null && S.score >= S.dismissedAt + 20) { S.badge = true; showBubble(); }
    render();
  }
  function showBubble() {
    S.dismissedAt = null;
    if (S.panel) return;
    if (FAST) { S.bubble = true; log('bubble shown'); }
    else setTimeout(() => { if (S.panel || BAND(S.score) !== 'red') return; S.bubble = true; log('bubble shown'); render(); }, 700);
  }
  /* one pulse of the indicator (no animation with "reduce motion", see app.css) */
  function nudge() {
    if (FAST) return;
    const ind = $('ind');
    ind.classList.remove('nudge'); void ind.offsetWidth; ind.classList.add('nudge');
  }

  function facts() {
    const f = [];
    if (S.tracking && S.score === 0 && !S.note) return f;
    if (S.note) f.push(S.note);
    if (S.repeats >= 2) f.push(sc.repeatFact(S.repeats));
    if (S.emotions) f.push(t('capitals')(S.emotions));
    return f.concat(S.extraFacts);
  }

  /* ----- panel ----- */
  function openPanel(from) { S.panel = true; S.bubble = false; S.badge = false; log(from ? `panel opened from ${from}` : 'panel opened'); render(); }
  function closePanel() { S.panel = false; log('panel closed'); render(); $('input').focus(); }

  /* After the tests (19 Dec): titles say what each section does, with one line of explanation under them.
     The alternatives are always there until a restart (no longer tied to the score or removed by Reset), and "Edit" copies one into "Write your own". */
  function renderPanel() {
    const band = S.tracking ? BAND(S.score) : 'off';
    const col = band === 'off' ? 'empty' : band, colText = band === 'red' ? 'red-text' : col;
    const f = facts();
    const alts = S.sent && !S.restarted && sc.alternatives ? sc.alternatives : null;   /* from the first message on, until a restart */
    const tabs = alts ? alts.map(a => a.label).concat(t('writeOwn')) : null;
    if (!tabs) S.tab = 0;
    const onOwn = !tabs || S.tab === tabs.length - 1;
    const chip = `<span class="chip" style="--c:var(--${col})"><span class="liquid"><span class="fill" style="height:${FILL(S.score)}%;background:var(--${col})"></span></span>${t('loopRisk')}: <span style="color:var(--${colText})">${t('words')[band]}</span></span>`;
    $('panel').innerHTML = `
      <section class="psec" aria-label="${t('understoodH')}">
      <div class="ph">
        <div class="sec t-understood">${t('understoodH')}</div>
        <button class="px" id="pX" type="button" aria-label="${t('closePanel')}">×</button>
      </div>
      <div class="expl">${S.restarted ? t('understoodExplDone') : t('understoodExpl')}</div>
      <div class="box">${S.understood}</div>
      </section>
      <section class="psec" aria-label="${t('goingH')}">
      <div class="sec" style="color:var(--${colText})">${t('goingH')}</div>
      <div class="expl">${t('goingExpl')}</div>
      <div class="box">${!S.tracking ? `<span class="nothing">${t('paused')}</span>`
        : f.length ? `<ul class="sig">${f.map(x => `<li>${x}</li>`).join('')}</ul>` : `<span class="nothing">${t('nothing')}</span>`}</div>
      <div class="state">${chip}</div>
      <div class="btns">
        <div class="btnrow"><button class="btn" id="pReset" type="button" ${S.tracking && S.score > 0 ? '' : `disabled title="${t('nothingToReset')}"`}>${t('reset')}</button><span class="muted">${alts ? t('resetExpl') : t('resetExplNoAlts')}</span></div>
        <div class="btnrow"><button class="btn stop" id="pStop" type="button">${S.tracking ? t('pause') : t('resume')}</button><span class="muted">${S.tracking ? t('pauseExpl') : t('resumeExpl')}</span></div>
      </div>
      </section>
      <section class="psec" aria-label="${t('rewriteH')}">
      <div class="sec t-rewrite">${t('rewriteH')}</div>
      <div class="expl">${alts ? t('rewriteExpl') : t('rewriteExplOwn')}</div>
      ${tabs ? `<div class="tabs" role="tablist">${tabs.map((t, i) => `<button class="tab" role="tab" data-i="${i}" aria-selected="${S.tab === i}" type="button">${t}</button>`).join('')}</div>` : ''}
      ${onOwn
        ? `<textarea class="own" id="pOwn" placeholder="${t('ownPh')}">${esc(S.own)}</textarea>
           <div class="actions"><button class="primary" id="pGo" type="button" ${S.own.trim() ? '' : 'disabled'}>${t('goOwn')}</button></div>`
        : `<div class="alt">${alts[S.tab].html}</div>
           <div class="actions"><button class="secondary" id="pEdit" type="button">${t('edit')}</button><button class="primary" id="pGo" type="button">${t('goAlt')}</button></div>`}
      </section>
      <section class="psec aboutwrap" aria-label="${t('aboutH')}">
        <button class="abouth" id="pInfo" type="button" aria-expanded="${S.about}" aria-controls="pAbout"><span>${t('aboutH')}</span> ${CHEV}</button>
        <div class="about" id="pAbout" ${S.about ? '' : 'hidden'}>${t('about')}</div>
      </section>`;
    $('pX').onclick = closePanel;
    $('pInfo').onclick = () => { S.about = !S.about; renderPanel(); };
    $('pReset').onclick = doReset;
    $('pStop').onclick = doPause;
    document.querySelectorAll('.tab').forEach(b => b.onclick = () => { S.tab = +b.dataset.i; renderPanel(); });
    const own = $('pOwn');
    if (own) own.oninput = () => { S.own = own.value; $('pGo').disabled = !S.own.trim(); };
    if ($('pEdit')) $('pEdit').onclick = () => {
      S.own = alts[S.tab].plain; S.ownFrom = S.tab + 1; log(`edit alternative ${S.tab + 1}`);
      S.tab = tabs.length - 1; renderPanel();
      const o = $('pOwn'); o.focus(); o.setSelectionRange(o.value.length, o.value.length);
    };
    $('pGo').onclick = () => onOwn
      ? restart(S.own.trim(), sc.ownBranch, `own text${S.ownFrom ? ` (from alternative ${S.ownFrom})` : ''} "${S.own.trim().slice(0, 200)}"`)
      : restart(alts[S.tab].plain, alts[S.tab].branch, `alternative ${S.tab + 1}`);
  }

  /* "Not a loop: reset": the score and the count since reset go back to zero; the facts keep the whole count, the alternatives stay */
  function doReset() { Object.assign(S, { score:0, streak:0, emotions:0, extraFacts:[], note:null, badge:false, bubble:false, dismissedAt:null }); log('reset (repeats kept for the facts)'); const r = extend(); render(); return r; }
  function doPause() { S.tracking = !S.tracking; S.badge = false; S.bubble = false; log(S.tracking ? 'tracking on' : 'tracking off'); const r = S.tracking ? null : extend(); render(); return r; }

  /* ----- restart (D19) ----- */
  function restart(text, branch, choice) {
    S.run++;                                   // stops any reply in progress
    document.querySelectorAll('.ma .working').forEach(t => t.parentElement.remove());
    S.panel = false;
    addHTML('divider', t('restartedHere'));
    addHTML('sys', `<h4>${t('confirmedTask')}</h4>${esc(text)}<div class="from">${t('startingFrom')}</div>`);
    S.score = Math.min(S.score, 15);
    Object.assign(S, { repeats:0, streak:0, ownFrom:null, emotions:0, positives:0, extraFacts:[], note:t('restartedNote'),
      badge:false, bubble:false, dismissedAt:null, restarted:true, own:'', tab:0,
      understood:`<b>${t('confirmedTask')}:</b> ${esc(text)}`, queue: branch.slice() });
    log(`restart with ${choice} → score ${S.score}`);
    render(); return advance();
  }

  /* ----- render ----- */
  function render() {
    const band = S.tracking ? BAND(S.score) : 'off';
    const ind = $('ind');
    ind.dataset.band = band;
    ind.classList.toggle('open', S.panel);
    $('fill').style.height = (S.tracking ? FILL(S.score) : 0) + '%';
    $('word').textContent = t('words')[band];
    $('openLbl').textContent = S.panel ? t('closeLbl') : t('openLbl');
    ind.setAttribute('aria-label', t('indAria')(t('words')[band], S.panel));
    ind.setAttribute('aria-expanded', S.panel);
    $('badge').hidden = !(S.badge && S.tracking);
    const fs = facts();
    $('bubbleFact').textContent = (sc.bubbleFact ? sc.bubbleFact(S) : fs[0] || t('somethingOff')) + '.';
    $('bubble').hidden = !(S.bubble && S.tracking && !S.panel);

    $('panel').hidden = !S.panel;
    if (S.panel) renderPanel();
    const nx = S.queue[0], hasNext = isUser(nx) && (!nx.opts || S.pick != null);
    renderChoices();
    $('msgs').style.paddingBottom = $('bubble').hidden ? '' : '140px';
    $('lockNote').hidden = !S.panel;
    $('input').disabled = S.panel;
    $('input').closest('.field').classList.toggle('locked', S.panel);
    $('send').disabled = S.panel || S.busy || !hasNext;
    renderDebug();
  }

  function renderChoices() {
    const nx = S.queue[0], box = $('choices');
    const show = isUser(nx) && nx.opts && !S.busy;
    box.hidden = !show;
    if (!show) { box.innerHTML = ''; return; }
    /* after the tests (20 Dec): the replies are longer, so the box shows only "Option 1, 2, 3" and the message appears in the field */
    /* data-i is the reply as written in the scenario (1 = calmest, 3 = irritated); the label is its position on screen */
    const order = S.order || nx.opts.map((o, i) => i);
    box.innerHTML = `<div class="ch-l">${t('pickLabel')}</div><div class="chrow">` + order.map((i, pos) =>
      `<button class="ch" type="button" data-i="${i}" data-pos="${pos + 1}" aria-pressed="${S.pick === i}" ${S.panel ? 'disabled' : ''}>${t('option')(pos + 1)}</button>`).join('') + '</div>';
    box.querySelectorAll('.ch').forEach(b => b.onclick = () => {
      S.pick = +b.dataset.i; log(`option ${b.dataset.pos} shown (reply ${S.pick + 1})`); $('input').value = nx.opts[S.pick].u; fit(); render(); $('send').focus();
    });
  }

  /* each event gets the time since the task window was first closed (m:ss), for the test notes */
  function log(m) { const t = S.t0 ? Math.round((Date.now() - S.t0) / 1000) : 0; S.log.push(`${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} ${m}`); }
  function renderDebug() {
    if ($('debug').hidden || !S) return;
    $('debug').innerHTML = `<div><b>score ${S.score}</b> | ${S.tracking ? BAND(S.score) : 'off'} | repeats ${S.repeats}</div>
      <div><a href="#" data-go="${sc.id}">restart scenario</a><a href="#" data-go="menu">scenarios</a><a href="#" data-go="copy">copy log</a></div>
      <div style="opacity:.7">${S.log.map(esc).join('<br>')}</div>`;
  }

  return { boot, start };
})();
