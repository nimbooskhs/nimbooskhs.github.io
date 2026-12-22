  /* =====================  플레이어 조작  ===================== */
  function clearSel() {
    S.sel = null; S.mode = 'idle'; S.orig = null; S.prev = null;
    S.moveTiles = new Map(); S.targets = []; S.spell = null; S.spellTargets = [];
  }
  function select(u) {
    clearSel();
    S.sel = u; S.mode = 'selected'; S.inspect = null;
    S.moveTiles = reach(u);
    S.targets = targetsFrom(u, u.x, u.y);
    render();
  }
  function deselect() { clearSel(); render(); }
  function moveSel(x, y) {
    S.orig = { x: S.sel.x, y: S.sel.y, hid: S.sel.hid, surp: S.sel.surp };
    S.sel.x = x; S.sel.y = y;
    if (S.sel.hid && !HIDE_T.includes(MAP[y][x])) { S.sel.hid = false; addLog(`${S.sel.name}이(가) 숲·산을 벗어나 모습이 드러났다`); }
    S.mode = 'acting';
    S.moveTiles = new Map();
    S.targets = targetsFrom(S.sel, x, y);
    render();
  }
  function cancel() {
    if (!S.sel || S.busy || S.over) return;
    if (S.mode === 'spell') {
      if (S.spell) { S.spell = null; S.spellTargets = []; render(); return; }
      S.mode = S.prev || 'selected'; S.prev = null;
      if (S.mode === 'selected') S.moveTiles = reach(S.sel);
      S.targets = targetsFrom(S.sel, S.sel.x, S.sel.y);
      render(); return;
    }
    if (S.mode === 'acting') {
      if (S.orig) { S.sel.x = S.orig.x; S.sel.y = S.orig.y; S.sel.hid = S.orig.hid; S.sel.surp = S.orig.surp; }
      select(S.sel);
    } else if (S.mode === 'selected') deselect();
  }
  function waitSel() {
    if (!S.sel || S.busy || S.over || S.mode === 'spell') return;
    S.sel.done = true;
    endUnit();
  }
  function openSpell() {
    if (!S.sel || S.busy || S.over || S.sel.cls !== 'sag') return;
    if (S.mode !== 'selected' && S.mode !== 'acting') return;
    S.prev = S.mode; S.mode = 'spell'; S.spell = null; S.spellTargets = [];
    S.moveTiles = new Map(); S.targets = [];
    render();
  }
  function pickSpell(id) {
    if (S.mode !== 'spell' || !S.sel) return;
    const sp = SPELLS.find(s => s.id === id);
    if (!sp || S.sel.mp < sp.mp) return;
    const t = spellTargets(S.sel, sp);
    if (!t.length) return;
    S.spell = id; S.spellTargets = t;
    render();
  }
  function doAttack(a, d) {
    combat(a, d);
    a.done = true;
    endUnit();
  }
  function canStrike(u) {
    for (const k of reach(u).keys()) { const [x, y] = k.split(',').map(Number); if (targetsFrom(u, x, y).length) return true; }
    return false;
  }
  function endUnit() {
    clearSel();
    revealCheck();
    render();
    if (checkEnd()) return;
    const go = () => {
      const ps = S.units.filter(u => u.team === 'p' && alive(u));
      if (ps.every(u => u.done || (u.hid && !canStrike(u)))) setTimeout(endPlayerTurn, FAST() ? 0 : 450);
    };
    if (S.pend.length && !FAST()) { S.busy = true; runPend().then(() => { S.busy = false; render(); go(); }); }
    else { S.pend.length = 0; go(); }
  }
  function onCell(x, y) {
    if (S.busy || S.over || S.phase !== 'player') return;
    const u0 = unitAt(x, y), u = u0 && u0.hid && u0.team === 'e' ? null : u0;
    if (S.mode === 'idle') {
      if (u && u.team === 'p' && !u.done) { select(u); return; }
      S.inspect = u || null; render(); return;
    }
    if (S.mode === 'spell') {
      if (S.spell && u && S.spellTargets.includes(u)) cast(S.sel, SPELLS.find(s => s.id === S.spell), u);
      return;
    }
    if (S.mode === 'selected') {
      if (u && u.team === 'p' && u !== S.sel && !u.done) { select(u); return; }
      if (u && u.team === 'e' && S.targets.includes(u)) { doAttack(S.sel, u); return; }
      if (S.moveTiles.has(key(x, y))) { moveSel(x, y); return; }
      deselect(); return;
    }
    if (S.mode === 'acting') {
      if (u && u.team === 'e' && S.targets.includes(u)) doAttack(S.sel, u);
    }
  }

  /* =====================  적 턴  ===================== */
  function distMapTo(units, cls) {
    const dm = new Map(); const q = [];
    for (const p of units) { dm.set(key(p.x, p.y), 0); q.push([p.x, p.y, 0]); }
    while (q.length) {
      q.sort((a, b) => a[2] - b[2]);
      const [x, y, c] = q.shift();
      if (c > dm.get(key(x, y))) continue;
      for (const [dx, dy] of D4) {
        const nx = x + dx, ny = y + dy;
        if (!inb(nx, ny)) continue;
        const cost = costOf(cls, nx, ny);
        if (cost >= NO) continue;
        const nc = c + cost, k = key(nx, ny);
        if (dm.has(k) && dm.get(k) <= nc) continue;
        dm.set(k, nc); q.push([nx, ny, nc]);
      }
    }
    return dm;
  }
  function fleeAct(e) {
    const rm = reach(e);
    const exits = [];
    for (let y = BATTLE.exitY; y < H_; y++) for (let x = 0; x < W; x++) exits.push({ x, y });
    const dmap = distMapTo(exits, e.cls);
    let pick = null;
    for (const k of rm.keys()) {
      const [x, y] = k.split(',').map(Number);
      const v = dmap.has(k) ? dmap.get(k) : 999;
      if (!pick || v < pick.v) pick = { x, y, v };
    }
    if (pick) { e.x = pick.x; e.y = pick.y; }
    if (e.y >= BATTLE.exitY) {
      e.res = true; e.esc = true; S.escaped++;
      pop(e.x, e.y, '퇴각', 'miss'); addLog(`${e.name} 부대가 남쪽으로 달아났다`);
      return;
    }
    const tg = targetsFrom(e, e.x, e.y);
    if (tg.length) { tg.sort((a, b) => damage(e, b) - damage(e, a)); combat(e, tg[0]); }
  }
  function aiAct(e) {
    const players = S.units.filter(u => u.team === 'p' && alive(u) && !u.hid);
    if (!players.length) return;
    if (e.flee) { fleeAct(e); return; }
    const woke = e.aggro && players.some(p => manh(p.x, p.y, e.x, e.y) <= e.aggro);
    const holding = e.hold && !e.hurt && S.turn < e.holdUntil && !woke;
    const rm = holding ? new Map([[key(e.x, e.y), 0]]) : reach(e);
    const ec = CLS[e.cls];
    let best = null;
    for (const k of rm.keys()) {
      const [x, y] = k.split(',').map(Number);
      for (const p of players) {
        const d = manh(x, y, p.x, p.y);
        if (d < ec.min || d > ec.max) continue;
        const dm = damage(e, p, p.x, p.y, x, y);
        const kill = dm >= p.hp;
        let counter = 0;
        const pc = CLS[p.cls];
        if (!kill && d >= pc.min && d <= pc.max) counter = damage(p, e, x, y);
        const score = dm + (kill ? 25 : 0) + (p.leader ? 6 : 0) - counter * 0.6 + T(x, y).def * 0.8;
        if (!best || score > best.score) best = { x, y, p, score };
      }
    }
    if (best) {
      e.x = best.x; e.y = best.y;
      combat(e, best.p);
      return;
    }
    if (holding) return;
    const dmap = distMapTo(e.dest ? [e.dest] : players, e.cls);
    let pick = null;
    for (const k of rm.keys()) {
      const [x, y] = k.split(',').map(Number);
      const v = dmap.has(k) ? dmap.get(k) : 999;
      const s = v * 10 - T(x, y).def;
      if (!pick || s < pick.s) pick = { x, y, s };
    }
    if (pick) { e.x = pick.x; e.y = pick.y; }
  }
  async function endPlayerTurn() {
    if (S.over || S.phase !== 'player' || S.busy) return;
    clearSel();
    S.phase = 'enemy'; S.busy = true; S.inspect = null;
    revealCheck();
    healAt('e');
    render();
    for (const e of S.units.filter(u => u.team === 'e' && alive(u))) {
      if (e.hid) continue;
      await sleep(380);
      if (S.over) return;
      if (!alive(e)) continue;
      ensureVisible(e.x, e.y);
      aiAct(e);
      revealCheck();
      render();
      if (checkEnd()) return;
      if (S.pend.length) { await runPend(); render(); if (S.over) return; }
      await sleep(380);
    }
    S.turn++;
    const m = BATTLE.mode;
    if (m === 'survive' || m === 'waves') {
      if (S.turn > BATTLE.maxTurn) { finish(true, `${BATTLE.maxTurn}턴을 버텨냈습니다.`); return; }
    } else if (BATTLE.limit && S.turn > BATTLE.limit) { finish(false, `${BATTLE.limit}턴 안에 목표를 이루지 못했습니다.`); return; }
    spawnReserves(S.turn);
    runEvents(S.turn);
    queueTurn(S.turn);
    S.units.forEach(u => { u.done = false; });
    S.phase = 'player'; S.mode = 'idle';
    healAt('p');
    addLog(`제 ${S.turn} 턴`);
    render();
    if (S.pend.length) { await runPend(); render(); }
    S.busy = false;
    render();
  }

  /* =====================  화면  ===================== */
  function pop(x, y, text, cls) {
    const s = document.createElement('span');
    s.className = 'pop ' + cls;
    s.textContent = text;
    s.style.left = ((x + 0.5) / W * 100) + '%';
    s.style.top = ((y + 0.5) / H_ * 100) + '%';
    fxEl.appendChild(s);
    setTimeout(() => s.remove(), 1100);
  }
  function hpColor(r) { return r > 0.6 ? '#6fd08c' : r > 0.3 ? '#e8b64a' : '#e5604d'; }
  const spr = u => `assets/units/${u.cls === 'nav' ? 'ship' : u.cls}-${u.sprite || u.fac}.svg`;
  function tok(u) {
    const r = u.hp / u.maxHp;
    const cls = ['tok', u.team, u.ch ? 'hero' : '', u.done ? 'done' : '', u === S.sel ? 'sel' : '', onBoat(u) ? 'boat' : '', u.hid ? 'hid' : ''].join(' ');
    return `<div class="${cls}"><img class="spr" src="${spr(u)}" alt="">${u.ch ? `<b class="chip">${u.ch}</b>` : ''}${u.hid ? '<i class="hidtag">복병</i>' : ''}<b class="hp"><u style="width:${(r * 100).toFixed(0)}%;background:${hpColor(r)}"></u></b></div>`;
  }
  function infoHtml(u) {
    if (!u) return '<p class="muted">부대를 누르면 능력치가 표시됩니다.</p>';
    const c = CLS[u.cls], t = T(u.x, u.y), r = u.hp / u.maxHp;
    const kind = u.kind ? KIND[u.kind] : null;
    const boat = onBoat(u);
    const mp = u.mpMax ? `<div class="hpline"><span>기력</span><div class="bar"><u style="width:${(u.mp / u.mpMax * 100).toFixed(0)}%;background:#a98be0"></u></div><b>${u.mp}/${u.mpMax}</b></div>` : '';
    const portrait = H[u.id] ? `<img class="p" src="assets/portraits/${u.id}.svg" alt="${u.name} 초상">` : `<img class="s" src="${spr(u)}" alt="">`;
    return `<div class="nm"><span class="sw ${u.team}">${portrait}</span><div><b>${u.name}</b>${u.leader ? '<em>총대장</em>' : ''}<small>${FAC[u.fac]} · ${kind ? kind.n + '(' + c.n + ')' : c.n}${boat ? ' · 배' : ''} · ${t.n}${t.def ? ' (방어 +' + t.def + ')' : ''}${t.heal ? ' · 회복 ' + Math.round(t.heal * 100) + '%' : ''}</small></div></div>
<div class="bars"><div class="hpline"><span>병력</span><div class="bar"><u style="width:${(r * 100).toFixed(0)}%;background:${hpColor(r)}"></u></div><b>${u.hp}/${u.maxHp}</b></div>${mp}</div>
<dl class="st"><div><dt>통솔</dt><dd>${u.st[0]}</dd></div><div><dt>무력</dt><dd>${u.st[1]}</dd></div><div><dt>지력</dt><dd>${u.st[2]}</dd></div><div><dt>민첩</dt><dd>${u.st[3]}</dd></div><div><dt>행운</dt><dd>${u.st[4]}</dd></div></dl>
<p class="sub">공격 <b>${Math.round(rawAtk(u))}</b> · 방어 <b>${u.def}</b> · 이동 <b>${u.mov}</b> · 사거리 <b>${c.min === c.max ? c.min : c.min + '~' + c.max}</b><span class="lb"></span>치명타 <b>${u.crit}%</b> · 회피 <b>${u.dodge}%</b> · 막기 <b>${u.block}%</b></p>${kind ? `<p class="note">${kind.n}: ${kind.note}</p>` : ''}${u.hid ? '<p class="note">복병: 숲·산에 숨어 적에게 보이지 않습니다. 첫 공격은 기습(피해 1.5배, 반격 없음)입니다.</p>' : u.surp ? '<p class="note">기습 준비: 첫 공격은 피해 1.5배, 반격 없음.</p>' : ''}${u.hwarang ? '<p class="note">화랑: 쓰러지면 같은 편의 사기가 올라 공격 +2.</p>' : ''}${u.flee ? '<p class="note">퇴각 중: 남쪽 끝으로 달아나려 합니다.</p>' : ''}`;
  }
  function hintText() {
    if (S.over) return '전투가 끝났습니다.';
    if (S.phase === 'enemy') return `${BATTLE.side.e}군이 움직이고 있습니다.`;
    if (S.mode === 'idle') return '행동할 아군을 눌러 선택하세요. 모든 아군이 행동하면 턴이 넘어갑니다.';
    if (S.mode === 'spell') {
      if (!S.spell) return '사용할 책략을 고르세요. 책략은 회피와 막기를 무시합니다.';
      const sp = SPELLS.find(s => s.id === S.spell);
      return `${sp.n}: ${sp.kind === 'heal' ? '초록 칸의 아군을' : '붉은 칸의 적을'} 누르세요.`;
    }
    if (S.mode === 'selected') return S.targets.length
      ? '푸른 칸으로 이동하거나, 붉게 표시된 적을 눌러 바로 공격하세요.'
      : '푸른 칸으로 이동하세요. 제자리에서 쉬려면 대기를 누르세요.';
    return S.targets.length
      ? '공격할 적을 누르세요. 공격하지 않으려면 대기를 누르세요.'
      : '사거리 안에 적이 없습니다. 대기를 누르거나 취소하고 다시 고르세요.';
  }
  function spellMenuHtml() {
    const u = S.sel;
    return SPELLS.map(sp => {
      const ok = u.mp >= sp.mp, has = ok && spellTargets(u, sp).length > 0;
      return `<button type="button" data-sp="${sp.id}" class="${S.spell === sp.id ? 'on' : ''}" ${has ? '' : 'disabled'}><span><b>${sp.n}</b> <small>${sp.where}</small></span><small>기력 ${sp.mp}${ok ? '' : ' (부족)'}</small></button>`;
    }).join('');
  }
  /* ---------- 큰 맵: 칸 크기는 12칸 폭 기준으로 고정하고, 넘치는 부분은 밀어서 본다 ---------- */
  const isBig = () => W > 12 || H_ > 12;
  function sizeBoard() {
    const bd = $('board'), st = $('stage');
    bd.style.setProperty('--k', String(W / 12));
    bd.style.setProperty('--cu', (12 / W) + 'cqw');
    st.classList.toggle('big', isBig());
    $('mini').hidden = !isBig();
  }
  function ensureVisible(x, y, force) {
    if (FAST() || !isBig()) return;
    const st = $('stage'), bd = $('board');
    const cw = bd.clientWidth / W, ch = bd.clientHeight / H_;
    const px = (x + 0.5) * cw, py = (y + 0.5) * ch, m = cw * 1.5;
    const inX = px > st.scrollLeft + m && px < st.scrollLeft + st.clientWidth - m;
    const inY = py > st.scrollTop + m && py < st.scrollTop + st.clientHeight - m;
    if (!force && inX && inY) return;
    try { st.scrollTo({ left: Math.max(0, px - st.clientWidth / 2), top: Math.max(0, py - st.clientHeight / 2), behavior: 'smooth' }); } catch (e) {}
  }
  const MINI_COL = { '.': '#8aa860', F: '#3b7d40', M: '#a39b8b', w: '#74c4da', D: '#d2bd84', W: '#2b6f9a', B: '#3282b4', X: '#6e6a59', G: '#8a5a2a', K: '#97937f', V: '#c98a5a', R: '#8a6a3a', C: '#97937f' };
  function drawMini() {
    const cv = $('mini');
    if (cv.hidden || !MAP.length) return;
    const k = Math.max(3, Math.min(8, Math.floor(96 / W)));
    cv.width = W * k; cv.height = H_ * k;
    cv.style.width = Math.max(64, Math.min(84, W * k)) + 'px';
    cv.style.height = 'auto';
    const g = cv.getContext && cv.getContext('2d');
    if (!g) return;
    for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) { g.fillStyle = MINI_COL[MAP[y][x]] || '#8aa860'; g.fillRect(x * k, y * k, k, k); }
    for (const u of S.units) {
      if (!alive(u) || (u.hid && u.team === 'e')) continue;
      g.fillStyle = u.team === 'p' ? '#2f6bff' : '#e53b3b';
      const big = u.leader || u.kind === 'cmd';
      g.fillRect(u.x * k + (big ? 0 : 1), u.y * k + (big ? 0 : 1), big ? k : Math.max(2, k - 2), big ? k : Math.max(2, k - 2));
    }
    const st = $('stage'), bd = $('board');
    if (bd.clientWidth > 0) {
      const sx = bd.clientWidth / (W * k), sy = bd.clientHeight / (H_ * k);
      g.strokeStyle = '#fff'; g.lineWidth = 1.5;
      g.strokeRect(st.scrollLeft / sx + .5, st.scrollTop / sy + .5, Math.min(W * k - 1, st.clientWidth / sx), Math.min(H_ * k - 1, st.clientHeight / sy));
    }
  }
  function miniJump(ev) {
    const cv = $('mini'), r = cv.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width * W, y = (ev.clientY - r.top) / r.height * H_;
    ensureVisible(Math.max(0, Math.min(W - 1, x - .5)), Math.max(0, Math.min(H_ - 1, y - .5)), true);
    setTimeout(drawMini, 60);
  }
  (function initPan() {
    const st = $('stage'), mini = $('mini');
    let down = null, moved = false;
    st.addEventListener('scroll', () => drawMini(), { passive: true });
    st.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !isBig()) return;
      down = { x: e.clientX, y: e.clientY, l: st.scrollLeft, t: st.scrollTop }; moved = false;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!moved && Math.hypot(dx, dy) < 7) return;
      moved = true; st.classList.add('drag');
      st.scrollLeft = down.l - dx; st.scrollTop = down.t - dy;
    });
    window.addEventListener('pointerup', () => { if (down) { down = null; st.classList.remove('drag'); } });
    st.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    let md = false;
    mini.addEventListener('pointerdown', e => { md = true; miniJump(e); e.preventDefault(); });
    mini.addEventListener('pointermove', e => { if (md) miniJump(e); });
    window.addEventListener('pointerup', () => { md = false; });
  })();
  function render() {
    sizeBoard();
    let h = '';
    cellsEl.style.gridTemplateColumns = `repeat(${W},minmax(0,1fr))`;
    cellsEl.style.gridTemplateRows = `repeat(${H_},minmax(0,1fr))`;
    $('board').style.aspectRatio = `${W} / ${H_}`;
    const inSpell = S.mode === 'spell' && S.spell;
    const heal = inSpell && SPELLS.find(s => s.id === S.spell).kind === 'heal';
    for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
      const ch = MAP[y][x], u0 = unitAt(x, y), u = u0 && u0.hid && u0.team === 'e' ? null : u0;
      const cls = ['c', 't' + (ch === '.' ? 'P' : ch)];
      if (S.moveTiles.has(key(x, y))) cls.push('mv');
      if (u && !inSpell && S.targets.includes(u)) cls.push('tg');
      if (u && inSpell && S.spellTargets.includes(u)) cls.push(heal ? 'hl' : 'tg');
      h += `<div class="${cls.join(' ')}" data-x="${x}" data-y="${y}">${u ? tok(u) : ''}</div>`;
    }
    cellsEl.innerHTML = h;
    drawMini();
    infoEl.innerHTML = infoHtml(S.sel || S.inspect);
    hintEl.textContent = hintText();
    if (S.mode === 'spell' && S.sel) { spellsEl.hidden = false; spellsEl.innerHTML = spellMenuHtml(); } else { spellsEl.hidden = true; spellsEl.innerHTML = ''; }
    logEl.innerHTML = S.log.slice(0, 8).map(t => `<li>${t}</li>`).join('');
    const lim = BATTLE.maxTurn || BATTLE.limit;
    turnEl.textContent = `제 ${S.turn}${lim ? ' / ' + lim : ''} 턴 · ${S.phase === 'player' ? BATTLE.side.p : BATTLE.side.e}${BATTLE.mode === 'waves' ? ` · 공세 ${S.cleared}/${BATTLE.goalWaves}` : ''}${BATTLE.mode === 'rout' ? ` · 퇴각 ${S.escaped}/${BATTLE.maxEscape}` : ''}`;
    turnEl.className = 'turn ' + (S.phase === 'player' ? 'p' : 'e');
    const mt = S.mor.p > 0 ? 'p' : 'e', mv = S.mor[mt];
    morEl.hidden = mv === 0;
    morEl.textContent = `${BATTLE.side[mt]}군 사기 +${mv * 2}`;
    const pl = S.phase === 'player' && !S.busy && !S.over;
    const act = pl && S.sel && (S.mode === 'selected' || S.mode === 'acting');
    bWait.disabled = !act;
    bSpell.disabled = !(act && S.sel.cls === 'sag');
    bUndo.disabled = !(pl && S.sel);
    bEnd.disabled = !pl;
    updateMenu();
  }
  function updateMenu() {
    const m = $('amenu'), bd = $('board');
    const ok = S.phase === 'player' && !S.busy && !S.over && S.sel && S.mode === 'acting';
    if (!ok) { m.hidden = true; return; }
    const u = S.sel;
    m.innerHTML = (S.targets.length ? '<p>붉은 칸의 적을 눌러 공격</p>' : '')
      + '<div class="r"><button type="button" data-a="wait">대기</button>' + (u.cls === 'sag' ? '<button type="button" data-a="spell">책략</button>' : '') + '<button type="button" data-a="undo">취소</button></div>';
    m.hidden = false;
    const bw = bd.clientWidth, bh = bd.clientHeight, cw = bw / W, ch = bh / H_, mw = m.offsetWidth, mh = m.offsetHeight;
    if (!(bw > 0 && bh > 0 && mw > 0)) { m.style.left = '4px'; m.style.top = '0px'; return; }
    const cx = (u.x + 0.5) * cw, cy = (u.y + 0.5) * ch;
    const tgSet = new Set(S.targets.map(t => t.x + ',' + t.y));
    const cellsHit = (l, t) => {
      let tg = 0, other = 0;
      const x0 = Math.floor((l + 2) / cw), x1 = Math.floor((l + mw - 2) / cw), y0 = Math.floor((t + 2) / ch), y1 = Math.floor((t + mh - 2) / ch);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        if (tgSet.has(x + ',' + y)) tg++;
        else if (unitAt(x, y)) other++;
      }
      return { tg, other };
    };
    let best = null;
    const maxL = Math.max(4, bw - mw - 4), maxT = Math.max(0, bh - mh);
    for (let t = 0; t <= maxT + 0.5; t += ch / 2) for (let l = 4; l <= maxL + 0.5; l += cw / 2) {
      const h = cellsHit(l, t);
      const dist = Math.hypot(l + mw / 2 - cx, t + mh / 2 - cy) / cw;
      const sc = h.tg * 1000 + h.other * 30 + dist + (t > cy ? 2 : 0);
      if (!best || sc < best.sc) best = { sc, l, t };
    }
    const left = best.l, top = best.t;
    m.style.left = left + 'px'; m.style.top = top + 'px';
  }
  function fillRules() {
    const cols = ['inf', 'arc', 'cav', 'sag', 'nav'];
    $('costTable').innerHTML = '<table><tr><th>지형</th>' + cols.map(c => `<th>${CLS[c].n}</th>`).join('') + '</tr>'
      + Object.keys(TERR).filter(k => k !== 'X').map(k => `<tr><th>${TERR[k].n}</th>${cols.map(c => `<td>${TERR[k].cost[c] >= NO ? '불가' : TERR[k].cost[c]}</td>`).join('')}</tr>`).join('') + '</table>'
      + '<p>숲은 방어 +2, 산·성루는 방어 +3, 성문은 +1입니다. 하천과 성벽은 건널 수 없고 여울·성문으로만 지나갑니다.</p>';
    $('spellTable').innerHTML = '<table><tr><th>책략</th><th>대상</th><th>기력</th></tr>'
      + SPELLS.map(s => `<tr><th>${s.n}</th><td>${s.where}</td><td>${s.mp}</td></tr>`).join('') + '</table>'
      + '<p>책략은 책사만 쓸 수 있고 사거리는 1~3입니다(회복계는 0~2). 화계로 숲을 태우면 황무지가 되고, 배 위의 적은 더 크게 다칩니다. 기력은 지력에 비례합니다.</p>';
  }
  function updateSub() {
    const n = t => UNITS.filter(u => u.team === t).length;
    $('sub').textContent = `${BATTLE.year} · ${BATTLE.side.p} ${UNITS.filter(u => u.team === 'p' && !u.res).length} 대 ${BATTLE.side.e} ${UNITS.filter(u => u.team === 'e' && !(u.res && u.at !== 1)).length}${UNITS.some(u => u.res && u.at > 1) ? ' (증원 이어짐)' : ''}`;
    $('goal').innerHTML = `<b>승리</b> ${BATTLE.goalWin}<br><b>패배</b> ${BATTLE.goalLose}`;
  }

  /* =====================  전투 시작과 화면 전환  ===================== */
  function loadBattle(id) {
    BATTLE = BATTLES[id];
    UNITS = buildUnits(BATTLE);
    H_ = BATTLE.map.length; W = BATTLE.map[0].length;
    for (let y = 0; y < H_; y++) MAP[y] = BATTLE.map[y].split('');
    MAP.length = H_;
    buildTerrain();
    S = {
      units: UNITS.map(derive),
      turn: 1, phase: 'player', mode: 'idle',
      sel: null, orig: null, inspect: null, prev: null,
      moveTiles: new Map(), targets: [], spell: null, spellTargets: [],
      mor: { p: 0, e: 0 }, cleared: 0, escaped: 0, busy: false, over: false, log: [], pend: [], fired: new Set()
    };
    resultEl.hidden = true; dlgEl.hidden = true;
    fxEl.innerHTML = '';
    $('bTitle').textContent = BATTLE.title;
    spawnReserves(1);
    S.pend.length = 0;
    addLog((STORY[id] && STORY[id].log) || '전투 시작.');
    updateSub();
    $('goalbox').open = window.innerWidth >= 900;
    render();
    const st = $('stage');
    const ps = UNITS.filter(u => u.team === 'p' && !u.res), ax = ps.reduce((a, u) => a + u.x + 0.5, 0) / Math.max(1, ps.length);
    const ay = ps.reduce((a, u) => a + u.y + 0.5, 0) / Math.max(1, ps.length);
    st.scrollLeft = Math.max(0, ax / W * st.scrollWidth - st.clientWidth / 2);
    st.scrollTop = Math.max(0, ay / H_ * st.scrollHeight - st.clientHeight / 2);
  }
  function addLog(t) { S.log.unshift(t); if (S.log.length > 30) S.log.pop(); }

  /* ---------- 저장 ---------- */
  let SAVE = { cleared: {}, openAll: false };
  function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.cleared) SAVE = s; } catch (e) {} }
  function writeSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {} }
  function markCleared(id) { SAVE.cleared[id] = true; writeSave(); }
  const isOpen = (nat, i) => SAVE.openAll || i === 0 || !!SAVE.cleared[nat.battles[i - 1]];

  /* ---------- 화면 ---------- */
  const VIEWS = ['vTitle', 'vMenu', 'vNation', 'vBattle'];
  function view(v) { VIEWS.forEach(id => { $(id).hidden = id !== v; }); window.scrollTo(0, 0); }
  const REGIONS = [
    { id: 'ea', glyph: '東', name: '동아시아', desc: '한국 · 중국 · 일본', ready: true, color: '#d8b25a', children: [
      { id: 'kr', glyph: '韓', name: '한국', desc: '고구려 · 백제 · 신라', ready: true, color: '#d8b25a' },
      { id: 'cn', glyph: '中', name: '중국', desc: '', ready: false },
      { id: 'jp', glyph: '日', name: '일본', desc: '', ready: false }
    ] },
    { id: 'as', glyph: '亞', name: '아시아', desc: '추후 세분화', ready: false },
    { id: 'eu', glyph: '歐', name: '유럽', desc: '추후 세분화', ready: false }
  ];
  const cardsHtml = items => items.map((it, i) => `<button type="button" class="mcard ${it.ready ? '' : 'off'}" data-i="${i}" ${it.ready ? '' : 'disabled'} style="--c:${it.color || '#8a8f9c'}"><span class="gl">${it.glyph}</span><span><b>${it.name}</b>${it.desc ? `<small>${it.desc}</small>` : ''}${it.pr ? `<em class="pr">${it.pr}</em>` : ''}</span>${it.ready ? (it.badge ? `<span class="rdy">${it.badge}</span>` : '') : '<span class="soonb">준비 중</span>'}</button>`).join('');
  let menuItems = [], menuPick = null, menuBack = null;
  function showMenu(o) {
    view('vMenu');
    $('mTitle').textContent = o.title; $('mSub').textContent = o.sub || ''; $('mCrumb').textContent = o.crumb || '';
    menuItems = o.items; menuPick = o.pick; menuBack = o.back;
    $('mGrid').innerHTML = cardsHtml(o.items);
  }
  function showTitle() {
    view('vTitle');
    $('rGrid').innerHTML = cardsHtml(REGIONS.map(r => ({ ...r, badge: r.ready ? '플레이 가능' : '' })));
    $('openAll').checked = !!SAVE.openAll;
  }
  function showRegion(r) {
    showMenu({ title: r.name, sub: '나라를 골라 주세요. 지금은 한국만 일부 플레이할 수 있습니다.', crumb: '전쟁의 달인 › ' + r.name, items: r.children.map(c => ({ ...c, badge: c.ready ? '플레이 가능' : '' })),
      pick: c => { if (c.id === 'kr') showKorea(); }, back: showTitle });
  }
  function showKorea() {
    const gl = { gog: '麗', bae: '濟', sil: '羅' };
    showMenu({ title: '한국', sub: '어느 나라의 역사 속 전투를 치를까요? 나라마다 세 전투가 시대 순서대로 이어집니다.', crumb: '전쟁의 달인 › 동아시아 › 한국',
      items: NATIONS.map(n => ({ glyph: gl[n.id], name: n.name, desc: NATION_STORY[n.id].tag, ready: true, color: n.color, pr: `클리어 ${n.battles.filter(b => SAVE.cleared[b]).length} / ${n.battles.length}` })),
      pick: (_, i) => showNation(NATIONS[i].id, true), back: () => showRegion(REGIONS[0]) });
  }
  let curNation = null;
  async function showNation(id, withIntro) {
    curNation = NATIONS.find(n => n.id === id);
    const ns = NATION_STORY[id];
    view('vNation');
    $('nName').textContent = curNation.name; $('nName').style.color = curNation.color;
    $('nBg').textContent = ns.bg;
    renderBattleList();
    if (withIntro && ns.intro && !SAVE['seen_' + id]) { SAVE['seen_' + id] = true; writeSave(); await playScene(ns.intro); }
  }
  function renderBattleList() {
    const n = curNation, ns = NATION_STORY[n.id];
    $('nProg').textContent = `클리어 ${n.battles.filter(b => SAVE.cleared[b]).length} / ${n.battles.length}`;
    let h = '';
    n.battles.forEach((bid, i) => {
      const b = BATTLES[bid], open = isOpen(n, i), st = STORY[bid] || {};
      if (i > 0 && ns.flow && ns.flow[i - 1]) h += `<div class="flow">${ns.flow[i - 1]}</div>`;
      h += `<button type="button" class="bcard ${open ? '' : 'off'}" data-b="${bid}" style="--c:${n.color}" ${open ? '' : 'disabled'}>${SAVE.cleared[bid] ? '<span class="ok">클리어</span>' : (open ? '' : '<span class="lock">이전 전투를 클리어하면 열립니다</span>')}<span class="yr">${b.year}</span><b>${b.title}</b><small>${st.summary || ''}</small></button>`;
    });
    $('bList').innerHTML = h;
  }
  function showBrief(id) {
    const b = BATTLES[id], st = STORY[id] || {};
    $('brTitle').textContent = b.title; $('brYear').textContent = `${b.year} · ${b.side.p} 대 ${b.side.e}`;
    $('brIntro').textContent = st.intro || '';
    $('brWin').innerHTML = '<b>승리 조건</b> ' + b.goalWin; $('brLose').innerHTML = '<b>패배 조건</b> ' + b.goalLose;
    $('brHist').textContent = st.history || '';
    $('brGo').dataset.id = id; $('brGo').dataset.nation = b.nation;
    $('brief').hidden = false; $('brGo').focus();
  }
  async function startBattle(id) {
    $('brief').hidden = true;
    view('vBattle');
    loadBattle(id);
    S.busy = true; render();
    await playScene((STORY[id] || {}).pre);
    S.busy = false; render();
  }

  cellsEl.addEventListener('click', ev => {
    const c = ev.target.closest('.c');
    if (c) onCell(+c.dataset.x, +c.dataset.y);
  });
  spellsEl.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-sp]');
    if (b) pickSpell(b.dataset.sp);
  });
  bWait.addEventListener('click', waitSel);
  bSpell.addEventListener('click', openSpell);
  bUndo.addEventListener('click', cancel);
  bEnd.addEventListener('click', endPlayerTurn);
  $('amenu').addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]'); if (!b) return;
    ev.stopPropagation();
    if (b.dataset.a === 'wait') waitSel(); else if (b.dataset.a === 'spell') openSpell(); else cancel();
  });
  const dockEl = $('dock');
  const setDockH = () => document.body.style.setProperty('--dockh', dockEl.offsetHeight + 'px');
  if (window.ResizeObserver) new ResizeObserver(setDockH).observe(dockEl);
  window.addEventListener('resize', () => { if (S && !S.over && !$('amenu').hidden) updateMenu(); });
  $('rGrid').addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (!b) return; const r = REGIONS[+b.dataset.i]; if (r.ready) showRegion(r); });
  $('mGrid').addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b && !b.disabled) menuPick(menuItems[+b.dataset.i], +b.dataset.i); });
  $('mBack').addEventListener('click', () => menuBack && menuBack());
  $('bList').addEventListener('click', ev => { const b = ev.target.closest('[data-b]'); if (b && !b.disabled) showBrief(b.dataset.b); });
  $('nBack').addEventListener('click', showKorea);
  $('brGo').addEventListener('click', () => startBattle($('brGo').dataset.id));
  $('brBack').addEventListener('click', () => { $('brief').hidden = true; });
  const toList = () => { resultEl.hidden = true; dlgEl.hidden = true; showNation(curNation ? curNation.id : 'gog', false); };
  $('bBack').addEventListener('click', toList);
  $('rList').addEventListener('click', toList);
  $('rAgain').addEventListener('click', () => { resultEl.hidden = true; startBattle(BATTLE.id); });
  $('rNext').addEventListener('click', () => { resultEl.hidden = true; showBrief($('rNext').dataset.id); });
  $('openAll').addEventListener('change', ev => { SAVE.openAll = ev.target.checked; writeSave(); });
  $('resetSave').addEventListener('click', () => { if (confirm('클리어 기록을 모두 지울까요?')) { SAVE = { cleared: {}, openAll: false }; writeSave(); showTitle(); } });

  window.__g = {
    get S() { return S; }, get MAP() { return MAP; }, get BATTLE() { return BATTLE; }, BATTLES, NATIONS, STORY, H, FAC,
    loadBattle, spawnReserves, healAt, revealCheck, SPELLS, CLS, TERR, onCell, reach, targetsFrom, spellTargets, spellBonus, openSpell, pickSpell, waitSel, cancel, endPlayerTurn, damage,
    get SAVE() { return SAVE; }, showNation, showBrief, startBattle, showTitle
  };
  fillRules();
  loadSave();
  showTitle();
  // 주소 뒤에 #b=전투id (바로 전투), #n=나라id (전투 목록), #brief=전투id (개요) 로 바로 이동할 수 있습니다.
  const hm = location.hash.match(/^#(b|n|brief|scene)=(\w+)/);
  if (hm) {
    if (hm[1] === 'n' && NATIONS.some(n => n.id === hm[2])) showNation(hm[2], false);
    else if (BATTLES[hm[2]]) {
      curNation = NATIONS.find(n => n.id === BATTLES[hm[2]].nation);
      if (hm[1] === 'brief') { showNation(curNation.id, false); showBrief(hm[2]); }
      else if (hm[1] === 'scene') startBattle(hm[2]);
      else { view('vBattle'); loadBattle(hm[2]); }
    }
  }
})();
</script>
