/* =====================  백제 장 (삼국시대 이어짐): 온조·근초고왕·근구수왕·무왕·성충·계백  ===================== */
// 기존 백제 영웅 정리: 새 병종·인물 특성
Object.assign(H.gch, { sp:'jcg', kind:'majesty' });
Object.assign(H.gg,  { sp:'tsb', kind:'weakspot' });
Object.assign(H.gb,  { sp:'gsd', kind:'last' });
Object.assign(H, {
  ojo: { name:'온조', ch:'온', fac:'bae', cls:'cav', sp:'ojg', st:[86,82,78,76,80], kind:'founder' },
  ogn: { name:'오간', ch:'간', fac:'bae', cls:'inf', sp:'mj', st:[70,76,40,55,45], kind:'guard' },
  mrj: { name:'마려', ch:'려', fac:'bae', cls:'inf', sp:'mj', st:[72,74,42,56,45], kind:'grit' },
  eum: { name:'을음', ch:'음', fac:'bae', cls:'sag', sp:'cm', st:[60,40,82,55,55], kind:'scheme' },
  bmw: { name:'무왕', ch:'무', fac:'bae', cls:'inf', sp:'gsc', st:[84,80,70,56,75], kind:'mireuk' },
  ssc: { name:'성충', ch:'충', fac:'bae', cls:'sag', sp:'jp', st:[70,38,92,55,60], kind:'loyal' },
  ejw: { name:'의자왕', ch:'자', fac:'bae', cls:'cav', st:[74,70,72,58,40], kind:'guard' },
  yc:  { name:'윤충', ch:'윤', fac:'bae', cls:'cav', sp:'pg', st:[80,82,60,74,55], kind:'valor' },
  stk: { name:'사택 달솔(가상)', ch:'택', fac:'bae', cls:'inf', sp:'mj', st:[74,76,50,56,50], kind:'guard' },
  hsd: { name:'해 달솔(가상)', ch:'해', fac:'bae', cls:'arc', st:[66,70,56,78,50], kind:'archer' },
  mhs: { name:'마한 소국 수장(가상)', ch:'소', fac:'mh', cls:'inf', sp:'mj', st:[72,74,40,54,38], kind:'grit' },
  mjh: { name:'말갈 대추장(가상)', ch:'갈', fac:'mal', cls:'inf', sp:'mj', st:[88,86,35,60,35] },
  nkt: { name:'낙랑 태수(가상)', ch:'낙', fac:'hn', cls:'cav', st:[76,68,68,52,40], kind:'cmd' },
  mgk: { name:'마한 목지국왕(가상)', ch:'마', fac:'mh', cls:'cav', st:[78,74,50,58,35], kind:'guard' },
  mhk: { name:'침미다례 수장(가상)', ch:'침', fac:'mh', cls:'inf', sp:'mj', st:[76,78,40,56,40], kind:'grit' },
  gjb: { name:'고구려 선봉장(가상)', ch:'선', fac:'gog', cls:'cav', sp:'pg', st:[78,80,48,72,45], kind:'valor' },
  gsg: { name:'고구려 장군(가상)', ch:'곡', fac:'gog', cls:'inf', sp:'sj', st:[84,74,52,50,40], kind:'wall' },
  ksn: { name:'귀산', ch:'귀', fac:'sil', cls:'inf', sp:'mj', st:[78,80,52,62,45], kind:'grit' },
  chh: { name:'추항', ch:'추', fac:'sil', cls:'inf', st:[68,70,46,56,40] },
  cdk: { name:'찬덕', ch:'찬', fac:'sil', cls:'inf', sp:'sj', st:[88,76,56,52,40], kind:'wall' },
  nch: { name:'눌최', ch:'눌', fac:'sil', cls:'inf', sp:'sj', st:[84,74,56,52,40], kind:'last' },
  kps: { name:'김품석', ch:'품', fac:'sil', cls:'inf', st:[60,50,50,50,30] },
  jjd: { name:'죽죽', ch:'죽', fac:'sil', cls:'inf', sp:'mj', st:[72,76,46,56,45], kind:'last' }
});
PORT_IDS.push('stk','hsd','mhs','ojo','ogn','mrj','eum','bmw','ssc','ejw','yc','mjh','nkt','mgk','mhk','gjb','gsg','ksn','chh','cdk','nch','kps','jjd');
// 고구려 인물 특성 재고: 추모성왕은 신궁, 광개토태왕은 정복의 기세
H.jm.kind = 'archer'; H.gwt.kind = 'conqueror';

// 병종·인물 특성 보강 (아군/적군)
Object.assign(H.sg,  { sp:'cm', kind:'guard' });
Object.assign(H.mgh, { sp:'cm', kind:'scheme' });
Object.assign(H.cs,  { sp:'jj', kind:'grit' });
Object.assign(H.sy,  { sp:'nb' });
Object.assign(H.ogn, { sp:'mj' });
Object.assign(H.ejw, { sp:'ss' });
Object.assign(H.hsd, { sp:'my', kind:'cmd' });
Object.assign(H.ggw, { sp:'cg', kind:'cmd' });
Object.assign(H.ys,  { sp:'dj' });
Object.assign(H.mjh, { kind:'valor' });
Object.assign(H.nkt, { sp:'cg' });
Object.assign(H.mgk, { sp:'dj' });
Object.assign(H.mhs, { sp:'jj', kind:'guard' });
Object.assign(H.gsg, { sp:'jj', kind:'valor' });
Object.assign(H.chh, { sp:'jj', kind:'guard' });
Object.assign(H.kps, { sp:'sj', kind:'cmd' });

function baeBattle(c) {
  const M = GMAPS[c.map], map = M.m, used = new Set(), units = [];
  const ok = (x, y) => { const t = map[y][x]; return t !== 'W' && t !== 'X' && !used.has(x + ',' + y); };
  const take = (rows, order) => { for (const y of rows) for (const x of order) if (ok(x, y)) { used.add(x + ',' + y); return [x, y]; } return [0, 0]; };
  used.add(M.L.join(','));
  const pr = M.P;
  { const [x, y] = take(pr, GCE); units.push(hr('p', c.hero, x, y, { leader: true })); }
  for (const id of c.allies || []) { const [x, y] = take(pr, GCE); units.push(hr('p', id, x, y)); }
  const pc = [['inf','e'],['inf','e'],['inf','n'],['inf','n'],['arc','e'],['arc','e'],['arc','n'],['arc','n'],['cav','e'],['cav','e']];
  const ssOn = !/^bae_(wirye|masu|hangang)$/.test(c.id);   // 마갑 중장기병(수사)은 4세기 이후
  for (const [cl, q] of pc) { const [x, y] = take(pr, GCE); units.push(cl === 'cav' && ssOn ? tr('p', 'bae', 'cav', x, y, q, { sp: 'ss', nm: '백제 수사' }) : P('bae', cl, x, y, q)); }
  for (let i = 0; i < 2; i++) { const [x, y] = take(pr, GEO); const s = c.pspec; units.push(tr('p', 'bae', s[0], x, y, 'e', { sp: s[1], nm: '백제 ' + s[2] })); }
  const rowsOf = g => ({ front: M.fr, mid: M.md, back: M.bk, flank: M.fl, out: M.out }[g] || M.fr);
  const fac = c.fac;
  units.push(hr('e', c.leader, M.L[0], M.L[1], { leader: true, ...HOLD(0, c.lh || 6) }));
  for (const [id, g] of c.heroes) {
    const gg = g || 'front', [x, y] = take(rowsOf(gg), gg === 'flank' ? GEO : GCE);
    units.push(hr('e', id, x, y, gg === 'flank' || gg === 'out' ? HOLD(0, 3) : HOLD(4)));
  }
  const mkUnits = (mix, f, resW) => {
    for (const [k, n] of Object.entries(mix)) {
      const [cl, sp, g] = GSPEC[k];
      for (let i = 0; i < n; i++) {
        const rows = resW ? M.res : rowsOf(g), [x, y] = take(rows, resW || g === 'flank' ? GEO : GCE);
        const q = i < Math.ceil(n / 2) ? 'e' : 'n', lab = (c.names && c.names[k]) || GNAME[k] || (cl === 'inf' ? '보병' : cl === 'arc' ? '궁병' : '기병');
        const o = { ...(sp ? { sp } : {}), nm: FAC[f] + ' ' + lab, ...(resW ? RES(resW.at, 2, i === 0 && k === Object.keys(mix)[0] ? resW.msg : undefined) : (g === 'flank' || g === 'out') ? HOLD(0, 3) : HOLD(4)) };
        units.push(tr('e', f, cl, x, y, q, o));
      }
    }
  };
  mkUnits(c.mix, fac);
  { const gn = c.guard != null ? c.guard : 2, near = [];
    for (let d = 1; d <= 3; d++) for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++) if (Math.abs(dx) + Math.abs(dy) === d) near.push([M.L[0] + dx, M.L[1] + dy]);
    let k = 0;
    for (const [x, y] of near) { if (k >= gn) break; if (y < 0 || y >= map.length || x < 0 || x >= map[0].length || !ok(x, y)) continue; used.add(x + ',' + y); k++;
      units.push(tr('e', fac, 'inf', x, y, 'e', { sp: 'jj', nm: FAC[fac] + ' 친위보병', ...HOLD(0, 99) })); } }
  if (c.res) {
    mkUnits(c.res.mix, c.res.fac || fac, c.res);
    for (const id of c.res.heroes || []) { const [x, y] = take(M.res, GEO); units.push(hr('e', id, x, y, RES(c.res.at, 2, c.res.msg))); }
  }
  return { id: c.id, nation: 'sg', title: c.title, year: c.year, side: { p: '백제', e: c.sideE }, time: 'day', lvRange: c.lv, scale: c.scale, hard: c.hard, ...(c.join ? { join: c.join } : {}),
    map: map.slice(), mode: 'leader', limit: c.limit || 16, goalWin: c.goalWin, goalLose: c.hero_n + '이(가) 쓰러지거나, 백제군이 전멸하거나, ' + (c.limit || 16) + '턴이 지나면 패배', units };
}

const BAE_CFG = [
 // ---- 온조 ----
 { id:'bae_wirye', title:'위례성 방어', year:'기원전 18년', sideE:'말갈', fac:'mal', map:'field', hero:'ojo', hero_n:'온조', allies:['ogn','mrj','eum'], pspec:['cav','ojg','개국궁장'],
   leader:'mjh', heroes:[], mix:{ inf:4, ac:3, cav:3, arc:3 }, res:{ at:5, mix:{ cav:2, ac:2 }, msg:'말갈의 기병이 북쪽 들판으로 몰려왔다!' },
   goalWin:'위례성 앞들에서 말갈 대추장을 쓰러뜨리기. 숲 속에 군을 두면 방어가 오르니 개국궁장을 앞세워 활로 먼저 치자', duels:[] , join:null },
 { id:'bae_masu', title:'마수성·병산책 전투', year:'기원전 11~8년경', sideE:'낙랑·말갈', fac:'hn', map:'pass', hero:'ojo', hero_n:'온조', allies:['ogn','mrj','eum'], pspec:['cav','ojg','개국궁장'],
   leader:'nkt', heroes:[['mjh','flank']], mix:{ inf:4, jj:2, ac:3, arc:3, cav:2 }, res:{ at:5, mix:{ inf:2, ac:2 }, msg:'낙랑의 후속 부대가 산길로 내려왔다!' },
   goalWin:'산길의 낙랑 태수를 쓰러뜨리기. 좁은 길목의 요새와 산지를 이용해 말갈과 낙랑군을 따로 떼어 놓자', duels:['mjh'] },
 { id:'bae_hangang', title:'한강 이남 개척', year:'서기 9년경', sideE:'마한', fac:'mh', map:'river', hero:'ojo', hero_n:'온조', allies:['ogn','mrj','eum'], pspec:['cav','ojg','개국궁장'],
   leader:'mgk', heroes:[['mhs','front']], mix:{ inf:5, arc:3, cav:3, ac:2 }, res:{ at:5, mix:{ inf:2, cav:2 }, msg:'마한의 소국 연합군이 강 건너에서 달려왔다!' },
   goalWin:'한강을 건너 마한 목지국왕을 쓰러뜨리기. 여울목에서 기병이 느려지니 건너오는 적을 활로 꺾자', duels:['mhs'], join:['ojo'] },
 // ---- 근초고왕 ----
 { id:'bae_mahan', title:'마한 정복', year:'369년', sideE:'마한', fac:'mh', map:'pass', hero:'gch', hero_n:'근초고왕', allies:['sg','mgh'], pspec:['cav','jcg','정복기병'],
   leader:'mhk', heroes:[['mhs','flank']], mix:{ inf:5, jj:2, arc:3, cav:3, ac:2 }, res:{ at:5, mix:{ inf:3, arc:2 }, msg:'남쪽 마한 잔여 세력이 산길로 모여들었다!' },
   goalWin:'마한 침미다례의 수장을 쓰러뜨리기. 철기병의 돌격(3칸 이상 달려 공격)을 살려 산길 아래서 한 부대씩 꺾자', duels:['mhs'] },
 { id:'bae_hanseong', title:'한성 방어', year:'369년', sideE:'고구려', fac:'gog', map:'field', hero:'gch', hero_n:'근초고왕', allies:['sg','mgh'], pspec:['cav','jcg','정복기병'],
   leader:'ggw', heroes:[['gjb','flank']], mix:{ inf:5, arc:4, cav:3, ac:2 }, res:{ at:5, mix:{ inf:3, cav:2 }, msg:'고구려 후속 부대가 북쪽에서 내려왔다!' },
   goalWin:'한성 북쪽에서 고구려 고국원왕을 쓰러뜨리기. 칠지도의 위엄이 적의 공격을 떨어뜨리니 근초고왕 곁에 군을 모으자', duels:['gjb'], join:['gch'] },
 // ---- 근구수왕 ----
 { id:'bae_chiyang', title:'치양 전투', year:'369년', sideE:'고구려', fac:'gog', map:'pass', hero:'gg', hero_n:'근구수왕', allies:['sg','mgh'], pspec:['cav','tsb','태자 선봉기병'],
   leader:'gjb', heroes:[['gsg','front']], mix:{ inf:4, jj:2, arc:3, cav:3, ac:2 }, res:{ at:5, mix:{ cav:2, arc:2 }, msg:'고구려의 증원 기병이 치양 들판으로 몰려왔다!' },
   goalWin:'치양에서 고구려 선봉장을 쓰러뜨리기. 선봉기병의 빠른 발로 옆을 치고, 병력이 줄어든 적을 먼저 노리자', duels:['gsg'] },
 { id:'bae_paeha', title:'패하 전투', year:'371년', sideE:'고구려', fac:'gog', map:'river', hero:'gg', hero_n:'근구수왕', allies:['sg','mgh'], pspec:['cav','tsb','태자 선봉기병'],
   leader:'gjb', heroes:[['gsg','flank']], mix:{ inf:4, jj:2, arc:4, cav:3, ac:2 }, res:{ at:5, mix:{ inf:2, arc:2, cav:1 }, msg:'고구려의 후속 부대가 강 건너에서 달려왔다!' },
   goalWin:'패하(강)를 사이에 두고 고구려 선봉장을 쓰러뜨리기. 강을 건너오는 적은 느려지니 건너오는 순간을 선봉기병과 활로 꺾자', duels:['gsg'] },
 // ---- 무왕 ----
 { id:'bae_amak', title:'아막성 전투', year:'602년', sideE:'신라', fac:'sil', map:'city', hero:'bmw', hero_n:'무왕', allies:['stk','hsd'], pspec:['inf','gsc','공성 충차병'],
   leader:'ksn', heroes:[['chh','front']], mix:{ jj:3, jjo:3, inf:3, arc:3, nb:3, cav:2 }, res:{ at:6, mix:{ inf:2, arc:2 }, msg:'신라의 구원군이 성 밖에 나타났다!' },
   goalWin:'아막성을 깨고 신라 귀산을 쓰러뜨리기. 충차병은 성문·성루에 선 적에게 강하니 성벽 위 군사를 노리자', duels:['chh'] },
 { id:'bae_gajam', title:'가잠성 전투', year:'611년', sideE:'신라', fac:'sil', map:'city', hero:'bmw', hero_n:'무왕', allies:['stk','hsd'], pspec:['inf','gsc','공성 충차병'],
   leader:'cdk', heroes:[], mix:{ jj:4, jjo:3, inf:3, arc:3, nb:4, cav:1 }, res:{ at:7, mix:{ inf:2, arc:2, nb:2 }, msg:'성안 백성과 군사가 마지막 결사로 성문을 열었다!' },
   goalWin:'가잠성 성주 찬덕을 쓰러뜨리기. 성이 단단하니 충차병을 앞세우고 서두르지 말고 성문을 열자', duels:[] },
 { id:'bae_sokham', title:'속함성 전투', year:'624년', sideE:'신라', fac:'sil', map:'city', hero:'bmw', hero_n:'무왕', allies:['stk','hsd'], pspec:['inf','gsc','공성 충차병'],
   leader:'nch', heroes:[], mix:{ jj:3, jjo:3, inf:4, arc:3, nb:3, cav:2 }, res:{ at:6, mix:{ inf:3, arc:2 }, msg:'신라의 후속 부대가 성 밖으로 달려왔다!' },
   goalWin:'속함성 수장 눌최를 쓰러뜨리기. 무왕의 미륵 서원이 병력을 회복시키니 곁에서 버티며 성문을 열자', duels:[], join:['bmw'] },
 // ---- 성충 ----
 { id:'bae_daeya', title:'대야성 전투', year:'642년', sideE:'신라', fac:'sil', map:'city', hero:'yc', hero_n:'윤충', allies:['ssc','ejw'], pspec:['sag','jp','좌평 참모'],
   leader:'kps', heroes:[['jjd','front']], mix:{ jj:3, jjo:3, inf:4, arc:4, nb:2, cav:2 }, res:{ at:6, mix:{ inf:2, arc:2 }, msg:'대야성 안의 병력이 성문 앞에 몰려왔다!' },
   goalWin:'대야성의 김품석을 쓰러뜨리기. 좌평 참모의 혼란계로 성문 앞 장수를 묶고, 성충의 충간이 복병을 드러내니 앞서 정찰하자', duels:['jjd'], hard_add:0 },
 { id:'bae_dhs', title:'당항성 전투', year:'643년', sideE:'신라', fac:'sil', map:'pass', hero:'ejw', hero_n:'의자왕', allies:['ssc','yc'], pspec:['sag','jp','좌평 참모'],
   leader:'dhs', heroes:[['ys','flank']], mix:{ inf:4, jj:2, arc:4, nb:2, cav:2, ac:1 }, res:{ at:5, mix:{ cav:2, arc:2, inf:2 }, msg:'신라의 후속 구원군이 산길로 내려왔다!' },
   goalWin:'당항성 수장을 쓰러뜨려 신라가 당에 통하는 길을 끊기. 성충이 복병을 찾아 주니 산길의 숨은 적을 먼저 치자', duels:['ys'], join:['ssc'] },
 // ---- 계백 ----
 { id:'bae_sabi', title:'사비성 전투', year:'660년', sideE:'당·신라', fac:'tang', map:'river', hero:'gb', hero_n:'계백', allies:['ejw','cs','sy'], pspec:['inf','gsd','결사대장'],
   leader:'sjb', heroes:[['ys','front'],['kim','back']], mix:{ jj:3, inf:3, cav:3, arc:3, nb:2, pg:2, ms:1 }, res:{ at:5, fac:'sil', mix:{ inf:3, arc:2, cav:1 }, msg:'신라군이 합류하여 강 건너에서 달려왔다!' },
   goalWin:'사비성 앞 강가에서 당의 소정방을 쓰러뜨리기. 결사대장은 병력이 줄수록 강해지니 물러서지 말고 강 건너는 적을 꺾자', duels:['ys'], join:['gb'] }
];
BAE_CFG.forEach((c, i) => {
  c.lv = [54 + i, 62 + i]; c.scale = 0.4; c.hard = +(0.97 + i * 0.006).toFixed(3);
  if (/^bae_(amak|gajam|sokham)$/.test(c.id)) { c.scale = 0.15; c.hard = 0.8; }
  if (/^bae_(hanseong|daeya|paeha)$/.test(c.id)) { c.scale = 0.25; c.hard = 0.9; }
  BATTLES[c.id] = baeBattle(c);
});
// 기존 백제 전투 재사용: 평양성(근구수 합류), 황산벌
Object.assign(BATTLES.bae_pyeongyang, { nation:'sg', join:['gg'], lvRange:[54 + 7, 62 + 7], scale:0.4, hard:1.0 });
Object.assign(BATTLES.bae_hws, { nation:'sg', lvRange:[54 + 13, 62 + 13], scale:0.2, hard:1.0 });

// 옛 전투 데이터 속 근초고왕·근구수·계백에게 새 병종·특성 적용
for (const id of ['bae_pyeongyang', 'bae_hws', 'bae_baekgang'])
  for (const u of BATTLES[id].units) if (['gch', 'gg', 'gb', 'cs', 'sy', 'sg', 'mgh', 'ggw', 'ys'].includes(u.id)) { u.sp = H[u.id].sp; u.kind = H[u.id].kind; }
