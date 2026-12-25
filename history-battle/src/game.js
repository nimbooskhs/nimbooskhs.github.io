/* =====================  주인공·레벨·저장  ===================== */
const SLOT_N = 3, SLOT_K = 'krhist.v2.slot', META_K = 'krhist.v2.meta';
const PC_BASE = 30, PC_POINTS = 60, PC_ALLOC_MAX = 30, LOOKS = 18;  // 선택 가능: 무관 11~14, 문관 15~18 / 예전 저장 파일용: 1~6 무관, 7~10 문관
const LOOK_MU = [11, 12, 13, 14], LOOK_MUN = [15, 16, 17, 18], isMun = look => (look >= 7 && look <= 10) || look >= 15;
const pcSp = look => isMun(look) ? 'ks' : 'hm', pcKind = look => isMun(look) ? 'scheme' : 'cmd';
const CLEAR_BONUS = [1, 1, 1, 1, 1], WIN_XP = 40;
const STAT_NAMES = ['통솔', '무력', '지력', '민첩', '행운'];
let GAME = null;
let META = { openAll: false };
try { const m = JSON.parse(localStorage.getItem(META_K)); if (m) META = { ...META, ...m }; } catch (e) {}
function saveMeta() { try { localStorage.setItem(META_K, JSON.stringify(META)); } catch (e) {} }

function makeGame(name, look, alloc) {
  return { v: 2, name, look, pc: { lv: 1, xp: 0, base: alloc.map(a => PC_BASE + a), bonus: [0, 0, 0, 0, 0] }, party: {}, cleared: {}, battle: null, slot: 0 };
}
const pcStats = g => g.pc.base.map((v, i) => v + g.pc.bonus[i]);
function pcUnit() {
  return { id: 'pc', pc: true, name: GAME.name, ch: Array.from(GAME.name)[0] || '주', fac: 'hero', cls: 'gm', sp: pcSp(GAME.look), kind: pcKind(GAME.look), sprite: 'pc' + (GAME.look >= 1 && GAME.look <= LOOKS ? GAME.look : 1), team: 'p',
    st: pcStats(GAME), lv: GAME.pc.lv, lv0: 1, xp: GAME.pc.xp, look: GAME.look };
}
// 파티 평균 레벨: 주인공과 동료로 합류한 위인의 평균
/* 삼국시대: 장별 출전 진영 (고구려편=고구려군만, 백제편=백제군만, 신라편=신라군만, 종장=전원) */
const CH_FILTER = true;  // 나라별 출전 규칙 스위치 (천계 난이도 조정이 끝나면 true)
const CH_NAT = { c1: 'gog', c2: 'gog', c3: 'bae', c4: 'bae', c5: 'sil', c6: 'sil' };
function battleNat(id) {
  try { const c = (typeof chapOf === 'function') ? chapOf(id) : null; return (CH_FILTER && c) ? (CH_NAT[c.id] || null) : null; } catch (e) { return null; }
}
function partyIds() {
  const nat = (typeof BATTLE !== 'undefined' && BATTLE && BATTLE.id) ? battleNat(BATTLE.id) : null;
  return Object.keys(GAME.party).filter(id => !nat || (H[id] && H[id].fac === nat));
}
function partyAvgLv() {
  const lvs = [GAME.pc.lv, ...partyIds().map(id => GAME.party[id].lv)];
  return Math.round(lvs.reduce((a, b) => a + b, 0) / lvs.length);
}
const clampLv = (v, lo = 1, hi = LV_MAX) => Math.max(lo, Math.min(hi, v));

// 전투 시작 때 부대에 레벨을 붙인다: 아군 평균 +2~4(적 장수 +4~6), 전투별 하한·상한 안에서
function prepareUnits(units) {
  const avg = partyAvgLv(), [lo, hi] = BATTLE.lvRange || [1, 99];
  const taken = new Set(units.filter(u => u.team === 'p').map(u => u.id));
  const extra = [pcUnit()];
  // 종장 첫 전투: 모든 동료의 레벨을 주인공(신라편 종료 시점)에 맞춰 통일
  if (CH_FILTER && BATTLE.id === 'tot_wanggeom' && !GAME.unify7) { for (const id of Object.keys(GAME.party)) { GAME.party[id].lv = GAME.pc.lv; GAME.party[id].xp = 0; } GAME.unify7 = true; autosave(); }
  for (const id of partyIds()) if (H[id] && !taken.has(id)) extra.push({ id, ...H[id], team: 'p', lv0: 20, lv: GAME.party[id].lv, xp: GAME.party[id].xp, party: true });
  // 시작 위치: 아군이 모인 곳 가까운 빈 칸 가운데, 적에게서 가장 먼 칸
  const base = units.filter(u => u.team === 'p' && !u.res && !u.amb);
  const foes = units.filter(u => u.team === 'e' && !u.res);
  const cx = Math.round(base.reduce((a, u) => a + u.x, 0) / Math.max(1, base.length)), cy = Math.round(base.reduce((a, u) => a + u.y, 0) / Math.max(1, base.length));
  const used = new Set(units.filter(u => !u.res).map(u => u.x + ',' + u.y));
  const cand = [];
  const q = [[cx, cy, 0]], seen = new Set([cx + ',' + cy]);
  while (q.length) {
    const [x, y, d] = q.shift();
    if (d > 6) continue;
    if (!used.has(x + ',' + y) && costOf('gm', x, y) < NO && !HIDE_T.includes(MAP[y][x]) && MAP[y][x] !== 'B') {
      const near = foes.length ? Math.min(...foes.map(e => Math.abs(e.x - x) + Math.abs(e.y - y))) : 9;
      cand.push({ x, y, sc: Math.min(near, 12) * 2 - d });
    }
    for (const [dx, dy] of D4) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (inb(nx, ny) && !seen.has(k) && costOf('gm', nx, ny) < NO) { seen.add(k); q.push([nx, ny, d + 1]); } }
  }
  cand.sort((p, r) => r.sc - p.sc);
  const anchor = base.find(u => u.leader) || base[0] || { x: 0, y: 0 };
  extra.forEach((u, i) => { const p = cand[i] || { x: anchor.x, y: anchor.y }; u.x = p.x; u.y = p.y; });
  units.push(...extra);
  // 동료가 늘수록 적 증원이 늘어난다: 전투별 scale × 동료 수
  const nComp = extra.length - 1, nAdd = Math.min(BATTLE.addCap || 6, Math.round((BATTLE.scale || 0) * nComp));
  const occ0 = new Set(units.map(u => u.x + ',' + u.y));
  if (nAdd > 0) {
    const srcs = units.filter(u => u.team === 'e' && !u.res && !u.amb && !H[u.id] && !u.leader && u.cls !== 'nav');
    const order = ['inf', 'cav', 'arc'];
    for (let i = 0; i < nAdd; i++) {
      const pool = srcs.filter(u => u.cls === order[i % 3]), src = (pool.length ? pool : srcs)[i % Math.max(1, (pool.length ? pool : srcs).length)];
      if (!src) break;
      if (BATTLE.noReinf) {
        // 큰 지도: 동료 수만큼 늘어나는 적도 증원이 아니라 길목의 복병으로 미리 깔아 둔다
        let p = null;
        const H0 = MAP.length, W0 = MAP[0].length;
        for (let t = 0; t < 400 && !p; t++) {
          const y = Math.floor(H0 * (0.3 + 0.35 * ((i * 37 + t * 11) % 100) / 100)), x = 1 + ((i * 53 + t * 17) % (W0 - 2));
          if (!occ0.has(x + ',' + y) && costOf('gm', x, y) < NO && MAP[y][x] !== 'B') p = [x, y];
        }
        if (p) { occ0.add(p[0] + ',' + p[1]); units.push({ ...src, id: 'z' + i, x: p[0], y: p[1], res: undefined, at: undefined, amb: true, hold: false, holdUntil: 0, dest: undefined, destLose: undefined, msg: undefined }); }
        continue;
      }
      units.push({ ...src, id: 'z' + i, res: true, at: 2 + (i % (BATTLE.addCap ? 7 : 4)), wave: undefined, hold: false, holdUntil: 0, dest: undefined, destLose: undefined, msg: '적의 증원이 도착했다!' });
    }
  }
  units.forEach((u, i) => {
    if (u.pc || u.party) return;
    if (u.team === 'p') {
      if (H[u.id]) { u.lv = clampLv(avg + 2); u.xp = 0; } else u.lv = clampLv(avg);
    } else {
      const add = H[u.id] ? 4 + (i * 7) % 3 : 2 + (i * 7) % 3;
      u.lv = clampLv(avg + add, lo, hi);
    }
  });
  if (BATTLE.hard && BATTLE.hard !== 1) for (const u of units) if (u.team === 'e' && u.st) u.st = u.st.map(v => clampSt(v * BATTLE.hard));
  units.forEach(u => { u.lvStart = u.lv; });
  return units;
}

/* ---------- 경험치 ---------- */
function gainExp(u, amt) {
  if (!GAME || !S || u.xp === undefined || u.team !== 'p' || amt <= 0) return;
  S.gain[u.id] = (S.gain[u.id] || 0) + amt;
  if (u.lv >= LV_MAX) return;
  u.xp += amt;
  while (u.xp >= xpNeed(u.lv) && u.lv < LV_MAX) {
    u.xp -= xpNeed(u.lv); u.lv++;
    const mh = u.maxHp, mm = u.mpMax;
    calcStats(u); u.hp += u.maxHp - mh; u.mp += u.mpMax - mm;
    pop(u.x, u.y, 'Lv ' + u.lv + '!', 'heal');
    addLog(`${u.name}의 레벨이 ${u.lv}(으)로 올랐다`);
  }
  if (u.lv >= LV_MAX) u.xp = 0;
}
const lvDiff = (a, d) => Math.max(-6, Math.min(10, (d.lv || a.lv || 1) - (a.lv || 1)));
const hitExp = (a, d) => Math.max(3, Math.round(8 + lvDiff(a, d) * 1.5));
const killExp = (a, d) => Math.round(Math.max(15, 30 + lvDiff(a, d) * 3) * (d.leader ? 2 : 1));

/* ---------- 전투 결과를 진행 기록에 반영 ---------- */
function commitWin() {
  const first = !GAME.cleared[BATTLE.id];
  const rows = [];
  for (const u of S.units) {
    if (u.team !== 'p' || u.xp === undefined) continue;
    gainExp(u, WIN_XP);
    rows.push({ name: u.name, from: u.lvStart, to: u.lv, gain: S.gain[u.id] || 0, pc: !!u.pc });
    if (u.pc) { GAME.pc.lv = u.lv; GAME.pc.xp = u.xp; }
    else if (GAME.party[u.id]) { GAME.party[u.id].lv = u.lv; GAME.party[u.id].xp = u.xp; }
  }
  const joins = [];
  if (first) {
    GAME.pc.bonus = GAME.pc.bonus.map((v, i) => v + CLEAR_BONUS[i]);
    const avg = partyAvgLv();
    for (const id of BATTLE.join || []) if (H[id] && !GAME.party[id]) { GAME.party[id] = { lv: clampLv(battleNat(BATTLE.id) ? GAME.pc.lv : avg + 2), xp: 0 }; joins.push(H[id].name); }
  }
  GAME.cleared[BATTLE.id] = true; GAME.battle = null;
  autosave();
  return { rows, bonus: first ? CLEAR_BONUS : null, joins };
}

/* ---------- 저장 ---------- */
const slotKey = i => SLOT_K + i;
function readSlot(i) { try { const g = JSON.parse(localStorage.getItem(slotKey(i))); return g && g.v === 2 && g.pc ? g : null; } catch (e) { return null; } }
function writeSlot(i, g) {
  g.slot = i; g.savedAt = Date.now();
  try { localStorage.setItem(slotKey(i), JSON.stringify(g)); return true; } catch (e) { return false; }
}
function deleteSlot(i) { try { localStorage.removeItem(slotKey(i)); } catch (e) {} }
function autosave() { if (GAME && GAME.slot) writeSlot(GAME.slot, GAME); }
function exportCode(g) { return 'JW2:' + btoa(unescape(encodeURIComponent(JSON.stringify(g)))); }
function importCode(str) {
  try {
    const t = String(str || '').trim();
    if (!t.startsWith('JW2:')) return null;
    const g = JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));
    if (!g || g.v !== 2 || !g.pc || !Array.isArray(g.pc.base) || g.pc.base.length !== 5) return null;
    return g;
  } catch (e) { return null; }
}
function snapshotBattle() {
  return { id: BATTLE.id, turn: S.turn, map: MAP.map(r => r.join('')), mor: S.mor, cleared: S.cleared, escaped: S.escaped, log: S.log.slice(0, 30), fired: [...S.fired], units: S.units.map(u => ({ ...u })), gain: S.gain };
}
function defaultGame() { return makeGame('시험', 1, [12, 12, 12, 12, 12]); }
