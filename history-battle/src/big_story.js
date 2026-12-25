/* =====================  천계 전투 대형화: 큰 지도 · 처음부터 진형 배치 · 길목 복병  ===================== */
(() => {
  if (!GROWFN) return;
  const ids = Object.keys(BATTLES).filter(id => /^(gsk_|bgsk_|ssil_|tot_|jh_|ch_)/.test(id));
  for (const id of ids) {
    const b = BATTLES[id];
    if (!b || b.bigMap) continue;
    // 1) 증원으로 나오던 적 부대는 길목의 복병으로 바꾼다
    for (const u of b.units) {
      if (u.team === 'e' && u.res && !u.wv) { delete u.res; delete u.at; delete u.wave; delete u.msg; u.amb = true; }
    }
    // 2) 지도를 키운다(열 6, 행 4)
    GROWFN(b, 6, 4);
    b.limit = (b.limit || 18) + 4;
    // 3) 총대장은 더 오래 움직이지 않는다
    for (const u of b.units) if (u.team === 'e' && u.leader && u.holdUntil != null && u.holdUntil < 99) u.holdUntil = 8;
    b.bigMap = true; b.noReinf = true;
  }

  // ---- 지상편: 총대장 격퇴형만 자동 확대. 지형이 핵심인 전투와 생존·파상형은 따로 손봄 ----
  const MANUAL = new Set(['gog_salsu','bae_hws','sil_hws','sil_gwansan','jm_haeng','sil_usan','gog_ansi','gog_pyeongyang','ejm_yodong','ykm_jupil','bae_pyeongyang']);
  const GROUND_ON = false;  // 지상편 확대는 난이도 조정 뒤에 켠다
  const gids = (!GROUND_ON || (typeof window !== 'undefined' && window.__noGround)) ? [] : Object.keys(BATTLES).filter(id => /^(jm_|djw_|gwt_|ejm_|gog_|ykm_|bae_|sil_)/.test(id));
  for (const id of gids) {
    const b = BATTLES[id];
    if (!b || b.bigMap || MANUAL.has(id) || b.mode !== 'leader') continue;
    const small = b.map[0].length <= 16;
    for (const u of b.units) {
      if (u.team === 'e' && u.res) { delete u.res; delete u.at; delete u.wave; delete u.msg; u.amb = true; }
    }
    GROWFN(b, small ? 3 : 6, small ? 2 : 4);
    b.limit = (b.limit || 18) + (small ? 2 : 4);
    for (const u of b.units) if (u.team === 'e' && u.leader && u.holdUntil != null && u.holdUntil < 99) u.holdUntil = small ? 6 : 8;
    b.bigMap = true; b.noReinf = true;
  }

  // ---- 복병으로 바뀐 부대가 다른 부대나 못 가는 땅과 겹치면 가까운 빈 땅으로 옮긴다 ----
  for (const b of Object.values(BATTLES)) {
    if (!b.bigMap) continue;
    const H0 = b.map.length, W0 = b.map[0].length, occ = new Set();
    const ok = (x, y) => x >= 0 && y >= 0 && x < W0 && y < H0 && '.FMDGV'.includes(b.map[y][x]);
    for (const u of b.units) if (u.x != null && !(u.team === 'e' && u.amb)) occ.add(u.x + ',' + u.y);
    for (const u of b.units) {
      if (u.x == null || !(u.team === 'e' && u.amb)) continue;
      if (ok(u.x, u.y) && !occ.has(u.x + ',' + u.y)) { occ.add(u.x + ',' + u.y); continue; }
      let best = null;
      for (let r = 1; r < 8 && !best; r++) for (let dy = -r; dy <= r && !best; dy++) for (let dx = -r; dx <= r && !best; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const x = u.x + dx, y = u.y + dy;
        if (ok(x, y) && !occ.has(x + ',' + y)) best = [x, y];
      }
      if (best) { u.x = best[0]; u.y = best[1]; }
      occ.add(u.x + ',' + u.y);
    }
  }
})();
