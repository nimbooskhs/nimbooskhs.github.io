// ---- 전투 분석 반영: 일기토 정리, 전략조건 분리 ----
(() => {
  const B = BATTLES;
  // 1) 일기토 정리: 같은 인물이 반복되는 전투와 소규모 전투에서는 일기토를 뺀다
  for (const id of ['gwt_daebang', 'bae_mahan', 'bae_paeha', 'bae_dhs']) if (B[id]) B[id].triggers = (B[id].triggers || []).filter(t => t.type !== 'duel');
  // 한 전투의 일기토는 최대 2회
  for (const b of Object.values(B)) { let n = 0; b.triggers = (b.triggers || []).filter(t => t.type !== 'duel' || ++n <= 2); }
  // 2) 결과 유형: 총대장이 아닌 장수는 퇴각, 총대장은 부족 전투(초기 정벌)만 퇴각(=전투 종료), 나머지는 병력 감소+혼란
  const LEADER_RETREAT = new Set(['jm_malgal', 'jm_biryu', 'jm_haeng', 'jm_okjeo', 'gwt_paeryeo', 'gwt_dongbuyeo', 'gwt_jongbal']);
  for (const [id, b] of Object.entries(B)) for (const t of b.triggers || []) {
    if (t.type !== 'duel') continue;
    const def = (b.units || []).find(u => u.id === t.b && u.team === 'e');
    const isLeader = !!(def && def.leader);
    t.result = isLeader ? (LEADER_RETREAT.has(id) ? 'retreat' : 'debuff') : 'retreat';
  }
  // 3) 전략조건: 승리 조건 문장 뒤에 붙어 있던 설명을 따로 분리하고, 복병·수공을 자동으로 명시
  const HAND = {
    gog_salsu: ['유인 후 수계: 수군 3부대 이상이 살수 구역에 들어서면 제방 복병이 둑을 터뜨려 큰 피해를 준다', '유인 후 복병: 남쪽 기슭 숲의 복병이 강을 건너던 수군의 앞길을 끊는다'],
    gog_ansi: ['성 밖 숲의 복병으로 토산을 쌓는 공사대를 친다', '유인 후 성문 앞 요격: 성채·마을에서 병력을 회복하며 버틴다'],
    ejm_yuin: ['유인 후 복병: 지는 척 물러나 적을 여울로 끌어들인 뒤, 숨은 복병으로 허리를 끊는다'],
    ykm_sasu: ['사수를 건너는 당군이 늘어졌을 때 숨은 복병으로 허리를 끊는다'],
    jm_malgal: ['숲 복병으로 달려오는 적 기병의 옆구리를 친다'],
    jm_biryu: ['여울 두 곳을 막으면 건너오는 적을 한 부대씩 꺾을 수 있다'],
    gsk_han1: ['산과 숲으로 물러나 한 부대씩 꺾는 유인 전술이 유리하다'],
    gwt_gwanmi: ['성루의 궁병을 먼저 흔든 뒤 성문으로 진입한다']
  };
  for (const [id, b] of Object.entries(B)) {
    const st = [];
    // 승리 조건 문장 분리
    const m = /^(.*?[.\)])\s+(\S.*)$/.exec(b.goalWin || '');
    if (m && !/^\d/.test(m[2])) { b.goalWin = m[1]; st.push(...m[2].split(/(?<=[.다])\s+/).map(s => s.trim()).filter(Boolean)); }
    // 복병
    const amb = (b.units || []).filter(u => u.amb || u.kind === 'ambush');
    for (const tm of ['p', 'e']) {
      const a = amb.filter(u => u.team === tm); if (!a.length) continue;
      const ar = Math.max(...a.map(u => u.ar === undefined ? (tm === 'e' ? 2 : 0) : u.ar));
      st.push(tm === 'p' ? `아군 복병 ${a.length}부대가 숨어 있다. 적이 가까이 오면 모습을 드러내 기습한다` : `적 복병 ${a.length}부대가 숨어 있다. 가까이 가면 ${ar || 2}칸 안에서 드러나 기습하니 미리 대비하자`);
    }
    for (const t of b.triggers || []) if (t.type === 'dam') st.push('수공: 강을 건너는 적이 많아지면 둑이 터져 큰 피해를 준다');
    if (HAND[id]) { st.unshift(...HAND[id]); for (let i = st.length - 1; i >= HAND[id].length; i--) if (/복병|수공|둑/.test(st[i]) && !/숨어 있다/.test(st[i])) st.splice(i, 1); else if (/숨어 있다|둑이 터져/.test(st[i])) st.splice(i, 1); }
    else for (let i = st.length - 1; i >= 0; i--) if (/복병/.test(st[i]) && !/숨어 있다/.test(st[i]) && amb.length) st.splice(i, 1);
    b.strategy = [...new Set(st.map(s => s.replace(/\.$/, '')))];
  }
})();
