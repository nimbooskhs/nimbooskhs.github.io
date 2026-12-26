// ---- 전투 분석 반영: 일기토 정리, 전략조건 분리 ----
(() => {
  const B = BATTLES;
  // 1) 일기토 정리: 같은 인물이 반복되는 전투와 소규모 전투에서는 일기토를 뺀다
  for (const id of ['gwt_daebang', 'bae_mahan', 'bae_paeha', 'bae_dhs']) if (B[id]) B[id].triggers = (B[id].triggers || []).filter(t => t.type !== 'duel');
  // 일기토 추가 (사료상의 대결 + 가상의 대결)
  const addDuel = (id, b, a, l) => { if (!B[id]) return; if (!DUEL_L[b]) DUEL_L[b] = l; const t = DUEL(b, a); B[id].triggers = [...(B[id].triggers || []), t]; };
  addDuel('bae_hws', 'gc', ['gb'], ['신라의 화랑 관창이다! 계백 장군, 한 수 청합니다!', '아직 어리구나… 허나 그 용기는 가상하다.', '신라의 화랑은 물러서지 않는다!']);
  addDuel('sil_hws', 'gb', ['gc'], ['백제의 계백이다! 어린 화랑이 덤비는가!', '살아서 돌려보내겠다… 다시 오너라.', '내 칼은 아직 녹슬지 않았다!']);
  addDuel('bae_baekgang', 'sis', ['jss'], ['당의 손인사다. 백제 부흥군 따위가 막겠느냐!', '주류성의 사나이를 얕봤구나…', '부흥군의 끝이다!']);
  addDuel('gog_ansi', 'jsm', ['asj'], ['당의 장손무기다. 안시성주, 항복하라!', '성이 이리 단단할 줄이야…', '성문은 열리지 않는다!']);
  addDuel('ykm_jupil', 'jsm', ['gys'], ['당의 장손무기다. 고연수, 산에서 내려오라!', '산 위의 기세가 보통이 아니군…', '내려오지 않겠다!']);
  addDuel('bae_gajam', 'cdk', ['bmw'], ['신라의 찬덕이다! 이 성은 죽어도 내주지 않는다!', '성을 지키지 못하다니…', '신라의 성은 쉽게 열리지 않는다!']);
  addDuel('bae_pyeongyang', 'ggw', ['gg'], ['고구려의 고국원왕이다! 백제의 태자가 덤비는가!', '허… 젊은 장수의 창이 매섭구나.', '고구려의 기세를 보여 주마!']);
  addDuel('sil_gibolpo', 'sir', ['sd'], ['당의 설인귀다. 신라의 장수여, 덤벼라!', '신라에도 이런 장수가…', '백포 장군의 창을 받아라!']);
  addDuel('bae_wirye', 'mjh', ['ojo'], ['말갈의 대추장이다! 위례성을 짓밟아 주마!', '크윽… 물러난다!', '말갈의 말발굽을 막을 수 없다!']);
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
    gog_salsu: ['유인 후 수계: 수군 3부대 이상이 살수 구역에 들어서면 제방 복병이 둑을 터뜨려 큰 피해를 주고, 물에 휩쓸린 적은 약해지며 한 턴 움직이지 못한다', '유인 후 복병: 남쪽 기슭 숲의 복병이 강을 건너던 수군의 앞길을 끊는다'],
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
    const amb = (b.units || []).filter(u => u.amb || (u.kind === 'ambush' && u.team === 'e' && !u.leader));
    for (const tm of ['p', 'e']) {
      const a = amb.filter(u => u.team === tm); if (!a.length) continue;
      const ar = Math.max(...a.map(u => u.ar === undefined ? (tm === 'e' ? 2 : 0) : u.ar));
      st.push(tm === 'p' ? `아군 복병 ${a.length}부대가 숨어 있다. 적이 가까이 오면 모습을 드러내 기습한다` : `적 복병 ${a.length}부대가 숨어 있다. 가까이 가면 ${ar || 2}칸 안에서 드러나 기습하니 미리 대비하자`);
    }
    for (const t of b.triggers || []) if (t.type === 'dam') st.push('수공: 강을 건너는 적이 많아지면 둑이 터져 큰 피해를 주고, 물에 휩쓸린 적은 2턴간 약해지며 한 턴 움직이지 못한다');
    if (HAND[id]) { st.unshift(...HAND[id]); for (let i = st.length - 1; i >= HAND[id].length; i--) if (/복병|수공|둑/.test(st[i]) && !/숨어 있다/.test(st[i])) st.splice(i, 1); else if (/숨어 있다|둑이 터져/.test(st[i])) st.splice(i, 1); }
    else for (let i = st.length - 1; i >= 0; i--) if (/복병/.test(st[i]) && !/숨어 있다/.test(st[i]) && amb.length) st.splice(i, 1);
    b.strategy = [...new Set(st.map(s => s.replace(/\.$/, '')))];
    // 유인 후 복병: 숨은 부대 주변 구역에 상대 부대가 모이면 복병이 한꺼번에 일어선다
    const ambT = ['p', 'e'].filter(tm => amb.some(u => u.team === tm) && !(b.triggers || []).some(t => t.type === 'dam'));
    for (const tm of ambT) {
      const a = amb.filter(u => u.team === tm), W = b.map[0].length, Hh = b.map.length;
      const x1 = Math.max(0, Math.min(...a.map(u => u.x)) - 3), x2 = Math.min(W - 1, Math.max(...a.map(u => u.x)) + 3);
      const y1 = Math.max(0, Math.min(...a.map(u => u.y)) - 3), y2 = Math.min(Hh - 1, Math.max(...a.map(u => u.y)) + 3);
      const cnt = a.length >= 3 ? 2 : 1;
      const msg = tm === 'p' ? '유인에 걸렸다! 숨어 있던 복병이 일제히 일어나 적의 옆구리를 친다!' : '적의 함정이다! 숨어 있던 복병이 일제히 일어났다!';
      b.triggers = [...(b.triggers || []), { type: 'lure', by: tm, r: 4, count: cnt, conf: a.some(u => (b.map[u.y] || '')[u.x] === 'F') ? Math.min(2, cnt + 1) : 0, msg, note: `${tm === 'p' ? '적' : '아군'} ${cnt}부대 이상이 숨은 부대 4칸 안에 들어서면 복병이 한꺼번에 일어선다. 범위 안의 적은 대열이 무너져 2턴간 약해지고(공격 -2)${a.some(u => (b.map[u.y] || '')[u.x] === 'F') ? ', 숲에서 튀어나온 기습에 가까운 부대는 1턴간 당황해 움직이지 못한다' : ''}` }];
      b.strategy.push(tm === 'p' ? `유인 후 복병: 복병 근처로 적을 끌어들이면 ${cnt}부대부터 복병이 일제히 일어나고, 적은 대열이 무너져 약해진다` : `적의 함정: 숨은 적 근처에 ${cnt}부대가 들어서면 복병이 한꺼번에 나타난다`);
    }
  }
})();

/* ---------- 위인 표기 ----------
   동료 위인(comp): 성+본명(특수병종 이름). 병종은 데이터에서 자동으로 가져온다. fb는 성을 붙인 본명, 없으면 name.
   중국 황제·왕: 본명(칭호). 일반 장수: 본명만. 길게 쓰는 곳(정보창·대화·일기토·동료 목록)에만 쓴다. */
const COMP_FB = { djw:'고우위거', jhw:'김삼맥종', sdk:'김덕만', mmw:'김법민', hbg:'', kcc:'', jm:'고주몽', gwt:'고담덕', ejm:'', ykm:'', asj:'', ojo:'부여온조', gch:'부여구', gg:'부여수', bmw:'부여장', gb:'', ssc:'', ys:'' };
for (const [k, v] of Object.entries(COMP_FB)) if (H[k]) { H[k].comp = true; if (v) H[k].fb = v; }
/* 동료 위인의 칭호: 길게 쓰는 곳에 "이름(칭호)"로 나온다. 비워 두면 이름만 나온다. */
const COMP_TTL = { jm:'동명성왕', gwt:'광개토태왕', djw:'동천왕', ykm:'대막리지', jhw:'진흥왕', sdk:'선덕여왕', mmw:'문무왕', hbg:'거서간', kcc:'태종무열왕', ys:'흥무대왕', ojo:'온조왕', gch:'근초고왕', gg:'근구수왕', bmw:'무왕' };
for (const [k, v] of Object.entries(COMP_TTL)) if (H[k]) H[k].ttl = v;
const FULLN = { isb:'김이사부', tt:'이세민(당 태종)', ygw:'양광(수 양제)', xsmy:'사마염(서진 무제)', xjjo:'조조(위왕)', xwmg:'왕망(신 황제)', sw:'부여명농' };
for (const [k, v] of Object.entries(FULLN)) if (H[k]) H[k].full = v;
