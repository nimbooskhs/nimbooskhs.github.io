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
    if (!S.sel || S.busy || S.over || !canCast(S.sel)) return;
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
    triggerCheck();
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
  function distMapTo(units, cls, ban) {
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
        if (ban && ban.includes(MAP[ny][nx])) continue;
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
    const dmap = distMapTo(exits, e.cls, clsOf(e).ban);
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
  // 적 도사: 매 턴 책략 한 번(혼란계·약화계)을 쓴다
  function aiSpell(e, rm, players) {
    const sps = spellsOf(e).filter(sp => (sp.kind === 'conf' || sp.kind === 'weak') && e.mp >= sp.mp);
    if (!sps.length) return false;
    let best = null;
    for (const k of rm.keys()) {
      const [x, y] = k.split(',').map(Number);
      for (const p of players) {
        const d = manh(x, y, p.x, p.y);
        if (d < SPELL_RANGE[0] || d > SPELL_RANGE[1]) continue;
        for (const sp of sps) {
          if ((sp.kind === 'conf' && p.conf > 0) || (sp.kind === 'weak' && p.wk > 0)) continue;
          const sc = (sp.kind === 'conf' ? 9 : 6) + p.atk * 0.6 + (p.leader ? 6 : 0) + d * 0.7;
          if (!best || sc > best.sc) best = { x, y, p, sp, sc };
        }
      }
    }
    if (!best) return false;
    e.x = best.x; e.y = best.y; e.mp -= best.sp.mp;
    applySpell(e, best.sp, best.p);
    e.hid = false; e.surp = false;
    return true;
  }
  function aiAct(e) {
    const players = S.units.filter(u => u.team === 'p' && alive(u) && !u.hid);
    if (!players.length) return;
    if (e.flee) { fleeAct(e); return; }
    const woke = e.aggro && players.some(p => manh(p.x, p.y, e.x, e.y) <= e.aggro);
    const holding = e.hold && !e.hurt && S.turn < e.holdUntil && !woke;
    const rm = holding ? new Map([[key(e.x, e.y), 0]]) : reach(e);
    const ec = clsOf(e);
    if (e.sp === 'ds' && !holding && aiSpell(e, rm, players)) return;
    let best = null;
    for (const k of rm.keys()) {
      const [x, y] = k.split(',').map(Number);
      if (ec.still && (x !== e.sx || y !== e.sy)) continue;
      for (const p of players) {
        const d = manh(x, y, p.x, p.y);
        if (d < ec.min || d > ec.max) continue;
        const dm = damage(e, p, p.x, p.y, x, y);
        const kill = dm >= p.hp;
        let counter = 0;
        const pc = clsOf(p);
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
    const dmap = distMapTo(e.dest ? [e.dest] : players, e.cls, clsOf(e).ban);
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
    S.units.forEach(u => { u.sx = u.x; u.sy = u.y; if (u.team === 'p' && u.wk > 0) u.wk--; if (u.team === 'e' && u.shd > 0) u.shd--; });
    revealCheck();
    healAt('e');
    render();
    for (const e of S.units.filter(u => u.team === 'e' && alive(u))) {
      if (e.hid) continue;
      if (e.conf > 0) { e.conf--; addLog(`${e.name}은(는) 혼란에 빠져 움직이지 못한다`); continue; }
      await sleep(380);
      if (S.over) return;
      if (!alive(e)) continue;
      ensureVisible(e.x, e.y);
      aiAct(e);
      revealCheck();
      triggerCheck();
      render();
      if (checkEnd()) return;
      if (S.pend.length) { await runPend(); render(); if (S.over) return; }
      await sleep(380);
    }
    S.units.forEach(u => { if (u.team === 'e' && u.wk > 0) u.wk--; if (u.team === 'p' && u.shd > 0) u.shd--; });
    S.turn++;
    const m = BATTLE.mode;
    if (m === 'survive' || m === 'waves') {
      if (S.turn > BATTLE.maxTurn) { finish(true, `${BATTLE.maxTurn}턴을 버텨냈습니다.`); return; }
    } else if (BATTLE.limit && S.turn > BATTLE.limit) { finish(false, `${BATTLE.limit}턴 안에 목표를 이루지 못했습니다.`); return; }
    spawnReserves(S.turn);
    runEvents(S.turn);
    queueTurn(S.turn);
    S.units.forEach(u => {
      u.done = false; u.sx = u.x; u.sy = u.y;
      if (u.team === 'p' && alive(u) && u.conf > 0) { u.conf--; u.done = true; addLog(`${u.name}은(는) 혼란에 빠져 이번 턴 움직이지 못한다`); }
    });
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
  const sprOld = u => ['ac', 'km', 'sr', 'nb', 'ds', 'jj', 'cj', 'ss'].includes(u.sp) && !u.sprite ? `assets/units/${u.sp}-${u.fac}.svg` : `assets/units/${u.cls === 'nav' ? 'ship' : u.cls}-${u.sprite || u.fac}.svg`;
  // 레트로 도트 병사: 내장 그림(PXD)이 있으면 쓰고, 없으면 예전 그림을 쓴다
  const PXFAC = new Set(Object.keys(PXD).filter(k => k.startsWith('sw-')).map(k => k.slice(3)));
  function pxKind(u) {
    const hero = !!(u.id && H[u.id]);
    if (u.cls === 'cav' || u.cls === 'gm') return hero || u.cls === 'gm' ? 'cL' : u.sp === 'gs' ? 'cb' : (['hcv','km','ss','cg','jcg','cj','dj','tc','ht','dm'].includes(u.sp) ? 'ch' : 'cl');
    if (u.cls === 'inf') return hero ? 'ld' : (['jj','mj','sj','gsd','gsc'].includes(u.sp) ? 'hv' : u.sp === 'lsp' ? 'sp' : 'sw');
    if (u.cls === 'arc') return 'bw';
    if (u.cls === 'sag') return 'sg';
    if (u.cls === 'nav') return 'nv';
    return null;
  }
  const REALV = /[?&]real=1/.test(location.search);
  const spr = u => {
    if (pxOn()) {
      if (u.pc && u.look && PXD['pc' + u.look]) return PXD['pc' + u.look];
      if (!u.pc && u.id && PXD['h-' + u.id]) return PXD['h-' + u.id];
      if (!u.pc) { const k = pxKind(u), f = PXFAC.has(u.fac) ? u.fac : null; if (k && f && PXD[k + '-' + f]) return PXD[k + '-' + f]; }
    }
    return sprOld(u);
  };
  function tok(u) {
    const r = u.hp / u.maxHp;
    const chipp = REALV && u.ch && !u.pc && typeof PIMG !== 'undefined' && PIMG[u.id];
    const cls = ['tok', u.team, u.ch ? 'hero' : '', chipp ? 'chipp' : '', u.leader && u.ch ? 'ldr' : '', u.done ? 'done' : '', u === S.sel ? 'sel' : '', onBoat(u) ? 'boat' : '', u.hid ? 'hid' : '', (MAP[u.y] && MAP[u.y][u.x] === 'F') ? 'infor' : '', (pxOn() && !u.pc && (pxKind(u) || '')) ? 'k-' + (u.id && H[u.id] && u.sp === 'gs' ? 'cb' : pxKind(u)) : ''].join(' ');
    return `<div class="${cls}"><img class="spr" src="${chipp ? 'assets/portraits/' + u.id + '.webp' : spr(u)}" alt="">${u.ch ? `<b class="ech">${u.ch}</b>` : ''}${u.hid ? '<i class="hidtag">복병</i>' : u.conf > 0 ? '<i class="hidtag">혼란</i>' : u.wk > 0 ? '<i class="hidtag">약화</i>' : u.shd > 0 ? '<i class="hidtag">둔갑</i>' : ''}<b class="hp"><u style="width:${(r * 100).toFixed(0)}%;background:${hpColor(r)}"></u></b></div>`;
  }
  function infoHtml(u) {
    if (!u) return '<p class="muted">부대를 누르면 능력치가 표시됩니다.</p>';
    const c = clsOf(u), t = T(u.x, u.y), r = u.hp / u.maxHp;
    const kind = u.kind ? KIND[u.kind] : null;
    const boat = onBoat(u);
    const mp = u.mpMax ? `<div class="hpline"><span>기력</span><div class="bar"><u style="width:${(u.mp / u.mpMax * 100).toFixed(0)}%;background:#a98be0"></u></div><b>${u.mp}/${u.mpMax}</b></div>` : '';
    const portrait = u.pc ? `<img class="p" src="${looksSrc(u.look)}" alt="${u.name} 초상">` : H[u.id] ? `<img class="p" src="${pBust(u.id)}" alt="${u.name} 초상">` : `<img class="s" src="${spr(u)}" alt="">`;
    return `<div class="nm"><span class="sw ${u.team}">${portrait}</span><div><i class="cls">${c.n}${u.sp && SPEC[u.sp] && SPEC[u.sp].base ? ' · ' + CLS[SPEC[u.sp].base].n + '계열' : ''}</i><b>${(() => { const f = fullName(u), m = f.match(/^(.+?)(\(.+\))$/); return m ? m[1] + '<span class="ttl">' + m[2] + '</span>' : f; })()}</b>${u.leader ? '<em>총대장</em>' : ''}<small>${u.lv ? 'Lv ' + u.lv + (u.xp !== undefined && u.team === 'p' ? ' (' + u.xp + '/' + xpNeed(u.lv) + ')' : '') + ' · ' : ''}${FAC[u.fac]}${kind ? ' · ' + kind.n : ''}${boat ? ' · 배' : ''} · ${t.n}${t.def ? ' (방어 +' + t.def + ')' : ''}${t.heal ? ' · 회복 ' + Math.round(t.heal * 100) + '%' : ''}</small></div></div>
<div class="bars"><div class="hpline"><span>병력</span><div class="bar"><u style="width:${(r * 100).toFixed(0)}%;background:${hpColor(r)}"></u></div><b>${u.hp}/${u.maxHp}</b></div>${mp}</div>
<dl class="st"><div><dt>통솔</dt><dd>${effSt(u)[0]}</dd></div><div><dt>무력</dt><dd>${effSt(u)[1]}</dd></div><div><dt>지력</dt><dd>${effSt(u)[2]}</dd></div><div><dt>민첩</dt><dd>${effSt(u)[3]}</dd></div><div><dt>행운</dt><dd>${effSt(u)[4]}</dd></div></dl>
<p class="sub">공격 <b>${Math.round(rawAtk(u))}</b> · 방어 <b>${u.def}</b> · 이동 <b>${u.mov}</b> · 사거리 <b>${c.min === c.max ? c.min : c.min + '~' + c.max}</b><span class="lb"></span>치명타 <b>${u.crit}%</b> · 회피 <b>${u.dodge}%</b> · 막기 <b>${u.block}%</b></p>${u.sp && SPEC[u.sp] ? `<p class="note">병종 · ${SPEC[u.sp].n}: ${SPEC[u.sp].note}</p>` : ''}${kind ? `<p class="note">인물 · ${kind.n}: ${kind.note}</p>` : ''}${u.hid ? '<p class="note">복병: 숲·산에 숨어 적에게 보이지 않습니다. 첫 공격은 기습(피해 1.5배, 반격 없음)입니다.</p>' : u.surp ? '<p class="note">기습 준비: 첫 공격은 피해 1.5배, 반격 없음.</p>' : ''}${u.hwarang ? '<p class="note">화랑: 쓰러지면 같은 편의 사기가 올라 공격 +2.</p>' : ''}${u.flee ? '<p class="note">퇴각 중: 남쪽 끝으로 달아나려 합니다.</p>' : ''}`;
  }
  function hintText() {
    if (S.over) return '전투가 끝났습니다.';
    if (S.phase === 'enemy') return `${BATTLE.side.e}군이 움직이고 있습니다.`;
    if (S.mode === 'idle') return '행동할 아군을 눌러 선택하세요. 모든 아군이 행동하면 턴이 넘어갑니다.';
    if (S.mode === 'spell') {
      if (!S.spell) return '사용할 책략을 고르세요. 책략은 회피와 막기를 무시합니다.';
      const sp = SPELLS.find(s => s.id === S.spell);
      return `${sp.n}: ${sp.kind === 'heal' || sp.kind === 'shield' ? '초록 칸의 아군을' : '붉은 칸의 적을'} 누르세요.`;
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
    return spellsOf(u).map(sp => {
      const ok = u.mp >= sp.mp, has = ok && spellTargets(u, sp).length > 0;
      return `<button type="button" data-sp="${sp.id}" class="${S.spell === sp.id ? 'on' : ''}" ${has ? '' : 'disabled'}><span><b>${sp.n}</b> <small>${sp.where}</small></span><small>기력 ${sp.mp}${ok ? '' : ' (부족)'}</small></button>`;
    }).join('');
  }
  /* ---------- 큰 맵: 칸 크기는 12칸 폭 기준으로 고정하고, 넘치는 부분은 밀어서 본다 ---------- */
  let ZOOM = 1;
  try { const z = parseFloat(localStorage.getItem('jw_zoom')); if ([.25, .5, .75, 1].includes(z)) ZOOM = z; } catch (e) {}
  const isBig = () => W * ZOOM > 12.001 || H_ * ZOOM > 12.001;
  function syncZoomBar() {
    document.querySelectorAll('#zoombar button').forEach(b => b.classList.toggle('on', parseFloat(b.dataset.z) === ZOOM));
  }
  function setZoom(z) {
    const st = $('stage');
    const fx = (st.scrollLeft + st.clientWidth / 2) / Math.max(1, st.scrollWidth), fy = (st.scrollTop + st.clientHeight / 2) / Math.max(1, st.scrollHeight);
    ZOOM = z; try { localStorage.setItem('jw_zoom', String(z)); } catch (e) {}
    syncZoomBar(); render();
    st.scrollLeft = Math.max(0, fx * st.scrollWidth - st.clientWidth / 2);
    st.scrollTop = Math.max(0, fy * st.scrollHeight - st.clientHeight / 2);
  }
  document.querySelectorAll('#zoombar button').forEach(b => b.addEventListener('click', () => setZoom(parseFloat(b.dataset.z))));
  function sizeBoard() {
    const bd = $('board'), st = $('stage');
    syncZoomBar();
    bd.style.setProperty('--k', String(W / 12 * ZOOM));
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
  // 책략 이펙트: 시전자 주변 빛 + 대상 칸 효과, 배경을 어둡게 해 두 부대만 돋보이게 한다
  function playSpellFx() {
    const L = SPFX.splice(0);
    if (!L.length || FAST() || !pxOn()) return;
    const bd = $('board'); bd.classList.add('spdim'); setTimeout(() => bd.classList.remove('spdim'), 380 + L.length * 520);
    const mk = (cls, x, y, st, dur) => { const d = document.createElement('i'); d.className = 'sfx ' + cls; d.style.left = ((x + .5) / W * 100) + '%'; d.style.top = ((y + .5) / H_ * 100) + '%'; if (st) Object.assign(d.style, st); fxEl.appendChild(d); setTimeout(() => d.remove(), dur || 1100); return d; };
    const rr = (a, b) => a + Math.random() * (b - a);
    L.forEach((f, i) => setTimeout(() => {
      const [tx, ty] = f.d, col = { fire: 'cast-r', water: 'cast-b', earth: 'cast-y', wind: 'cast-w', heal: 'cast-g', confuse: 'cast-v', weak: 'cast-p', shield: 'cast-b' }[f.id] || 'cast-w';
      mk('cast ' + col, f.a[0], f.a[1], null, 800);
      if (f.id === 'fire') for (let k = 0; k < 7; k++) mk('fl', tx, ty, { '--dx': rr(-.38, .38) + 'em', animationDelay: rr(0, .3) + 's' }, 1300);
      else if (f.id === 'water') { mk('wv', tx, ty, null, 1100); mk('wv w2', tx, ty, { animationDelay: '.18s' }, 1200); }
      else if (f.id === 'earth') for (let k = 0; k < 6; k++) mk('rk', tx, ty, { '--dx': rr(-.4, .4) + 'em', animationDelay: rr(0, .35) + 's' }, 1300);
      else if (f.id === 'wind') for (let k = 0; k < 3; k++) mk('wd', tx, ty, { '--dy': rr(-.3, .3) + 'em', animationDelay: k * .12 + 's' }, 1000);
      else if (f.kind === 'heal') for (let k = 0; k < 8; k++) mk('sp', tx, ty, { '--dx': rr(-.4, .4) + 'em', animationDelay: rr(0, .5) + 's' }, 1400);
      else if (f.kind === 'conf') mk('cf', tx, ty, null, 1500);
      else if (f.kind === 'weak') mk('fg', tx, ty, null, 1300);
      else if (f.kind === 'shield') mk('sh', tx, ty, null, 1200);
    }, i * 520));
  }
  // 공격·피격·막기·회피·반격 연출(몸 전체를 움직이는 간단한 동작)
  function playMotions() {
    const list = MOT.splice(0);
    if (!list.length || !pxOn() || FAST()) return;
    const tk = p => cellsEl.querySelector(`.c[data-x="${p[0]}"][data-y="${p[1]}"] .tok`);
    list.forEach((m, i) => {
      const base = i * 560, a = tk(m.a), d = tk(m.d);
      const sx = Math.sign(m.d[0] - m.a[0]), sy = Math.sign(m.d[1] - m.a[1]) || 0;
      if (a && a.animate) a.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${sx * 55}%,${sy * 55}%) scale(1.1)`, offset: .4 }, { transform: 'translate(0,0)' }], { duration: 360, delay: base, easing: 'ease-out' });
      if (!d || !d.animate) return;
      const t0 = base + 150;
      if (m.t === 'miss') d.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${sy ? 28 : 0}%,${sy ? 0 : 28}%)`, opacity: .6, offset: .4 }, { transform: 'translate(0,0)', opacity: 1 }], { duration: 340, delay: t0 });
      else if (m.t === 'blk') d.animate([{ transform: 'translate(0,0) scale(1)', filter: 'none' }, { transform: `translate(${sx * 5}%,${sy * 5}%) scale(1.14)`, filter: 'brightness(1.5) drop-shadow(0 0 5px #9fd0ff)', offset: .3 }, { transform: 'translate(0,0) scale(1)', filter: 'none' }], { duration: 420, delay: t0 });
      else d.animate([{ transform: 'translate(0,0)', filter: 'none' }, { transform: `translate(${sx * 14}%,${sy * 14}%)`, filter: 'brightness(2.4) saturate(.2)', offset: .2 }, { transform: `translate(${sx * -6}%,${sy * -6}%)`, offset: .5 }, { transform: `translate(${sx * 4}%,${sy * 4}%)`, offset: .75 }, { transform: 'translate(0,0)', filter: 'none' }], { duration: m.k ? 460 : 340, delay: t0 });
    });
  }
  // 아군을 고르면 그 부대가 정보창에 가려지지 않게 화면을 옮긴다
  let lastFocus = null;
  function focusSel() {
    const u = S.sel;
    if (!u) { lastFocus = null; return; }
    const id = u.id || u.name + u.x + u.y;
    if (lastFocus === id + ':' + u.x + ',' + u.y) return;
    lastFocus = id + ':' + u.x + ',' + u.y;
    setTimeout(() => {
      try {
        ensureVisible(u.x, u.y, true);
        const el = cellsEl.querySelector(`.c[data-x="${u.x}"][data-y="${u.y}"]`), dk = $('dock');
        if (!el || !dk || getComputedStyle(dk).position !== 'fixed') return;
        const r = el.getBoundingClientRect(), top = dk.getBoundingClientRect().top;
        const vis = top - 4, want = vis * .42;
        if (r.bottom > vis - r.height * .6 || r.top < r.height) window.scrollBy({ top: r.top + r.height / 2 - want, behavior: 'smooth' });
      } catch (e) {}
    }, 90);
  }
  function render() {
    revealLoyal();
    sizeBoard();
    let h = '';
    cellsEl.style.gridTemplateColumns = `repeat(${W},minmax(0,1fr))`;
    cellsEl.style.gridTemplateRows = `repeat(${H_},minmax(0,1fr))`;
    $('board').style.aspectRatio = `${W} / ${H_}`;
    const inSpell = S.mode === 'spell' && S.spell;
    const heal = inSpell && ['heal', 'shield'].includes(SPELLS.find(s => s.id === S.spell).kind);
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
    playMotions();
    playSpellFx();
    focusSel();
    infoEl.innerHTML = infoHtml(S.sel || S.inspect);
    if (!infoEl.__tg) { infoEl.__tg = 1; infoEl.addEventListener('click', () => infoEl.classList.toggle('open')); }
    hintEl.textContent = hintText();
    if (S.mode === 'spell' && S.sel) { spellsEl.hidden = false; spellsEl.innerHTML = spellMenuHtml(); } else { spellsEl.hidden = true; spellsEl.innerHTML = ''; }
    logEl.innerHTML = S.log.slice(0, 8).map(t => `<li>${t}</li>`).join('');
    { const ll = document.getElementById('logLast'); if (ll) ll.textContent = S.log[0] || '아직 기록이 없습니다'; }
    const lim = BATTLE.maxTurn || BATTLE.limit;
    turnEl.textContent = `제 ${S.turn}${lim ? ' / ' + lim : ''} 턴 · ${S.phase === 'player' ? BATTLE.side.p : BATTLE.side.e}${BATTLE.mode === 'waves' ? ` · 공세 ${S.cleared}/${BATTLE.goalWaves}` : ''}${BATTLE.mode === 'rout' ? ` · 퇴각 ${S.escaped}/${BATTLE.maxEscape}` : ''}`;
    turnEl.className = 'turn ' + (S.phase === 'player' ? 'p' : 'e');
    const mt = S.mor.p > 0 ? 'p' : 'e', mv = S.mor[mt];
    morEl.hidden = mv === 0;
    morEl.textContent = `${BATTLE.side[mt]}군 사기 +${mv * 2}`;
    const pl = S.phase === 'player' && !S.busy && !S.over;
    const act = pl && S.sel && (S.mode === 'selected' || S.mode === 'acting');
    bWait.disabled = !act;
    bSpell.disabled = !(act && canCast(S.sel));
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
      + '<div class="r"><button type="button" data-a="wait">대기</button>' + (canCast(u) ? '<button type="button" data-a="spell">책략</button>' : '') + '<button type="button" data-a="undo">취소</button></div>';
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
      + '<p>숲은 방어 +2, 산·성루는 방어 +3, 성문은 +1입니다. 하천과 성벽은 건널 수 없고 여울·성문으로만 지나갑니다.</p>'
      + '<p>사거리: 보병·기병 1칸, 책사 계열 1~2칸(기력이 없어도 지력으로 술법 타격), 궁병 2~3칸, 궁기병 2칸(이동·상성·지형은 기병과 같음), 신궁장 2~4칸, 노병 2~3칸(제자리에서만 사격).</p>'
      + '<p>전차병은 숲·산·여울·대하를 지나지 못하고, 도사는 약화계(적 공격 -2)와 둔갑(아군 방어 +2)을 2턴 동안 겁니다. 적 도사도 책략을 씁니다.</p>';
    $('spellTable').innerHTML = '<table><tr><th>책략</th><th>대상</th><th>기력</th></tr>'
      + SPELLS.map(s => `<tr><th>${s.n}</th><td>${s.where}</td><td>${s.mp}</td></tr>`).join('') + '</table>'
      + '<p>책략은 책사만 쓸 수 있고 사거리는 1~3입니다(회복계는 0~2). 화계는 성문·성루·요새·성채 위의 적에게도 쓸 수 있고(성벽 뒤에 숨은 적을 불로 몰아낼 수 있습니다), 숲을 태우면 황무지가 되며, 배 위의 적은 더 크게 다칩니다. 기력은 지력에 비례합니다.</p>';
  }
  function updateSub() {
    const n = t => UNITS.filter(u => u.team === t).length;
    $('sub').textContent = `${BATTLE.year} · ${BATTLE.side.p} ${UNITS.filter(u => u.team === 'p' && !u.res).length} 대 ${BATTLE.side.e} ${UNITS.filter(u => u.team === 'e' && !(u.res && u.at !== 1)).length}${UNITS.some(u => u.res && u.at > 1) ? ' (증원 이어짐)' : ''}`;
    const tgNote = tg => tg.note || (tg.type === 'duel' ? `${tg.a ? tg.a.map(i => H[i].name).join('·') : '아군 장수'}이(가) ${H[tg.b].name}와(과) 맞닿으면 일기토가 벌어진다. 아군이 이기면 ${tg.result === 'retreat' ? (S.units.find(u => u.id === tg.b && u.leader) ? '적 총대장이 물러나 전투가 끝난다' : '적장이 퇴각한다') : '적장은 병력이 크게 줄고 2턴간 혼란에 빠진다'}(결과는 일기토가 끝난 뒤 적용)` : '');
    const notes = (BATTLE.triggers || []).map(tg => `<br><b>${tg.type === 'duel' ? '일기토' : '이벤트'}</b> ${tgNote(tg)}`).join('');
    const strat = (BATTLE.strategy || []).map(x => `<br><b>전략</b> ${x}`).join('');
    $('goal').innerHTML = `<b>승리</b> ${BATTLE.goalWin}<br><b>패배</b> ${BATTLE.goalLose}${strat}${notes}`;
  }

  /* =====================  전투 시작과 화면 전환  ===================== */
  function loadBattle(id) {
    BATTLE = BATTLES[id];
    if (!GAME) { GAME = defaultGame(); SAVE = GAME; }
    if (SAVE.asjName) H.asj.name = SAVE.asjName;
    if (id === 'gog_ansi' && !SAVE.asjAsked && typeof window.prompt === 'function') {
      try {
        const v = (window.prompt('안시성주의 이름을 정해 주세요.\n(사료에는 이름이 없고, 야사에서는 양만춘이라 부릅니다)', SAVE.asjName || '양만춘') || '').trim();
        SAVE.asjName = (v || '양만춘').slice(0, 8);
      } catch (e) { SAVE.asjName = SAVE.asjName || '양만춘'; }
      SAVE.asjAsked = true; H.asj.name = SAVE.asjName || '양만춘';
      try { autosave(); } catch (e) {}
    }
    H_ = BATTLE.map.length; W = BATTLE.map[0].length;
    for (let y = 0; y < H_; y++) MAP[y] = BATTLE.map[y].split('');
    MAP.length = H_;
    UNITS = prepareUnits(buildUnits(BATTLE));
    buildTerrain();
    S = {
      units: UNITS.map(derive),
      turn: 1, phase: 'player', mode: 'idle',
      sel: null, orig: null, inspect: null, prev: null,
      moveTiles: new Map(), targets: [], spell: null, spellTargets: [],
      mor: { p: 0, e: 0 }, gain: {}, cleared: 0, escaped: 0, busy: false, over: false, log: [], pend: [], fired: new Set()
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

  /* ---------- 진행 기록: 주인공·레벨·저장은 game.js ---------- */
  let SAVE = defaultGame();
  const isOpen = (nat, i) => i === 0 || !!SAVE.cleared[nat.battles[i - 1]];

  /* ---------- 화면 ---------- */
  const VIEWS = ['vStart', 'vCreate', 'vTitle', 'vEra', 'vChap', 'vMenu', 'vNation', 'vBattle'];
  function view(v) { VIEWS.forEach(id => { $(id).hidden = id !== v; }); window.scrollTo(0, 0); }
  const ERAS = [
    { id: 'sg', glyph: '三', name: '삼국시대', desc: '고구려에서 시작해 천계로 이어집니다', nation: 'sg', color: '#d8b25a' },
    { id: 'nb', glyph: '南', name: '남북국시대', desc: '통일신라 · 발해', color: '#8a8f9c' },
    { id: 'hs', glyph: '後', name: '후삼국시대', desc: '후백제 · 태봉 · 신라', color: '#8a8f9c' },
    { id: 'gr', glyph: '高', name: '고려시대', color: '#8a8f9c' },
    { id: 'js', glyph: '朝', name: '조선시대', color: '#8a8f9c' },
    { id: 'gd', glyph: '近', name: '근대', color: '#8a8f9c' },
    { id: 'hd', glyph: '現', name: '현대', color: '#8a8f9c' }
  ];
  const cardsHtml = items => items.map((it, i) => `<button type="button" class="mcard ${it.ready ? '' : 'off'}" data-i="${i}" ${it.ready ? '' : 'disabled'} style="--c:${it.color || '#8a8f9c'}"><span class="gl">${it.glyph}</span><span><b>${it.name}</b>${it.desc ? `<small>${it.desc}</small>` : ''}${it.pr ? `<em class="pr">${it.pr}</em>` : ''}</span>${it.ready ? (it.badge ? `<span class="rdy">${it.badge}</span>` : '') : '<span class="soonb">준비 중</span>'}</button>`).join('');
  let menuItems = [], menuPick = null, menuBack = null;
  function showMenu(o) {
    view('vMenu');
    $('mTitle').textContent = o.title; $('mSub').textContent = o.sub || ''; $('mCrumb').textContent = o.crumb || '';
    menuItems = o.items; menuPick = o.pick; menuBack = o.back;
    $('mGrid').innerHTML = cardsHtml(o.items);
  }
  const PCIMG = { 15: 'webp' };
  const looksSrc = n => PURI('pc' + n, PCIMG[n]);
    function showStart() {
    view('vStart');
    const any = [1, 2, 3].some(i => readSlot(i));
    $('stLoad').disabled = !any;
  }
  function contInfo() {
    const n = NATIONS.find(x => x.id === 'sg'), i = n.battles.findIndex(b => !SAVE.cleared[b]);
    if (i < 0) return { id: null, sub: '삼국시대편을 모두 마쳤습니다 · 전투 다시 보기' };
    const b = BATTLES[n.battles[i]];
    return { id: n.battles[i], sub: (i === 0 ? '첫 전투 · ' : '다음 전투 · ') + b.title };
  }
  function showTitle() {
    view('vTitle');
    const g = SAVE, n = Object.keys(g.cleared).filter(k => g.cleared[k]).length;
    $('homeCard').innerHTML = `<img class="hav" src="${looksSrc(g.look)}" alt=""><div><b>${g.name}</b> <em>Lv ${g.pc.lv}</em><small>동료 ${Object.keys(g.party).length}명 · 클리어 ${n}전투${g.slot ? ' · 슬롯 ' + g.slot : ' · (저장 안 됨)'}</small></div>`;
    $('tContSub').textContent = contInfo().sub;
  }
  const eraReady = ERAS.filter(e => e.nation), eraSoon = ERAS.filter(e => !e.nation);
  function showEra() {
    view('vEra');
    $('rGrid').innerHTML = cardsHtml(eraItems());
    $('soonRow').innerHTML = '<span class="soonlab">준비 중인 시대</span>' + eraSoon.map(e => `<span class="soonchip" title="${e.desc || ''}"><i>${e.glyph}</i>${e.name.replace('시대', '')}</span>`).join('');
  }
  function eraItems() {
    return eraReady.map(e => {
      const n = NATIONS.find(x => x.id === e.nation);
      return { glyph: e.glyph, name: e.name, desc: e.desc, ready: true, color: e.color, pr: `클리어 ${n.battles.filter(b => SAVE.cleared[b]).length} / ${n.battles.length}` };
    });
  }
  const showKorea = showEra;
  let curNation = null;
  async function showNation(id, withIntro) {
    curNation = NATIONS.find(n => n.id === id);
    const ns = NATION_STORY[id];
    view('vNation');
    $('nName').textContent = curNation.name; $('nName').style.color = curNation.color;
    $('nBg').textContent = ns.bg;
    renderBattleList();
    if (withIntro && ns.intro && !SAVE['seen_' + id]) { SAVE['seen_' + id] = true; autosave(); await playScene(ns.intro); }
  }
  /* ---------- 삼국시대: 장 구조 ---------- */
  let chapOpen = {};
  function chapList() {
    const n = NATIONS.find(x => x.id === 'sg'), st = CHAPS.map(c => n.battles.indexOf(c.first));
    return CHAPS.map((c, k) => ({ ...c, from: st[k], to: k + 1 < CHAPS.length ? st[k + 1] : n.battles.length }));
  }
  function chapOf(id) {
    if (typeof CHAPS === 'undefined') return null;
    const n = NATIONS.find(x => x.id === 'sg'), i = n.battles.indexOf(id);
    return i < 0 ? null : chapList().find(c => i >= c.from && i < c.to) || null;
  }
  function battleHtml(n, ns, bid, i) {
    const b = BATTLES[bid], open = isOpen(n, i), st = STORY[bid] || {};
    const fl = (ns.flowBefore && ns.flowBefore[bid]) || (ns.flow && ns.flow[i - 1]);
    return (i > 0 && fl ? `<div class="flow">${fl}</div>` : '') + `<button type="button" class="bcard ${open ? '' : 'off'}" data-b="${bid}" style="--c:${n.color}" ${open ? '' : 'disabled'}>${SAVE.cleared[bid] ? '<span class="ok">클리어</span>' : (open ? '' : '<span class="lock">이전 전투를 클리어하면 열립니다</span>')}<span class="yr">${b.year}</span><b>${b.title}</b><small>${st.summary || ''}</small></button>`;
  }
  function renderBattleList() {
    const n = curNation, ns = NATION_STORY[n.id];
    $('nProg').textContent = `클리어 ${n.battles.filter(b => SAVE.cleared[b]).length} / ${n.battles.length}`;
    let h = '';
    if (n.id === 'sg' && typeof CHAPS !== 'undefined') {
      const chs = chapList();
      const cur = chs.find(c => n.battles.slice(c.from, c.to).some(b => !SAVE.cleared[b])) || chs[chs.length - 1];
      chs.forEach(c => {
        const ids = n.battles.slice(c.from, c.to), done = ids.filter(b => SAVE.cleared[b]).length, unl = isOpen(n, c.from);
        const open = unl && (chapOpen[c.id] !== undefined ? chapOpen[c.id] : c.id === cur.id);
        h += `<section class="chap ${unl ? '' : 'off'}" style="--c:${c.color}"><div class="chead"><button type="button" class="ctog" data-ch="${c.id}" aria-expanded="${open}" ${unl ? '' : 'disabled'}><span class="cno">${c.no}</span><b>${c.name}</b><small>${c.sub}</small><span class="cpr">${unl ? `${done} / ${ids.length}` : '이전 장을 마치면 열립니다'}</span><span class="car">${open ? '▾' : '▸'}</span></button>${unl ? `<button type="button" class="cinfo" data-ci="${c.id}" aria-label="장 소개">ⓘ</button>` : ''}</div>`;
        if (open) h += '<div class="cbody">' + ids.map((bid, j) => battleHtml(n, ns, bid, c.from + j)).join('') + '</div>';
        h += '</section>';
      });
    } else {
      n.battles.forEach((bid, i) => { h += battleHtml(n, ns, bid, i); });
    }
    $('bList').innerHTML = h;
  }
  function showChap(c, after) {
    view('vChap');
    $('cBg').innerHTML = CHAP_ART[c.art] || '';
    $('cKick').textContent = c.no + ' · ' + (c.to - c.from) + '전';
    $('cTitle').textContent = c.name; $('cTitle').style.color = c.color;
    $('cSub').textContent = c.sub;
    $('cText').innerHTML = c.text.map(t => `<p>${t}</p>`).join('');
    $('cGoT').textContent = after ? '이 장을 시작합니다' : '전투 목록으로';
    $('cGo').onclick = () => {
      SAVE['seenc_' + c.id] = true; try { autosave(); } catch (e) {}
      showNation('sg', false).then(() => { if (after) after(); });
    };
  }
  function openBrief(id) {
    const c = chapOf(id);
    if (c && c.first === id && !SAVE['seenc_' + c.id]) showChap(c, () => showBrief(id)); else showBrief(id);
  }
  function showBrief(id) {
    const b = BATTLES[id], st = STORY[id] || {};
    $('brTitle').textContent = b.title; $('brYear').textContent = `${b.year} · ${b.side.p} 대 ${b.side.e}`;
    $('brIntro').textContent = st.intro || '';
    $('brWin').innerHTML = '<b>승리 조건</b> ' + b.goalWin + (b.strategy && b.strategy.length ? b.strategy.map(x => '<br><b>전략</b> ' + x).join('') : ''); $('brLose').innerHTML = '<b>패배 조건</b> ' + b.goalLose;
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
  $('rGrid').addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (!b) return; const e = eraReady[+b.dataset.i]; if (e) showNation(e.nation, true); });
  $('tEra').addEventListener('click', showEra);
  $('eBack').addEventListener('click', showTitle);
  $('tCont').addEventListener('click', async () => {
    if (GAME && GAME.battle && BATTLES[GAME.battle.id]) { resumeBattle(); return; }
    const c = contInfo();
    await showNation('sg', true);
    if (c.id) openBrief(c.id);
  });
  $('mGrid').addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b && !b.disabled) menuPick(menuItems[+b.dataset.i], +b.dataset.i); });
  $('mBack').addEventListener('click', () => menuBack && menuBack());
  $('bList').addEventListener('click', ev => {
    const t = ev.target.closest('[data-ch]');
    if (t && !t.disabled) { chapOpen[t.dataset.ch] = t.getAttribute('aria-expanded') !== 'true'; renderBattleList(); return; }
    const inf = ev.target.closest('[data-ci]');
    if (inf) { const c = chapList().find(x => x.id === inf.dataset.ci); if (c) showChap(c, null); return; }
    const b = ev.target.closest('[data-b]'); if (b && !b.disabled) openBrief(b.dataset.b);
  });
  $('nBack').addEventListener('click', showKorea);
  $('brGo').addEventListener('click', () => startBattle($('brGo').dataset.id));
  $('brBack').addEventListener('click', () => { $('brief').hidden = true; });
  const toList = () => { resultEl.hidden = true; dlgEl.hidden = true; if (GAME) GAME.battle = null; showNation(curNation ? curNation.id : 'gog', false); };
  $('bBack').addEventListener('click', toList);
  $('rList').addEventListener('click', toList);
  $('rAgain').addEventListener('click', () => { resultEl.hidden = true; startBattle(BATTLE.id); });
  $('rNext').addEventListener('click', () => { resultEl.hidden = true; openBrief($('rNext').dataset.id); });
  function askConfirm(t, m, ok) {
    return new Promise(res => {
      $('cfmT').textContent = t; $('cfmM').textContent = m; $('cfmOk').textContent = ok || '확인'; $('cfm').hidden = false;
      const done = v => { $('cfm').hidden = true; $('cfmOk').onclick = $('cfmNo').onclick = null; res(v); };
      $('cfmOk').onclick = () => done(true); $('cfmNo').onclick = () => done(false);
    });
  }
  $('toStart').addEventListener('click', async () => {
    if (await askConfirm('새로하기 · 슬롯 불러오기', '지금까지 저장하지 않은 진행은 사라집니다. 새 주인공으로 시작하거나 저장된 슬롯을 불러올 수 있습니다.', '이동')) showStart();
  });

  /* ---------- 새 게임: 주인공 만들기 ---------- */
  let cr = { look: LOOK_MU[0], alloc: [0, 0, 0, 0, 0] };
  function showCreate() { cr = { look: LOOK_MU[0], alloc: [0, 0, 0, 0, 0] }; $('crName').value = ''; view('vCreate'); renderCreate(); }
  function renderCreate() {
    const left = PC_POINTS - cr.alloc.reduce((a, b) => a + b, 0);
    const lk = i => `<button type="button" class="look ${cr.look === i ? 'on' : ''}" data-l="${i}"><img src="${looksSrc(i)}" alt="모습 ${i}"></button>`;
    $('crLooks').innerHTML = `<p class="lkh">무관 · 호국무사 — 칼과 창으로 직접 싸웁니다</p><div class="lkrow">${LOOK_MU.map(lk).join('')}</div><p class="lkh">문관 · 호국책사 — 말 위에서 책략으로 싸웁니다</p><div class="lkrow">${LOOK_MUN.map(lk).join('')}</div><p class="lkn"><b>병종 · ${SPEC[pcSp(cr.look)].n}</b>: ${SPEC[pcSp(cr.look)].note}<br><b>인물 · ${KIND[pcKind(cr.look)].n}</b>: ${KIND[pcKind(cr.look)].note}</p>`;
    $('crStats').innerHTML = STAT_NAMES.map((n, i) => `<div class="strow"><span>${n}</span><button type="button" data-s="${i}" data-d="-5">−5</button><button type="button" data-s="${i}" data-d="-1">−</button><b>${PC_BASE + cr.alloc[i]}</b><button type="button" data-s="${i}" data-d="1">+</button><button type="button" data-s="${i}" data-d="5">+5</button></div>`).join('');
    $('crLeft').textContent = left;
    const u = { cls: 'gm', sp: pcSp(cr.look), kind: pcKind(cr.look), st: cr.alloc.map(a => PC_BASE + a), lv: 1, lv0: 1 }; calcStats(u);
    $('crPrev').textContent = `병력 ${u.maxHp} · 공격 ${u.atk} · 방어 ${u.def} · 이동 ${u.mov} · 기력 ${u.mpMax} · 치명타 ${u.crit}% · 회피 ${u.dodge}% · 막기 ${u.block}%`;
    $('crGo').disabled = left !== 0;
  }
  $('crLooks').addEventListener('click', ev => { const b = ev.target.closest('[data-l]'); if (b) { cr.look = +b.dataset.l; renderCreate(); } });
  $('crStats').addEventListener('click', ev => {
    const b = ev.target.closest('[data-s]'); if (!b) return;
    const i = +b.dataset.s, d = +b.dataset.d, used = cr.alloc.reduce((a, c) => a + c, 0);
    const nv = Math.max(0, Math.min(PC_ALLOC_MAX, cr.alloc[i] + d)), diff = nv - cr.alloc[i];
    if (used + diff > PC_POINTS) cr.alloc[i] = Math.min(PC_ALLOC_MAX, cr.alloc[i] + (PC_POINTS - used)); else cr.alloc[i] = nv;
    renderCreate();
  });
  $('crReset').addEventListener('click', () => { cr.alloc = [0, 0, 0, 0, 0]; renderCreate(); });
  $('crBack').addEventListener('click', showStart);
  $('crGo').addEventListener('click', () => {
    if (PC_POINTS - cr.alloc.reduce((a, b) => a + b, 0) !== 0) return;
    const name = ($('crName').value.trim() || '무명').slice(0, 6);
    openSlots('new', makeGame(name, cr.look, cr.alloc));
  });
  $('stNew').addEventListener('click', showCreate);
  $('stLoad').addEventListener('click', () => openSlots('load'));
  $('stCode').addEventListener('click', () => { openSlots('load'); showCodeBox('import'); });

  /* ---------- 저장·불러오기 창 ---------- */
  let slotMode = 'load', pendingNew = null;
  const two = n => String(n).padStart(2, '0');
  const fmtDate = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${two(d.getHours())}:${two(d.getMinutes())}`; };
  function openSlots(mode, g) {
    slotMode = mode; pendingNew = g || null;
    $('slTitle').textContent = mode === 'save' ? '저장하기' : mode === 'new' ? '저장할 칸을 고르세요' : '불러오기';
    $('slCode').hidden = true;
    renderSlots(); $('slots').hidden = false;
  }
  function renderSlots(msg) {
    let h = '';
    for (let i = 1; i <= SLOT_N; i++) {
      const g = readSlot(i);
      const info = g ? `<b>${g.name}</b> <em>Lv ${g.pc.lv}</em> · 클리어 ${Object.keys(g.cleared).filter(k => g.cleared[k]).length}${g.battle ? ' · 전투 중' : ''}<small>슬롯 ${i} · ${fmtDate(g.savedAt || 0)}</small>` : `<span class="muted">슬롯 ${i} · 비어 있음</span>`;
      const main = slotMode === 'load' ? (g ? '불러오기' : '') : '여기에 저장';
      h += `<div class="slot"><div class="si">${info}</div><div class="sb">${main ? `<button type="button" data-a="go" data-i="${i}">${main}</button>` : ''}${g ? `<button type="button" class="ghost" data-a="code" data-i="${i}">코드</button><button type="button" class="ghost" data-a="del" data-i="${i}">삭제</button>` : ''}</div></div>`;
    }
    $('slotList').innerHTML = h; $('slMsg').textContent = msg || '';
  }
  function showCodeBox(kind, text) {
    $('slCode').hidden = false;
    $('slCodeLbl').textContent = kind === 'import' ? '저장 코드를 붙여넣고 [가져오기]를 누르세요.' : '이 코드를 복사해 두면 다른 기기에서도 이어서 할 수 있습니다.';
    $('slCodeTx').value = text || ''; $('slCodeTx').readOnly = kind !== 'import';
    $('slCodeGo').hidden = kind !== 'import'; $('slCodeCopy').hidden = kind === 'import';
  }
  $('slotList').addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]'); if (!b) return;
    const i = +b.dataset.i, g = readSlot(i);
    if (b.dataset.a === 'del') { if (confirm(`슬롯 ${i}의 기록을 지울까요?`)) { deleteSlot(i); if (SAVE.slot === i) SAVE.slot = 0; renderSlots('삭제했습니다.'); } return; }
    if (b.dataset.a === 'code') { showCodeBox('export', exportCode(g)); return; }
    if (slotMode === 'load') { $('slots').hidden = true; enterGame(g); return; }
    if (g && !confirm(`슬롯 ${i}의 기록을 덮어쓸까요?`)) return;
    if (slotMode === 'new') { const ng = pendingNew; writeSlot(i, ng); $('slots').hidden = true; enterGame(ng); return; }
    if (writeSlot(i, GAME)) renderSlots('저장했습니다.'); else renderSlots('저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.');
  });
  $('slImport').addEventListener('click', () => showCodeBox('import'));
  $('slCodeGo').addEventListener('click', () => {
    const g = importCode($('slCodeTx').value);
    if (!g) { $('slMsg').textContent = '올바른 저장 코드가 아닙니다.'; return; }
    g.slot = 0; openSlots('new', g); $('slMsg').textContent = '가져온 기록을 저장할 칸을 고르세요.';
  });
  $('slCodeCopy').addEventListener('click', () => {
    const t = $('slCodeTx'); t.select();
    try { navigator.clipboard.writeText(t.value); $('slMsg').textContent = '복사했습니다.'; } catch (e) { document.execCommand && document.execCommand('copy'); }
  });
  $('slClose').addEventListener('click', () => { $('slots').hidden = true; });
  $('hSave').addEventListener('click', () => { GAME.battle = null; openSlots('save'); });
  $('hLoad').addEventListener('click', () => openSlots('load'));
  $('bSave').addEventListener('click', () => {
    if (!S || S.over || S.busy || S.phase !== 'player') return;
    GAME.battle = snapshotBattle(); openSlots('save');
  });

  /* ---------- 진영 정보 ---------- */
  function showCamp() {
    const g = SAVE, st = pcStats(g);
    const u = { cls: 'gm', sp: pcSp(g.look), kind: pcKind(g.look), st, lv: g.pc.lv, lv0: 1 }; calcStats(u);
    const eff = effSt(u);
    let h = `<div class="cpc"><img src="${looksSrc(g.look)}" alt=""><div><b>${g.name}</b> <em>${pcSp(g.look) ? '호국책사' : '호국무사'} Lv ${g.pc.lv}</em><div class="xpbar"><u style="width:${Math.min(100, Math.round(g.pc.xp * 100 / xpNeed(g.pc.lv)))}%"></u></div><small>경험치 ${g.pc.xp} / ${xpNeed(g.pc.lv)}</small></div></div>`;
    h += `<dl class="st">${STAT_NAMES.map((n, i) => `<div><dt>${n}</dt><dd>${eff[i]}</dd></div>`).join('')}</dl>`;
    h += `<p class="sub">병력 ${u.maxHp} · 공격 ${u.atk} · 방어 ${u.def} · 이동 ${u.mov} · 기력 ${u.mpMax}</p>`;
    h += '<h3>동료 위인</h3>';
    const ids = Object.keys(g.party);
    h += ids.length ? '<ul class="plist">' + ids.map(id => `<li><img src="${pSrc(id)}" alt=""><span><b>${heroFull(id)}</b> Lv ${g.party[id].lv}<small>${FAC[H[id].fac]} · ${clsOf(H[id]).n}</small></span></li>`).join('') + '</ul>' : '<p class="muted">아직 동료가 없습니다. 위인의 전투를 마치면 호국의 조상으로 곁에 깃듭니다.</p>';
    $('campBody').innerHTML = h; $('camp').hidden = false;
  }
  $('hCamp').addEventListener('click', showCamp);
  $('campClose').addEventListener('click', () => { $('camp').hidden = true; });

  function setGame(g) { GAME = g; SAVE = g; }
  function enterGame(g) {
    setGame(g);
    if (g.battle && BATTLES[g.battle.id]) resumeBattle(); else showTitle();
  }
  function resumeBattle() {
    const snap = GAME.battle;
    curNation = NATIONS.find(n => n.id === BATTLES[snap.id].nation);
    view('vBattle'); loadBattle(snap.id);
    S.units = snap.units.map(u => ({ ...u })); S.turn = snap.turn; S.mor = snap.mor; S.cleared = snap.cleared; S.escaped = snap.escaped;
    S.log = (snap.log || []).map(t => String(t).replace(/추모성왕/g, '동명성왕')); S.units.forEach(u => { if (u.name) u.name = u.name.replace(/추모성왕/g, '동명성왕'); }); S.fired = new Set(snap.fired || []); S.gain = snap.gain || {}; S.pend.length = 0;
    snap.map.forEach((row, y) => { MAP[y] = row.split(''); });
    buildTerrain();
    S.busy = false; S.phase = 'player'; S.mode = 'idle'; updateSub(); render();
  }

  window.__g = { pSrc,
    get S() { return S; }, get MAP() { return MAP; }, get BATTLE() { return BATTLE; }, BATTLES, NATIONS, STORY, H, FAC,
    loadBattle, playDuel, spawnReserves, healAt, applySpell, revealCheck, SPELLS, CLS, TERR, onCell, reach, targetsFrom, spellTargets, spellBonus, openSpell, pickSpell, waitSel, cancel, endPlayerTurn, damage,
    get SAVE() { return SAVE; }, get GAME() { return GAME; }, setGame, enterGame, showCreate, openSlots, showCamp, prepareUnits, gainExp, commitWin, showNation, showBrief, startBattle, showTitle
  };
  fillRules();
  showStart();
  // 주소 뒤에 #b=전투id (바로 전투), #n=나라id (전투 목록), #brief=전투id (개요) 로 바로 이동할 수 있습니다.
  if (location.hash === '#create') showCreate();
  if (location.hash === '#home') { const dg = makeGame('가람', 4, [10, 20, 10, 10, 10]); setGame(dg); showTitle(); }
  if (location.hash === '#camp') { const dg = makeGame('가람', 4, [10, 20, 10, 10, 10]); dg.party.ejm = { lv: 6, xp: 20 }; setGame(dg); showTitle(); showCamp(); }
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

try { const rc = document.getElementById('rulesCard'); if (rc) rc.open = window.innerWidth >= 900; } catch (_) {}

try { const lc = document.getElementById('logCard'); if (lc) lc.open = window.innerWidth >= 900; } catch (_) {}
