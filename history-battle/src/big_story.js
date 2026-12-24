/* =====================  천계 전투 대형화: 큰 지도 · 처음부터 진형 배치 · 길목 복병  ===================== */
(() => {
  if (!GROWFN) return;
  const ids = Object.keys(BATTLES).filter(id => /^(gsk_|bgsk_|ssil_|tot_|jh_|ch_)/.test(id));
  for (const id of ids) {
    const b = BATTLES[id];
    if (!b || b.bigMap) continue;
    // 1) 증원으로 나오던 적 부대는 길목의 복병으로 바꾼다
    for (const u of b.units) {
      if (u.team === 'e' && u.res) { delete u.res; delete u.at; delete u.wave; delete u.msg; u.amb = true; }
    }
    // 2) 지도를 키운다(열 6, 행 4)
    GROWFN(b, 6, 4);
    b.limit = (b.limit || 18) + 4;
    // 3) 총대장은 더 오래 움직이지 않는다
    for (const u of b.units) if (u.team === 'e' && u.leader && u.holdUntil != null && u.holdUntil < 99) u.holdUntil = 8;
    b.bigMap = true; b.noReinf = true;
  }
})();
