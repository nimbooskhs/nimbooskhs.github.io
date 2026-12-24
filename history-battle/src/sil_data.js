/* =====================  신라 장 + 고구려 동천왕: 동료 위인 데이터  ===================== */
Object.assign(H, {
  djw: { name:'동천왕', ch:'동', fac:'gog', cls:'cav', sp:'cgj', st:[84,86,72,78,70], kind:'grit' },
  hbg: { name:'박혁거세', ch:'혁', fac:'sil', cls:'inf', sp:'gsg', st:[82,70,80,60,95], kind:'sindeok' },
  isb: { name:'김이사부', ch:'이', fac:'sil', cls:'cav', sp:'hrj', st:[90,84,90,80,75], kind:'ambush' },
  jhw: { name:'진흥왕', ch:'흥', fac:'sil', cls:'cav', sp:'ssw', st:[92,82,80,74,85], kind:'sovereign' },
  sdk: { name:'선덕여왕', ch:'덕', fac:'sil', cls:'sag', sp:'jgj', st:[78,40,94,58,80], kind:'wisdom' },
  kcc: { name:'김춘추', ch:'춘', fac:'sil', cls:'sag', sp:'wgj', st:[80,55,92,68,85], kind:'virtue' },
  mmw: { name:'문무왕', ch:'법', fac:'sil', cls:'cav', sp:'hrd', st:[90,86,82,74,85], kind:'dragon' }
});
Object.assign(H.ys, { sp:'tdg', kind:'divine' });

/* ----- 새 세력 ----- */
Object.assign(FAC, { us:'우산국', ps:'포상팔국', ga:'가야', bd:'비담군' });

/* ----- 새 우군·적장 ----- */
Object.assign(H, {
  // 동천왕 편
  miu: { name:'밀우', ch:'밀', fac:'gog', cls:'inf', sp:'mj', st:[74,84,52,60,50], kind:'last' },
  yuyu:{ name:'유유', ch:'유', fac:'gog', cls:'inf', sp:'mj', st:[66,78,66,74,55], kind:'ambush' },
  gks: { name:'관구검', ch:'검', fac:'wei', cls:'cav', sp:'dj', st:[88,80,82,70,50], kind:'cmd' },
  wgi: { name:'왕기', ch:'기', fac:'wei', cls:'cav', sp:'cg', st:[78,82,62,70,50], kind:'valor' },
  wsj: { name:'위 서안평 수장(가상)', ch:'평', fac:'wei', cls:'inf', sp:'sj', st:[80,72,56,52,40], kind:'wall' },
  // 신라 건국기·삼한기
  sbd: { name:'소벌도리', ch:'벌', fac:'sil', cls:'inf', sp:'mj', st:[76,74,56,55,60], kind:'guard' },
  alp: { name:'알평', ch:'평', fac:'sil', cls:'inf', sp:'mj', st:[72,72,60,55,60], kind:'grit' },
  sur: { name:'석우로', ch:'우', fac:'sil', cls:'cav', sp:'pg', st:[84,86,66,78,60], kind:'valor' },
  iem: { name:'이음', ch:'음', fac:'sil', cls:'inf', sp:'mj', st:[76,74,60,56,55], kind:'guard' },
  wj:  { name:'왜 수장(가상)', ch:'왜', fac:'wa', cls:'inf', sp:'mj', st:[78,80,36,60,40], kind:'valor' },
  psj: { name:'포상팔국 맹주(가상)', ch:'포', fac:'ps', cls:'cav', sp:'cg', st:[80,78,55,60,40], kind:'cmd' },
  psb: { name:'포상팔국 장수(가상)', ch:'팔', fac:'ps', cls:'inf', sp:'mj', st:[74,76,40,54,38], kind:'grit' },
  // 이사부·진흥왕
  usj: { name:'우산국 수장(가상)', ch:'산', fac:'us', cls:'cav', sp:'cg', st:[74,80,48,66,40], kind:'valor' },
  gcb: { name:'거칠부', ch:'칠', fac:'sil', cls:'sag', sp:'cm', st:[88,60,86,64,70], kind:'scheme' },
  gjn: { name:'구진', ch:'진', fac:'sil', cls:'inf', sp:'mj', st:[74,78,52,58,55], kind:'guard' },
  sdh: { name:'사다함', ch:'함', fac:'sil', cls:'cav', sp:'pg', st:[76,86,60,84,70], kind:'valor', hwarang:true },
  dgw: { name:'대가야 왕(가상)', ch:'가', fac:'ga', cls:'cav', sp:'cg', st:[68,72,54,60,36], kind:'guard' },
  dgj: { name:'대가야 장수(가상)', ch:'장', fac:'ga', cls:'inf', sp:'mj', st:[70,76,42,56,36], kind:'grit' },
  // 선덕·김유신
  ksh: { name:'김서현', ch:'서', fac:'sil', cls:'cav', sp:'cg', st:[80,80,66,60,60], kind:'cmd' },
  kyc: { name:'김용춘', ch:'용', fac:'sil', cls:'cav', sp:'dj', st:[84,78,74,66,60], kind:'cmd' },
  bnj: { name:'비령자', ch:'령', fac:'sil', cls:'inf', sp:'mj', st:[70,82,40,56,50], kind:'last' },
  gjn2:{ name:'거진', ch:'거', fac:'sil', cls:'cav', st:[64,78,40,66,45], kind:'valor', hwarang:true },
  glj: { name:'고구려 낭비성 장수(가상)', ch:'낭', fac:'gog', cls:'inf', sp:'sj', st:[84,78,52,50,40], kind:'wall' },
  alc: { name:'알천', ch:'천', fac:'sil', cls:'cav', sp:'dj', st:[90,88,72,66,65], kind:'divine' },
  ptn: { name:'필탄', ch:'탄', fac:'sil', cls:'inf', sp:'mj', st:[72,76,50,56,55], kind:'guard' },
  uso: { name:'우소', ch:'소', fac:'bae', cls:'cav', sp:'pg', st:[76,80,50,68,45], kind:'valor' },
  uj:  { name:'의직', ch:'직', fac:'bae', cls:'cav', sp:'cg', st:[84,84,60,64,50], kind:'cmd' },
  bdm: { name:'비담', ch:'담', fac:'bd', cls:'cav', sp:'dj', st:[78,76,62,64,40], kind:'cmd' },
  yjg: { name:'염종', ch:'종', fac:'bd', cls:'inf', sp:'mj', st:[68,72,56,54,38], kind:'grit' },
  // 삼국통일
  lgh: { name:'이근행', ch:'근', fac:'tang', cls:'cav', sp:'dj', st:[86,84,66,68,50], kind:'cmd' },
  ljk: { name:'이적', ch:'적', fac:'tang', cls:'cav', sp:'dj', st:[90,76,86,66,60], kind:'scheme' },
  kwj: { name:'김원술', ch:'술', fac:'sil', cls:'cav', sp:'yj', st:[76,82,50,64,45], kind:'grit' },
  sou: { name:'설오유', ch:'오', fac:'sil', cls:'cav', sp:'pg', st:[78,84,56,72,55], kind:'valor' }
});
Object.assign(H.kim, { kind:'guard' });   // 김춘추의 '인덕'과 겹치지 않게
PORT_IDS.push('miu','yuyu','gks','wgi','wsj','sbd','alp','sur','iem','wj','psj','psb','usj','gcb','gjn','sdh','dgw','dgj','ksh','kyc','bnj','gjn2','glj','alc','ptn','uso','uj','bdm','yjg','lgh','ljk','kwj','sou','djw','hbg','isb','jhw','sdk','kcc','mmw');

/* =====================  신라 장 + 고구려 동천왕 편: 전투 틀과 설정  ===================== */
GSPEC.nv = ['nav', null, 'front']; GNAME.nv = '수군';
// 우산국 바다 지도: 왼쪽 신라 해안, 가운데 바다, 오른쪽 우산국 섬
const USAN_MAP = [
  "...FBBBBBBBBMMMM", "..F.BBBBBBBBFMMM", "....BBBBBBBB.FMM", ".V..BBwBBBBB..FM",
  "....BBBBBBBBR..F", "..F.BBBBBBBB....", "....BBBBBBBB.C..", "....BBwBBBBB.V..",
  "..F.BBBBBBBB...F", "....BBBBBBBBF..M", ".V..BBBBBBBB..MM", "....BBBBBBBB.FMM",
  "..F.BBBBBBBBMMMM", "...FBBBBBBBBMMMM"
];
GMAPS.usan = { m: USAN_MAP, L: [13,6],
  P: [[4,6],[5,5],[5,7],[4,4],[4,8],[5,3],[5,9],[3,6],[3,5],[3,7],[3,4],[3,8],[2,5],[2,7],[2,6],[3,3],[3,9],[2,4],[2,8]],
  fr: [[9,6],[9,5],[9,7],[10,6],[9,4],[9,8],[10,5],[10,7],[8,6],[8,5],[8,7],[10,4],[10,8],[9,3],[9,9]],
  md: [[11,6],[11,5],[11,7],[11,4],[11,8],[12,6],[12,5],[12,7]],
  bk: [[12,4],[12,8],[12,3],[12,9],[13,5],[13,7],[11,3],[11,9]],
  fl: [[10,2],[10,10],[9,2],[9,10],[11,2],[11,10]], out: [[10,2],[10,10],[9,2],[9,10]],
  res: [[14,5],[14,7],[14,3],[14,9],[15,6],[15,4],[15,8]] };

function silBattle(c) {
  const M = GMAPS[c.map], map = M.m, used = new Set(), units = [];
  const pf = c.pf || 'sil', pname = FAC[pf];
  const ok = (x, y) => { const t = map[y] && map[y][x]; return t && t !== 'W' && t !== 'X' && !used.has(x + ',' + y); };
  const take = (spec, order) => {
    if (Array.isArray(spec[0])) { for (const [x, y] of spec) if (ok(x, y)) { used.add(x + ',' + y); return [x, y]; } return [0, 0]; }
    for (const y of spec) for (const x of order) if (ok(x, y)) { used.add(x + ',' + y); return [x, y]; } return [0, 0];
  };
  used.add(M.L.join(','));
  const pr = M.P;
  { const [x, y] = take(pr, GCE); units.push(hr('p', c.hero, x, y, { leader: true })); }
  for (const id of c.allies || []) { const [x, y] = take(pr, GCE); units.push(hr('p', id, x, y)); }
  const pc = c.sea ? [['nav','e'],['nav','e'],['nav','n'],['nav','n'],['inf','e'],['inf','n'],['arc','e'],['arc','n'],['arc','n'],['cav','e']]
    : [['inf','e'],['inf','e'],['inf','n'],['inf','n'],['arc','e'],['arc','e'],['arc','n'],['arc','n'],['cav','e'],['cav','e']];
  for (const [cl, q] of pc) { const [x, y] = take(pr, GCE); units.push(P(pf, cl, x, y, q)); }
  for (let i = 0; i < 2; i++) { const [x, y] = take(pr, GEO); const s = c.pspec; units.push(tr('p', pf, s[0], x, y, 'e', { sp: s[1], nm: pname + ' ' + s[2].replace(/^(신라|고구려)\s/, '') })); }
  // 숨어 있는 부대(복병): 숲·산 칸에서 고른다
  const hideTiles = (lo, hi) => { const r = []; for (let y = lo; y <= hi; y++) for (let x = 0; x < map[0].length; x++) if ('FM'.includes(map[y][x]) && ok(x, y)) r.push([x, y]); return r; };
  const ambPlace = (team, fac, cl, n, lo, hi, res) => {
    const c2 = hideTiles(lo, hi); c2.sort((a, b) => Math.abs(a[0] - 8) - Math.abs(b[0] - 8));
    for (let i = 0; i < n && c2.length; i++) { const [x, y] = c2.shift(); used.add(x + ',' + y); units.push(tr(team, fac, cl, x, y, 'e', { amb: true, nm: FAC[fac] + ' 복병' + (res ? '' : ''), ...(team === 'e' ? { ar: 2 } : {}) })); }
  };
  if (c.ambP) ambPlace('p', pf, c.ambP[0], c.ambP[1], c.sea ? 0 : 6, c.sea ? 13 : 9);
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
  if (c.ambE) ambPlace('e', fac, c.ambE[0], c.ambE[1], 0, c.sea ? 13 : 7);
  { const gn = c.guard != null ? c.guard : 2, near = [];
    for (let d = 1; d <= 3; d++) for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++) if (Math.abs(dx) + Math.abs(dy) === d) near.push([M.L[0] + dx, M.L[1] + dy]);
    let k = 0;
    for (const [x, y] of near) { if (k >= gn) break; if (y < 0 || y >= map.length || x < 0 || x >= map[0].length || !ok(x, y)) continue; used.add(x + ',' + y); k++;
      units.push(tr('e', fac, 'inf', x, y, 'e', { sp: 'jj', nm: FAC[fac] + ' 친위보병', ...HOLD(0, 99) })); } }
  if (c.res) {
    mkUnits(c.res.mix, c.res.fac || fac, c.res);
    for (const id of c.res.heroes || []) { const [x, y] = take(M.res, GEO); units.push(hr('e', id, x, y, RES(c.res.at, 2, c.res.msg))); }
  }
  return { id: c.id, nation: 'sg', title: c.title, year: c.year, side: { p: pname, e: c.sideE }, time: c.time || 'day', lvRange: c.lv, scale: c.scale, hard: c.hard, ...(c.join ? { join: c.join } : {}),
    map: map.slice(), mode: 'leader', limit: c.limit || 16, goalWin: c.goalWin, goalLose: c.hero_n + '이(가) 쓰러지거나, ' + pname + '군이 전멸하거나, ' + (c.limit || 16) + '턴이 지나면 패배', units };
}

const SIL_CFG = [
 // ---- 고구려 동천왕 ----
 { id:'djw_seoan', pf:'gog', title:'서안평 공격', year:'242년', sideE:'위', fac:'wei', map:'city', hero:'djw', hero_n:'동천왕', allies:['miu'], pspec:['cav','km','개마무사'],
   leader:'wsj', heroes:[], mix:{ jj:3, jjo:2, inf:3, arc:3, nb:2, cav:2 }, res:{ at:6, mix:{ inf:2, arc:2, cav:2 }, msg:'요동의 위군 구원대가 성 밖으로 달려왔다!' },
   goalWin:'서안평성을 깨고 위의 수장을 쓰러뜨리기. 성루의 궁병을 먼저 흔든 뒤 성문으로 들어서자', duels:['wsj'], lv:[6,12], scale:0.4, hard:0.98 },
 { id:'djw_biryu', pf:'gog', title:'비류수·양맥 전투', year:'244~246년경', sideE:'위', fac:'wei', map:'river', hero:'djw', hero_n:'동천왕', allies:['miu','yuyu'], pspec:['cav','km','개마무사'],
   leader:'gks', heroes:[['wgi','front']], mix:{ inf:4, jj:2, arc:3, cav:3, cg:2, nb:2 }, res:{ at:5, mix:{ inf:2, cav:2, arc:2 }, msg:'위의 후속 부대가 강 건너에서 몰려왔다!' },
   goalWin:'비류수에서 위의 관구검을 쓰러뜨리기. 강을 건너는 위군은 느려지니 건너오는 순간을 활과 기병으로 꺾자', duels:['wgi'], ambP:['arc',2], lv:[7,13], scale:0.4, hard:0.99 },
 { id:'djw_hwando', pf:'gog', title:'환도성 함락과 반격', year:'245~246년', sideE:'위', fac:'wei', map:'field', hero:'djw', hero_n:'동천왕', allies:['miu','yuyu'], pspec:['cav','km','개마무사'],
   leader:'wgi', heroes:[['gks','back']], mix:{ inf:4, jj:2, cav:4, cg:2, arc:3, nb:2 }, res:{ at:4, mix:{ inf:3, cav:3, arc:2 }, msg:'환도성이 떨어지고 위군이 동천왕을 추격해 왔다!' },
   goalWin:'추격해 온 위의 왕기를 쓰러뜨리기. 밀우가 시간을 벌고 유유가 숨어서 기회를 노리니 숲의 복병이 일어설 때까지 버티자', duels:['gks'], ambP:['inf',2], limit:18, join:['djw'], lv:[8,14], scale:0.4, hard:1.0 },
 // ---- 신라: 박혁거세·이사부·진흥왕 ----
 { id:'sil_sarobang', title:'사로국 방어', year:'기원전 50년', sideE:'왜', fac:'wa', map:'field', hero:'hbg', hero_n:'박혁거세', allies:['sbd','alp'], pspec:['inf','jj','6촌 중장보병'],
   leader:'wj', heroes:[], mix:{ inf:5, ac:2, arc:2, cav:2 }, res:{ at:5, mix:{ inf:2, cav:2 }, msg:'바다를 건너온 왜의 후속 무리가 해변에서 올라왔다!' },
   goalWin:'사로국 들판에서 왜의 수장을 쓰러뜨리기. 박혁거세의 신덕이 3칸 안 아군을 지켜 주니 곁에 군을 모으자', duels:['wj'], ambP:['arc',2] },
 { id:'sil_galhwa', title:'갈화성 구원', year:'212년', sideE:'포상팔국', fac:'ps', map:'river', hero:'hbg', hero_n:'박혁거세', allies:['sur','iem'], pspec:['inf','jj','신라 중장보병'],
   leader:'psj', heroes:[['psb','front']], mix:{ inf:4, jj:2, arc:3, cav:3, ac:2 }, res:{ at:5, mix:{ inf:2, cav:2, arc:2 }, msg:'포상팔국의 후속 연합군이 강 건너에서 몰려왔다!' },
   goalWin:'갈화성 앞 강에서 포상팔국의 맹주를 쓰러뜨리기. 연합군이라 따로 움직이니 한 부대씩 끊어서 꺾자', duels:['psb'], join:['hbg'] },
 { id:'sil_usan', title:'우산국 정벌', year:'512년', sideE:'우산국', fac:'us', map:'usan', sea:true, hero:'isb', hero_n:'김이사부', allies:[], pspec:['nav',null,'신라 전선'],
   leader:'usj', heroes:[], mix:{ nv:3, inf:4, arc:3, cav:2 }, res:{ at:5, mix:{ nv:2, inf:2 }, msg:'섬 해안에서 우산국의 배가 더 나왔다!' },
   goalWin:'우산국 해안에서 수장을 쓰러뜨리기. 해륙장은 수계·혼란계로 적 수군을 묶고, 바다에서는 배 위의 적이 화계에 약하다', duels:[], ambE:['arc',2], join:['isb'], limit:18 },
 { id:'sil_hangang', title:'한강 상류 10군 탈환', year:'551년', sideE:'고구려', fac:'gog', map:'pass', hero:'jhw', hero_n:'진흥왕', allies:['gcb','gjn'], pspec:['inf','jj','신라 중장보병'],
   leader:'gjb', heroes:[['gsg','front']], mix:{ inf:4, jj:2, arc:3, cav:3, km:2 }, res:{ at:5, mix:{ inf:2, cav:2, arc:2 }, msg:'고구려의 후속 부대가 한강 상류로 몰려왔다!' },
   goalWin:'한강 상류에서 고구려 선봉장을 쓰러뜨리기. 거칠부의 모사 지략으로 산길의 적을 흔들고 정복군주의 기세를 모으자', duels:['gsg'] },
 { id:'sil_gwansan', existing:true, lv:0, join:[] },
 { id:'sil_daegaya', title:'대가야 정벌', year:'562년', sideE:'대가야', fac:'ga', map:'pass', hero:'jhw', hero_n:'진흥왕', allies:['isb','sdh'], pspec:['cav','pg','화랑 질풍기병'],
   leader:'dgw', heroes:[['dgj','front']], mix:{ inf:4, jj:2, arc:3, cav:3, pg:1, nb:2 }, res:{ at:5, mix:{ inf:2, cav:2, arc:2 }, msg:'가야 성안에서 군사가 몰려나왔다!' },
   goalWin:'대가야 왕을 쓰러뜨리기. 사다함의 화랑 질풍기병이 먼저 성문 앞을 치게 하고 이사부의 본대가 뒤따르자', duels:['dgj'], join:['jhw'] },
 // ---- 선덕여왕·김유신·김춘추 ----
 { id:'sil_nangbi', title:'낭비성 전투', year:'629년', sideE:'고구려', fac:'gog', map:'city', hero:'ys', hero_n:'김유신', allies:['ksh','kyc','bnj'], pspec:['inf','jj','신라 중장보병'],
   leader:'glj', heroes:[], mix:{ jj:3, jjo:2, inf:3, arc:3, nb:2, cav:2 }, res:{ at:6, mix:{ inf:2, arc:2, km:2 }, msg:'고구려의 구원군이 성 밖으로 달려왔다!' },
   goalWin:'낭비성을 깨고 고구려 성주를 쓰러뜨리기. 비령자의 결사대가 성문을 뚫을 때 김유신이 뒤를 이어 들어서자', duels:['glj'] },
 { id:'sil_okmun', title:'옥문곡 전투', year:'636년', sideE:'백제', fac:'bae', map:'pass', hero:'sdk', hero_n:'선덕여왕', allies:['alc','ptn','ys'], pspec:['inf','jj','신라 중장보병'],
   leader:'uso', heroes:[], mix:{ inf:4, jj:1, arc:3, cav:3, pg:2 }, res:{ at:5, mix:{ inf:2, cav:2 }, msg:'백제의 후속 부대가 골짜기로 내려왔다!' },
   goalWin:'옥문곡에서 백제 우소를 쓰러뜨리기. 지기삼사로 적의 움직임을 읽고 골짜기 숲의 복병으로 허리를 끊자', duels:[], ambP:['inf',3] },
 { id:'sil_daeyaseol', title:'대야성 설욕전', year:'642~648년', sideE:'백제', fac:'bae', map:'city', hero:'kcc', hero_n:'김춘추', allies:['ys','mmw','hs'], pspec:['inf','jj','신라 중장보병'],
   leader:'uj', heroes:[['yc','front']], mix:{ jj:3, jjo:2, inf:3, arc:3, nb:3, cav:2 }, res:{ at:6, mix:{ inf:2, arc:2, cav:2 }, msg:'백제의 구원군이 성 밖으로 몰려왔다!' },
   goalWin:'백제의 의직을 쓰러뜨려 대야성의 한을 풀기. 김춘추의 인덕이 아군을 이끄니 김유신과 함께 성문을 열자', duels:['yc'] },
 { id:'sil_bidam', title:'비담의 난 · 월성 공방', year:'647년', sideE:'비담군', fac:'bd', map:'city', hero:'sdk', hero_n:'선덕여왕', allies:['ys','alc','kcc','mmw'], pspec:['inf','jj','신라 중장보병'],
   leader:'bdm', heroes:[['yjg','front']], mix:{ jj:2, jjo:2, inf:4, arc:3, cav:3, nb:1 }, res:{ at:6, mix:{ inf:3, cav:2, arc:2 }, msg:'월성 밖의 반란군이 성문 앞으로 몰려왔다!' },
   goalWin:'반란군의 수괴 비담을 쓰러뜨려 월성을 지키기. 선덕여왕이 쓰러지면 끝이니 김유신·알천과 함께 성문 안에서 버티자', duels:['yjg'], join:['sdk'], limit:18 },
 { id:'sil_hws', existing:true, join:[], extra:[['kcc',6,10],['mmw',6,9]] },
 // ---- 문무왕: 삼국통일 ----
 { id:'sil_sabi', title:'사비성 함락', year:'660년', sideE:'백제', fac:'bae', map:'river', hero:'mmw', hero_n:'문무왕', allies:['ys','kcc','hs'], pspec:['inf','jj','신라 중장보병'],
   leader:'ejw', heroes:[['stk','front'],['hsd','back']], mix:{ jj:3, inf:3, cav:3, arc:3, nb:2, pg:2 }, res:{ at:5, mix:{ inf:3, arc:2, cav:1 }, msg:'웅진 방면의 백제군이 강 건너에서 달려왔다!' },
   goalWin:'사비성 앞 강가에서 의자왕을 쓰러뜨리기. 호국대룡의 방어 기세가 3칸 안 아군을 지켜 주니 강을 건너는 적을 한 부대씩 꺾자', duels:['stk'], join:['kcc'] },
 { id:'sil_pyeongyang', title:'평양성 전투 · 신라', year:'668년', sideE:'고구려', fac:'gog', map:'city', hero:'mmw', hero_n:'문무왕', allies:['ys','kim','hs','ljk'], pspec:['inf','jj','신라 중장보병'],
   leader:'nk', heroes:[], mix:{ jj:3, jjo:3, inf:3, arc:3, nb:3, cav:2 }, res:{ at:6, mix:{ inf:3, arc:2, km:2 }, msg:'고구려의 마지막 군사가 성문 앞으로 몰려왔다!' },
   goalWin:'평양성을 깨고 연남건을 쓰러뜨리기. 이적의 당군과 함께 성문과 성루를 나누어 치자', duels:[], limit:18 },
 { id:'sil_maeso', title:'매소성 전투', year:'675년', sideE:'당', fac:'tang', map:'field', hero:'mmw', hero_n:'문무왕', allies:['ys','kwj','sou'], pspec:['inf','jj','신라 중장보병'],
   leader:'lgh', heroes:[], mix:{ inf:4, jj:2, cav:4, ac:2, arc:3, nb:2 }, res:{ at:4, mix:{ inf:3, cav:3, arc:2 }, msg:'당의 보급대와 후속 대군이 들판으로 쏟아져 나왔다!' },
   goalWin:'매소성에서 당의 이근행을 쓰러뜨리기. 당군은 보급이 길어 후속 부대가 늘어서니 먼저 총대장을 노리자', duels:[], ambP:['arc',2] },
 { id:'sil_gibolpo', existing:true, join:['ys','mmw'], extra:[['ys',1,4],['mmw',1,8]] }
];
SIL_CFG.forEach((c, i) => {
  if (c.id.startsWith('djw_')) { BATTLES[c.id] = silBattle(c); return; }
  const k = i - 3;   // 동천왕 3전 다음부터 신라 15전
  const lo = Math.min(91, 79 + Math.round(k * 0.9));
  c.lv = [lo, lo + 8]; c.scale = 0.4; c.hard = +(0.98 + k * 0.006).toFixed(3);
  if (c.existing) { Object.assign(BATTLES[c.id], { nation: 'sg', lvRange: c.lv, scale: c.id === 'sil_hws' ? 0.2 : 0.3, hard: 1.0, join: c.join.length ? c.join : undefined }); if (!c.join.length) delete BATTLES[c.id].join; for (const [id, x, y] of c.extra || []) BATTLES[c.id].units.push(hr('p', id, x, y)); return; }
  BATTLES[c.id] = silBattle(c);
});
