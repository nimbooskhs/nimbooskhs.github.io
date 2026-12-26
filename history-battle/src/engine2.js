  /* =====================  전투 규칙  ===================== */
  // ZOC(통제 구역): 보이는 적 바로 옆 칸에 들어서면 그 칸에서 이동이 멈춘다.
  function inZoc(u, x, y) {
    for (const [dx, dy] of D4) {
      const o = unitAt(x + dx, y + dy);
      if (o && alive(o) && o.team !== u.team && !o.hid) return true;
    }
    return false;
  }
  function reach(u) {
    const best = new Map([[key(u.x, u.y), 0]]);
    const q = [[u.x, u.y, 0]];
    while (q.length) {
      q.sort((a, b) => a[2] - b[2]);
      const [x, y, c] = q.shift();
      if (c > best.get(key(x, y))) continue;
      if ((x !== u.x || y !== u.y) && inZoc(u, x, y)) continue;
      for (const [dx, dy] of D4) {
        const nx = x + dx, ny = y + dy;
        if (!inb(nx, ny)) continue;
        const cost = costOf(u.cls, nx, ny);
        if (cost >= NO) continue;
        const bn = clsOf(u).ban; if (bn && bn.includes(MAP[ny][nx])) continue;
        const o = unitAt(nx, ny);
        if (o && o.team !== u.team) continue;
        const nc = c + cost;
        if (nc > u.mov) continue;
        const k = key(nx, ny);
        if (best.has(k) && best.get(k) <= nc) continue;
        best.set(k, nc);
        q.push([nx, ny, nc]);
      }
    }
    for (const k of [...best.keys()]) {
      const [x, y] = k.split(',').map(Number);
      const o = unitAt(x, y);
      if (o && o !== u) best.delete(k);
    }
    return best;
  }
  function targetsFrom(u, x, y) {
    const c = clsOf(u);
    if (c.still && !(x === u.sx && y === u.sy)) return [];
    return S.units.filter(e => alive(e) && !e.hid && e.team !== u.team && (() => {
      const d = manh(x, y, e.x, e.y);
      return d >= c.min && d <= c.max;
    })());
  }
  function mult(a, d, dx = d.x, dy = d.y, ax = a.x, ay = a.y) {
    if (onBoat(a, ax, ay) || onBoat(d, dx, dy)) return 1;
    if (BEATS[a.cls] === d.cls) return 1.3;
    if (BEATS[d.cls] === a.cls) return 0.75;
    return 1;
  }
  const near = (u, x, y, kind, r) => S.units.find(v => hasK(v, kind) && alive(v) && !v.flee && v.team === u.team && v !== u && manh(v.x, v.y, x, y) <= r);
  const nearAny = (u, x, y, kind, r) => S.units.find(v => hasK(v, kind) && alive(v) && !v.flee && v.team === u.team && manh(v.x, v.y, x, y) <= r);
  const foeNear = (u, x, y, kind, r) => S.units.find(v => hasK(v, kind) && alive(v) && !v.flee && !v.hid && v.team !== u.team && manh(v.x, v.y, x, y) <= r);
  function revealLoyal() {
    if (!S || S.over) return;
    for (const w of S.units) {
      if (w.kind !== 'loyal' || !alive(w) || w.flee) continue;
      for (const e of S.units) if (e.team !== w.team && alive(e) && e.hid && manh(e.x, e.y, w.x, w.y) <= 5) { e.hid = false; addLog(`${w.name}의 충간으로 ${e.name}의 복병을 간파했다`); }
    }
  }
  function rawAtk(a, ax = a.x, ay = a.y) {
    let v = a.atk * (a.atkMul || 1);
    if (a.kind === 'last') v *= 1 + (1 - a.hp / a.maxHp) * 0.6;
    { const rg = clsOf(a).rage; if (rg && a.hp <= a.maxHp * 0.5) v += rg; }
    v += S.mor[a.team] * 2;
    if (a.kind !== 'virtue' && S.units.some(w => w.kind === 'virtue' && alive(w) && !w.flee && w.team === a.team)) v += 2;
    if (foeNear(a, ax, ay, 'majesty', 5)) v -= 1;
    if (near(a, ax, ay, 'divine', 3)) v += 2;
    if (near(a, ax, ay, 'cmd', 3)) v += 1;
    if (a.wk > 0) v -= 2;
    if (S.units.some(w => alive(w) && !w.flee && !w.hid && w.team !== a.team && w.sp && SPEC[w.sp] && SPEC[w.sp].weak && manh(w.x, w.y, ax, ay) <= 3)) v -= 1;
    return v;
  }
  function auraDef(d, dx, dy) {
    let v = 0;
    if (d.kind === 'wall') v += 2;
    if (d.kind === 'grit' && d.hp <= d.maxHp * 0.3) v += 3;
    const hc = clsOf(d); if (hc.hold && 'GKRC'.includes(MAP[dy][dx])) v += hc.hold;
    if (d.shd > 0) v += 2;
    if (nearAny(d, dx, dy, 'founder', 3)) v += 1;
    if (hc.gritB && d.hp <= d.maxHp * 0.3) v += hc.gritB;
    if (hc.forestDef && 'FM'.includes(MAP[dy][dx])) v += hc.forestDef;
    if (near(d, dx, dy, 'guard', 2)) v += 1;
    if (near(d, dx, dy, 'wall', 3)) v += 1;
    if (d.kind === 'dragon') v += onBoat(d, dx, dy) ? 2 : 1;
    { const dr = near(d, dx, dy, 'dragon', 3); if (dr) v += onBoat(d, dx, dy) ? 2 : 1; }
    return v;
  }
  function damage(a, d, dx = d.x, dy = d.y, ax = a.x, ay = a.y) {
    const cd = clsOf(d), dist = manh(ax, ay, dx, dy);
    let m = mult(a, d, dx, dy, ax, ay);
    if (cd.noCavEdge && a.cls === 'cav' && m > 1) m = 1;
    let v = Math.max(1, Math.round(rawAtk(a, ax, ay) * m - d.def - T(dx, dy).def - auraDef(d, dx, dy)));
    if (cd.antiCav && a.cls === 'cav' && dist <= 1) v = Math.max(1, Math.round(v * (1 - cd.antiCav)));
    if (cd.rangedDef && dist > 1) v = Math.max(1, Math.round(v * (1 - cd.rangedDef)));
    return v;
  }
  function afterDamage(u) {
    if (u.hp > 0) return;
    addLog(u.team === 'p' ? `${u.name} 쓰러짐` : `${u.name} 격파`);
    queueDead(u);
    if (u.kind === 'virtue') { S.mor[u.team] -= 2; addLog(`${u.name}이(가) 쓰러져 ${u.team === 'p' ? '아군' : '적군'}의 사기가 꺾인다`); }
    if (u.hwarang && !u.fell) {
      u.fell = true; S.mor[u.team]++;
      addLog(`${u.name}의 죽음을 본 ${BATTLE.side[u.team]}군의 사기가 오른다. ${u.team === 'p' ? '아군' : '적군'} 공격 +2`);
    }
  }
  function strike(a, d, counter) {
    const lbl = counter ? '반격' : '공격';
    const sur = !counter && !!a.surp;
    if (!sur && rnd() * 100 < d.dodge + (nearAny(d, d.x, d.y, 'sindeok', 3) ? 10 : 0)) {
      pop(d.x, d.y, '회피', 'miss'); MOT.push({ t: 'miss', a: [a.x, a.y], d: [d.x, d.y] });
      addLog(`${a.name}의 ${lbl}. ${d.name}에게는 빗나갔다`);
      return;
    }
    const m = mult(a, d);
    let dm = damage(a, d), crit = false, blk = false;
    const chg = !counter && clsOf(a).charge && Number.isFinite(a.sx) && manh(a.x, a.y, a.sx, a.sy) >= 3;
    if (chg) { const cmul = clsOf(a).charge; dm = Math.round(dm * (cmul > 1 ? cmul : 1.3)); }
    if (sur) dm = Math.round(dm * (a.kind === 'ambush' ? 1.8 : 1.5));
    if (a.kind === 'weakspot' && d.hp <= d.maxHp * 0.5) dm = Math.round(dm * 1.3);
    if (clsOf(a).siege && 'GKRC'.includes(MAP[d.y][d.x])) dm = Math.round(dm * clsOf(a).siege);
    if (rnd() * 100 < a.crit + (nearAny(a, a.x, a.y, 'majesty', 3) ? 10 : 0)) { dm = Math.round(dm * 1.5); crit = true; }
    if (rnd() * 100 < d.block + (nearAny(d, d.x, d.y, 'sindeok', 3) ? 10 : 0)) { dm = Math.max(1, Math.round(dm * 0.5)); blk = true; }
    d.hp = Math.max(0, d.hp - dm); d.hurt = true;
    pop(d.x, d.y, (sur ? '기습 ' : chg ? '돌격 ' : '') + (crit ? '치명타 ' : blk ? '막기 ' : '') + '-' + dm, crit || sur ? 'crit' : counter ? 'cnt' : 'dmg');
    addLog(`${a.name}의 ${lbl}. ${d.name}에게 ${dm} 피해${sur ? ' (기습)' : ''}${chg ? ' (돌격)' : ''}${crit ? ' (치명타)' : ''}${blk ? ' (막기)' : ''}${m > 1 ? ' (상성 유리)' : m < 1 ? ' (상성 불리)' : ''}`);
    MOT.push({ t: blk ? 'blk' : 'hit', k: crit, a: [a.x, a.y], d: [d.x, d.y] });
    afterDamage(d);
    if (a.kind === 'sovereign' && d.hp <= 0 && !a.flee) { S.sovG = S.sovG || { p: 0, e: 0 }; if (S.sovG[a.team] < 2) { S.sovG[a.team]++; S.mor[a.team]++; addLog(`${a.name}의 정복군주 기세로 ${a.team === 'p' ? '아군' : '적군'}의 사기가 오른다`); } }
    if (a.kind === 'conqueror' && d.hp <= 0 && !a.flee) { const hh = Math.min(a.maxHp - a.hp, Math.round(a.maxHp * 0.2)); if (hh > 0) { a.hp += hh; pop(a.x, a.y, '+' + hh, 'heal'); } }
    if (a.team === 'p') gainExp(a, d.hp <= 0 ? killExp(a, d) : counter ? Math.ceil(hitExp(a, d) / 2) : hitExp(a, d));
  }
  function combat(a, d) {
    const sur = !!a.surp;
    strike(a, d, false);
    a.surp = false; a.hid = false;
    if (!alive(d) || !alive(a)) return;
    if (sur) { addLog(`${d.name}은(는) 불의의 기습에 반격하지 못했다`); return; }
    const dist = manh(a.x, a.y, d.x, d.y), c = clsOf(d);
    if (dist >= c.min && dist <= c.max) strike(d, a, true);
  }

  /* ---------- 책략 ---------- */
  const inRange = (u, t, r) => { const d = manh(u.x, u.y, t.x, t.y); return d >= r[0] && d <= r[1]; };
  const spellOk = (sp, x, y) => (!sp.terr || sp.terr.includes(MAP[y][x])) && !(sp.not && sp.not.includes(MAP[y][x]));
  function spellTargets(u, sp) {
    if (sp.kind === 'heal')
      return S.units.filter(t => alive(t) && t.team === u.team && t.hp < t.maxHp && inRange(u, t, HEAL_RANGE));
    if (sp.kind === 'shield')
      return S.units.filter(t => alive(t) && !t.hid && t.team === u.team && !(t.shd > 0) && inRange(u, t, [0, 3]));
    return S.units.filter(t => alive(t) && !t.hid && t.team !== u.team && inRange(u, t, SPELL_RANGE) && spellOk(sp, t.x, t.y));
  }
  const spellBonus = (sp, t) => (sp.id === 'fire' && (MAP[t.y][t.x] === 'F' || MAP[t.y][t.x] === 'B')) ? 1.3 : 1;
  function cast(u, sp, t) {
    u.mp -= sp.mp;
    applySpell(u, sp, t);
    u.done = true; u.hid = false; u.surp = false;
    endUnit();
  }
  function applySpell(u, sp, t) {
    SPFX.push({ id: sp.id, kind: sp.kind, a: [u.x, u.y], d: [t.x, t.y] });
    if (sp.kind === 'heal') {
      const amt = Math.round(u.int * sp.pw), before = t.hp;
      t.hp = Math.min(t.maxHp, t.hp + amt);
      pop(t.x, t.y, '+' + (t.hp - before), 'heal');
      addLog(`${u.name}의 ${sp.n}. ${t.name}의 병력 ${t.hp - before} 회복`);
      if (t.hp > before) gainExp(u, 8);
    } else if (sp.kind === 'weak') {
      t.wk = 2; t.hurt = true;
      pop(t.x, t.y, '약화!', 'spl');
      addLog(`${u.name}의 ${sp.n}. ${t.name}의 공격이 2턴 동안 약해진다`);
      gainExp(u, 10);
    } else if (sp.kind === 'shield') {
      t.shd = 2;
      pop(t.x, t.y, '방어+2', 'heal');
      addLog(`${u.name}의 ${sp.n}. ${t.name}의 방어가 2턴 동안 오른다`);
      gainExp(u, 8);
    } else if (sp.kind === 'conf') {
      t.conf = (t.team === 'p' || t.leader || H[t.id]) ? 1 : 2; t.hurt = true;
      pop(t.x, t.y, '혼란!', 'spl');
      addLog(`${u.name}의 ${sp.n}. ${t.name}이(가) 혼란에 빠져 ${t.conf}턴 동안 움직이지 못한다`);
      gainExp(u, 12);
    } else {
      const onForest = sp.id === 'fire' && MAP[t.y][t.x] === 'F';
      let dm = Math.max(1, Math.round(u.int * sp.pw * spellBonus(sp, t) * (u.kind === 'scheme' ? 1.3 : 1) - t.def * 0.4));
      if (u.kind !== 'scheme' && S.units.some(w => w.kind === 'scheme' && alive(w) && w.team !== u.team)) dm = Math.max(1, Math.round(dm * 0.8));
      t.hp = Math.max(0, t.hp - dm); t.hurt = true;
      pop(t.x, t.y, sp.n + ' -' + dm, 'spl');
      addLog(`${u.name}의 ${sp.n}. ${t.name}에게 ${dm} 피해`);
      afterDamage(t);
      gainExp(u, t.hp <= 0 ? killExp(u, t) : 10);
      if (onForest) { setTile(t.x, t.y, 'D'); addLog('숲이 불타 황무지가 되었다'); }
    }
  }

  /* ---------- 회복 지점과 복병 ---------- */
  function healAt(team) {
    for (const u of S.units) {
      if (u.team !== team || !alive(u)) continue;
      const t = T(u.x, u.y);
      if (!t.heal) continue;
      const dh = Math.min(u.maxHp - u.hp, Math.max(1, Math.round(u.maxHp * t.heal)));
      const dm = u.mpMax ? Math.min(u.mpMax - u.mp, Math.max(1, Math.round(u.mpMax * t.heal))) : 0;
      if (dh <= 0 && dm <= 0) continue;
      u.hp += dh; u.mp += dm;
      if (!(u.hid && u.team === 'e')) pop(u.x, u.y, '+' + dh, 'heal');
      addLog(`${u.name}이(가) ${t.n}에서 병력 ${dh}${dm ? '·기력 ' + dm : ''} 회복`);
    }
    for (const m of S.units) {
      const hf = m.kind === 'founder' ? 0.03 : m.kind === 'mireuk' ? 0.05 : 0;
      if (m.team !== team || !alive(m) || m.flee || !hf) continue;
      for (const u of S.units) {
        if (u.team !== team || !alive(u) || manh(u.x, u.y, m.x, m.y) > 3 || u.hp >= u.maxHp) continue;
        const dh = Math.min(u.maxHp - u.hp, Math.max(1, Math.round(u.maxHp * hf)));
        u.hp += dh;
        if (!(u.hid && u.team === 'e')) pop(u.x, u.y, '+' + dh, 'heal');
        addLog(`${m.name}의 ${KIND[m.kind].n}으로 ${u.name} 병력 ${dh} 회복`);
      }
    }
    for (const m of S.units) {
      if (m.kind !== 'wisdom' || m.team !== team || !alive(m) || m.flee) continue;
      for (const u of S.units) {
        if (u.team !== team || !alive(u) || !u.mpMax || u.mp >= u.mpMax || manh(u.x, u.y, m.x, m.y) > 3) continue;
        const dm = Math.min(u.mpMax - u.mp, 4); u.mp += dm;
        addLog(`${m.name}의 ${KIND[m.kind].n}으로 ${u.name} 기력 ${dm} 회복`);
      }
    }
    for (const m of S.units) {
      if (m.team !== team || !alive(m) || m.flee || !(SPEC[m.sp] && SPEC[m.sp].heal)) continue;
      for (const u of S.units) {
        if (u.team !== team || !alive(u) || manh(u.x, u.y, m.x, m.y) > 2 || u.hp >= u.maxHp) continue;
        const dh = Math.min(u.maxHp - u.hp, Math.max(1, Math.round(u.maxHp * SPEC[m.sp].heal)));
        u.hp += dh;
        if (!(u.hid && u.team === 'e')) pop(u.x, u.y, '+' + dh, 'heal');
        addLog(`${m.name}의 기도로 ${u.name} 병력 ${dh} 회복`);
      }
    }
  }
  /* ---------- 전투 이벤트: 일기토, 제방, 명중 ---------- */
  const hurtPct = (u, f) => { const d = Math.max(1, Math.round(u.maxHp * f)); u.hp = Math.max(1, u.hp - d); u.hurt = true; pop(u.x, u.y, '-' + d, 'crit'); return d; };
  function triggerCheck() {
    const list = BATTLE.triggers; if (!list || S.over) return;
    list.forEach((tg, i) => {
      const key = 'trg' + i; if (S.fired.has(key)) return;
      if (tg.type === 'duel') {
        const eb = S.units.find(u => u.id === tg.b && u.team === 'e' && alive(u) && !u.hid);
        if (!eb) return;
        const pa = S.units.find(u => u.team === 'p' && alive(u) && !u.hid && !u.pc && H[u.id] && (!tg.a || tg.a.includes(u.id)) && manh(u.x, u.y, eb.x, eb.y) === 1);
        if (!pa) return;
        S.fired.add(key);
        const win = pa, lose = eb;   // 일기토는 아군의 승리로 정해진 이벤트
        const res = tg.result || 'debuff';          // debuff: 병력 감소+혼란, retreat: 퇴각(적 총대장이면 전투 종료)
        const hp0 = { [pa.id]: pa.hp, [eb.id]: eb.hp };
        const dl0 = res === 'retreat' ? Math.round(lose.maxHp * 0.3) : Math.round(lose.maxHp * 0.45);
        const hpAfter = Math.max(1, lose.hp - dl0);
        const sd = (u, hp1) => ({ id: u.id, name: fullName(u), cn: clsOf(u).n, cls: u.cls, sp: u.sp, fac: u.fac, hp0: hp0[u.id], hp1, max: u.maxHp, img: spr(u) });
        const pre = [N(`${pa.name}와(과) ${eb.name}가 맞닿았다. 서로 말을 멈추고 일기토가 벌어진다!`), ...(tg.pre || [])];
        // 결과는 일기토 장면이 끝난 뒤에 유닛에게 반영한다
        const apply = () => {
          if (!alive(lose) || S.over) return;
          if (res === 'retreat') {
            S.mor[win.team]++; S.mor[lose.team]--;
            pop(lose.x, lose.y, '퇴각!', 'crit'); addLog(`일기토: ${win.name} 승. ${lose.name} 퇴각`);
            if (lose.leader) { finish(true, `${lose.name}이(가) 일기토에 패해 물러났습니다.`); return; }
            lose.res = true; lose.esc = true; lose.hid = false;
          } else {
            const dl = hurtPct(lose, 0.45); lose.conf = 2; S.mor[win.team]++; S.mor[lose.team]--;
            addLog(`일기토: ${win.name} 승. ${lose.name} 병력 -${dl}, 혼란 2턴`);
          }
          render();
        };
        const post = [N(res === 'retreat'
          ? `일기토는 ${win.name}의 승리! ${lose.name}은(는) 크게 패해 전장에서 물러났다.${lose.leader ? ' 총대장이 물러나 전투가 끝난다.' : ''}`
          : `일기토는 ${win.name}의 승리! ${lose.name}은(는) 병력을 크게 잃고 혼란에 빠졌다. 두 턴 동안 움직이지 못한다.`), ...(tg.win || [])];
        S.pend.push(pre, { duel: { a: sd(pa, pa.hp), b: sd(eb, hpAfter), win: 'a', tile: MAP[eb.y][eb.x] } }, { fn: apply }, post);
      } else if (tg.type === 'lure') {
        const foe = tg.by === 'p' ? 'e' : 'p';
        const hid = S.units.filter(u => u.team === tg.by && alive(u) && u.hid); if (!hid.length) return;
        const inZ = S.units.filter(u => u.team === foe && alive(u) && !u.hid && hid.some(h => manh(h.x, h.y, u.x, u.y) <= (tg.r || 4)));
        if (inZ.length < (tg.count || 2)) return;
        S.fired.add(key);
        for (const h of hid) { h.hid = false; pop(h.x, h.y, '복병!', 'crit'); }
        // 기습의 충격: 범위 안의 적은 대열이 무너지고(약화), 가까운 일부는 당황해 한 턴 움직이지 못한다
        const near = u => Math.min(...hid.map(h => manh(h.x, h.y, u.x, u.y)));
        inZ.sort((a, b) => near(a) - near(b));
        inZ.forEach((u, i) => { u.wk = Math.max(u.wk || 0, 2); if (i < (tg.conf || 0) && !u.leader) { u.conf = Math.max(u.conf || 0, 1); pop(u.x, u.y, '당황', 'crit'); } });
        S.mor[tg.by] += 2; S.mor[foe] -= 2;
        addLog(tg.msg);
        S.pend.push([N(tg.msg), ...(tg.lines || [])]);
      } else if (tg.type === 'dam') {
        const du = S.units.find(u => u.id === tg.unit && u.team === 'p' && alive(u)); if (!du) return;
        const [x1, y1, x2, y2] = tg.zone;
        const inZ = S.units.filter(u => u.team === 'e' && alive(u) && u.x >= x1 && u.x <= x2 && u.y >= y1 && u.y <= y2);
        if (inZ.length < tg.count) return;
        S.fired.add(key);
        for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) if (MAP[y][x] === 'w') MAP[y][x] = 'B';
        buildTerrain();
        for (const u of inZ) { hurtPct(u, tg.pct || 0.4); u.wk = Math.max(u.wk || 0, 2); if (!u.leader) u.conf = Math.max(u.conf || 0, 1); }
        S.mor.p += 2; S.mor.e -= 2;
        addLog(tg.msg || '제방이 터졌다!');
        S.pend.push([N(tg.msg || '제방이 터졌다!'), ...(tg.lines || [])]);
      } else if (tg.type === 'shot') {
        const fr = S.units.find(u => u.id === tg.from && u.team === 'p' && alive(u)), to = S.units.find(u => u.id === tg.to && u.team === 'e' && alive(u));
        if (!fr || !to || manh(fr.x, fr.y, to.x, to.y) > tg.range) return;
        S.fired.add(key);
        hurtPct(to, tg.pct || 0.25); to.atkMul = tg.mul || 0.7; to.shot = true;
        S.mor.p++; S.mor.e--;
        addLog(tg.msg || '화살이 명중했다!');
        S.pend.push([...(tg.lines || []), N(tg.msg || '화살이 명중했다!')]);
      }
    });
  }
  function revealCheck() {
    for (const h of S.units) {
      if (!alive(h) || !h.hid || !(h.ar > 0)) continue;
      const seen = S.units.some(p => alive(p) && p.team !== h.team && !p.hid && manh(p.x, p.y, h.x, h.y) <= h.ar);
      if (!seen) continue;
      h.hid = false;
      pop(h.x, h.y, '복병!', 'crit');
      addLog(`${BATTLE.side[h.team]}군의 복병 ${h.name}이(가) 모습을 드러냈다!`);
    }
  }

  /* ---------- 승패와 증원 ---------- */
  const waveDone = n => S.units.filter(u => u.wave === n).every(u => u.hp <= 0);
  const pendingOf = team => S.units.some(u => u.team === team && u.res && u.at && !u.esc);
  function checkEnd() {
    if (S.over) return true;
    const pcu = S.units.find(u => u.pc);
    if (pcu && pcu.hp <= 0) { finish(false, `${pcu.name}이(가) 쓰러졌습니다.`); return true; }
    const pl = S.units.find(u => u.team === 'p' && u.leader);
    if (pl && pl.hp <= 0) { finish(false, `${pl.name}이(가) 쓰러졌습니다.`); return true; }
    if (!S.units.some(u => u.team === 'p' && alive(u)) && !pendingOf('p')) { finish(false, `${BATTLE.side.p}군이 전멸했습니다.`); return true; }
    const dl = S.units.find(u => u.team === 'e' && alive(u) && u.dest && u.destLose && u.x === u.dest.x && u.y === u.dest.y);
    if (dl) { finish(false, `${dl.name}이(가) 목적지에 도착했습니다.`); return true; }
    const m = BATTLE.mode;
    if (m === 'leader') {
      const bosses = S.units.filter(u => u.team === 'e' && u.leader);
      if (bosses.length && bosses.every(b => b.hp <= 0)) { finish(true, `제 ${S.turn} 턴에 ${bosses[0].name}을(를) 쓰러뜨렸습니다.`); return true; }
    } else if (m === 'rout') {
      if (S.escaped > (BATTLE.maxEscape || 0)) { finish(false, `수군 ${S.escaped}부대가 남쪽으로 달아났습니다.`); return true; }
      if (!S.units.some(u => u.team === 'e' && alive(u)) && !pendingOf('e')) { finish(true, `제 ${S.turn} 턴에 적을 물리쳤습니다. 달아난 부대는 ${S.escaped}부대입니다.`); return true; }
    } else if (m === 'waves') {
      let c = 0;
      for (let n = 1; n <= BATTLE.goalWaves; n++) if (waveDone(n)) c++;
      if (c !== S.cleared) { S.cleared = c; addLog(`${BATTLE.side.e}군의 ${c}차 공세를 막아냈다.`); }
      if (c >= BATTLE.goalWaves) { finish(true, `제 ${S.turn} 턴에 ${BATTLE.side.e}군의 ${BATTLE.goalWaves}차 공세를 모두 막아냈습니다.`); return true; }
    }
    return false;
  }
  function spawnReserves(t) {
    const group = S.units.filter(u => u.res && u.at === t);
    if (!group.length) return;
    for (const u of group) {
      let spot = null;
      for (let r = 0; r < 7 && !spot; r++) for (let dy = -r; dy <= r && !spot; dy++) for (let dx = -r; dx <= r && !spot; dx++) {
        const x = u.x + dx, y = u.y + dy;
        if (inb(x, y) && costOf(u.cls, x, y) < NO && !unitAt(x, y)) spot = [x, y];
      }
      if (spot) { u.x = spot[0]; u.y = spot[1]; u.res = false; }
    }
    const msg = (group.find(u => u.msg) || {}).msg || `${BATTLE.side[group[0].team]}군의 증원이 도착했다!`;
    addLog(msg);
    S.pend.push({ narr: msg });
    queueSpawn(t);
  }
  function runEvents(t) {
    for (const ev of (BATTLE.events || []).filter(e => e.turn === t)) {
      for (const [x, y, ch] of ev.tiles || []) { MAP[y][x] = ch; }
      buildTerrain(); addLog(ev.msg); S.pend.push({ narr: ev.msg });
    }
  }
  function finish(win, msg) {
    S.over = true; S.busy = true; S.mode = 'idle'; S.sel = null; S.spell = null;
    render();
    (async () => {
      await runPend();
      const st = STORY[BATTLE.id] || {};
      await playScene(win ? st.win : st.lose);
      S.busy = false;
      showResult(win, msg);
    })();
  }
  function showResult(win, msg) {
    const st = STORY[BATTLE.id] || {};
    const nat = NATIONS.find(n => n.id === BATTLE.nation);
    const idx = nat.battles.indexOf(BATTLE.id), next = nat.battles[idx + 1];
    $('rBig').textContent = win ? '승리' : '패배';
    $('rBig').className = 'big ' + (win ? 'win' : 'lose');
    $('rMsg').textContent = msg;
    $('rHist').textContent = BATTLE.history || (st.history || '');
    const fl = $('rFlow');
    let flow = '', gainTx = '';
    if (win) {
      const cw = commitWin();
      const gl = cw.rows.map(x => `${x.name}  Lv ${x.from}${x.to > x.from ? ' → ' + x.to : ''}  (경험치 +${x.gain})`);
      if (cw.bonus) gl.push(`클리어 보너스: ${GAME.name}의 통솔·무력·지력·민첩·행운이 각각 +${cw.bonus[0]}`);
      for (const j of cw.joins) gl.push(`${j}의 넋이 호국의 조상이 되어 ${GAME.name}에게 깃들었다. (동료 합류)`);
      gainTx = gl.join('\n');
      flow = st.after || '';
      if (!next) flow += (flow ? '\n\n' : '') + (NATION_STORY[nat.id].done || '');
    }
    $('rGain').hidden = !gainTx; $('rGain').textContent = gainTx;
    fl.hidden = !flow; fl.textContent = flow; fl.style.whiteSpace = 'pre-line';
    $('rNext').hidden = !(win && next);
    $('rNext').dataset.id = next || '';
    setTimeout(() => { resultEl.hidden = false; }, FAST() ? 0 : 500);
  }

  /* =====================  대화 연출  ===================== */
  const dlgEl = $('dlg');
  function lineName(l) { return l.w === 'pc' ? (GAME ? GAME.name : '주인공') : l.w && H[l.w] ? heroFull(l.w) : (l.n || ''); }
  function playScene(lines) {
    if (!lines || !lines.length || FAST()) return Promise.resolve();
    return new Promise(resolve => {
      let i = 0;
      const sideP = new Set(((BATTLE && BATTLE.units) || []).filter(u => u.team === 'p').map(u => u.fac));
      const show = () => {
        const l = lines[i], nm = lineName(l);
        const enemy = l.w && H[l.w] && !sideP.has(H[l.w].fac);
        $('dlgPt').className = 'pt' + (enemy ? ' e' : '');
        $('dlgPt').innerHTML = l.w === 'pc' ? `<img src="${looksSrc(GAME.look)}" alt="${nm}">` : l.w && H[l.w] ? `<img src="${pBust(l.w)}" alt="${nm}">` : '';
        $('dlgPt').style.visibility = l.w ? 'visible' : 'hidden';
        $('dlgName').innerHTML = (nm || '해설') + (l.fic ? '<small class="fic">가상 대사</small>' : '');
        const tx = $('dlgTx'); tx.textContent = l.t; tx.className = 'tx' + (l.w ? '' : ' nar');
        $('dlgPos').textContent = (i + 1) + ' / ' + lines.length;
        $('dlgNext').textContent = i === lines.length - 1 ? '닫기' : '다음 ▶';
      };
      const done = () => { dlgEl.hidden = true; off(); resolve(); };
      const next = () => { if (++i >= lines.length) done(); else show(); };
      const onKey = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); next(); } else if (e.key === 'Escape') done(); };
      const bn = ev => { ev.stopPropagation(); next(); }, bs = ev => { ev.stopPropagation(); done(); }, bb = () => next();
      const off = () => { document.removeEventListener('keydown', onKey); $('dlgNext').removeEventListener('click', bn); $('dlgSkip').removeEventListener('click', bs); $('dlgBox').removeEventListener('click', bb); };
      document.addEventListener('keydown', onKey);
      $('dlgNext').addEventListener('click', bn); $('dlgSkip').addEventListener('click', bs); $('dlgBox').addEventListener('click', bb);
      dlgEl.hidden = false; show(); $('dlgNext').focus();
    });
  }
  // 전투 중 대화: 쓰러짐·턴·증원에 맞춰 쌓아 두었다가 한꺼번에 보여 준다
  function queueDead(u) {
    const st = STORY[BATTLE.id]; if (!st || !st.events) return;
    for (const ev of st.events) if (ev.dead && ev.dead === u.id && !S.fired.has(ev)) { S.fired.add(ev); S.pend.push(ev.lines); }
  }
  function queueTurn(t) {
    const st = STORY[BATTLE.id]; if (!st || !st.events) return;
    for (const ev of st.events) if (ev.turn === t && !S.fired.has(ev)) { S.fired.add(ev); S.pend.push(ev.lines); }
  }
  function queueSpawn(t) {
    const st = STORY[BATTLE.id]; if (!st || !st.events) return;
    for (const ev of st.events) if (ev.spawn === t && !S.fired.has(ev)) { S.fired.add(ev); S.pend.push(ev.lines); }
  }
  async function runPend() {
    while (S.pend.length) {
      const item = S.pend.shift();
      if (Array.isArray(item)) await playScene(item);
      else if (item && item.duel) await playDuel(item.duel);
      else if (item && item.fn) item.fn();
      else if (item && item.narr && !FAST()) { /* 해설은 로그에 이미 기록됨 */ }
    }
  }
