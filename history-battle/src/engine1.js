/* =====================  규칙 데이터  ===================== */
const D4 = [[1,0],[-1,0],[0,1],[0,-1]];
const CLS = {
  inf: { n:'보병', min:1, max:1, mov:4, defB:1 },
  arc: { n:'궁병', min:2, max:3, mov:4, defB:0 },
  cav: { n:'기병', min:1, max:1, mov:5, defB:0 },
  sag: { n:'책사', min:1, max:2, mov:4, defB:-1, intAtk:1 },
  nav: { n:'전함', min:1, max:2, mov:5, defB:1 },
  gm:  { n:'호국무사', min:1, max:2, mov:5, defB:0, spells:['heal','fire'], mpK:.3 }
};
const BEATS = { inf:'arc', arc:'cav', cav:'inf' };
// 특수병종: 기본 병종(상성·지형·그림)은 그대로 두고 사거리·이동·방어 같은 수치만 바꾼다
const SPEC = {
  ac: { n:'궁기병',   base:'cav', min:2, max:2,                    note:'말 탄 궁수. 이동·상성·지형은 기병과 같고 사거리는 2칸.' },
  bk: { n:'백의궁기장', base:'cav', min:2, max:3, atkB:2, critB:10, note:'백의를 입고 말 위에서 활을 쏘는 장수. 기병 이동력, 사거리 2~3칸, 공격 +2, 치명타 +10%. 상성·지형은 기병과 같음.' },
  gs: { n:'신궁장',   base:'cav', min:2, max:4, atkB:2, critB:12, note:'말 탄 신궁. 기병 이동력, 사거리 2~4칸, 공격 +2, 치명타 +12%. 상성·지형은 기병과 같음.' },
  mj: { n:'맹장',     base:'inf', defB:3, atkB:1,               note:'보병보다 단단하고(방어 +2) 공격 +1.' },
  pg: { n:'질풍기병', base:'cav', mov:6,                        note:'이동 6칸의 빠른 기병.' },
  ht: { n:'호태왕',   base:'cav', defB:2, atkB:3, critB:8,       note:'영락태왕. 공격 +3, 방어 +2, 치명타 +8%. 상성·지형은 기병과 같음.' },
  dm: { n:'대막리지', base:'cav', defB:3, atkB:2, critB:6,       note:'고구려 최고 관직. 방어 +3, 공격 +2, 치명타 +6%. 상성·지형은 기병과 같음.' },
  gn: { n:'군신',     base:'cav', min:1, max:2, atkB:1, defB:1, spells:['fire','water','earth','confuse'], mpK:.3, note:'전쟁의 신이라 불린 지략가. 사거리 1~2칸, 공격 +1, 방어 +1, 화계·수계·지계·혼란계를 쓸 수 있음. 상성·지형은 기병과 같음.' },
  yj: { n:'용장',     base:'cav', atkB:3, defB:2, critB:10, movB:1, note:'백만 대군 속에서도 홀로 길을 여는 맹장. 기병 이동력 +1, 공격 +3, 방어 +2, 치명타 +10%. 상성·지형은 기병과 같음.' },
  da: { n:'독안무장', base:'cav', atkB:2, defB:1, rage:2,            note:'눈을 잃고도 물러서지 않는 맹장. 공격 +2, 방어 +1, 병력이 절반 이하로 줄면 공격 +2 더. 상성·지형은 기병과 같음.' },
  cg: { n:'철기장군', base:'cav', defB:2, atkB:2,               note:'중무장한 기병. 방어 +2, 공격 +2.' },
  dg: { n:'돌격장',   base:'cav', atkB:1, charge:1,              note:'모용선비계 돌격 기병. 공격 +1, 출발점에서 3칸 이상 달려가 공격하면 피해 30% 증가.' },
  km: { n:'개마무사', base:'cav', mov:4, defB:3, atkB:1,          note:'말과 사람 모두 갑옷을 입은 중장기병. 방어 +3, 공격 +1, 이동 4칸.' },
  my: { n:'명궁',     base:'arc', atkB:1, critB:12,               note:'이름난 궁수. 공격 +1, 치명타 +12%.' },
  sj: { n:'수성장',   base:'inf', defB:3, hold:2,                 note:'성을 지키는 장수. 방어 +2, 성문·성루·요새·성채 위에서는 방어 +2 더.' },
  dj: { n:'대장군',   base:'cav', atkB:1, defB:1, ak:'cmd',       note:'대군을 이끄는 기병 장수. 공격 +1, 방어 +1, 3칸 안의 아군은 공격 +1.' },
  tc: { n:'천책상장', base:'cav', atkB:3, defB:2, critB:8, ak:'cmd', note:'당 태종의 관직. 공격 +3, 방어 +2, 치명타 +8%, 3칸 안의 아군은 공격 +1.' },
  ms: { n:'모사',     base:'sag', weak:1,                        note:'계략으로 적을 흔드는 책사. 3칸 안의 적은 공격 -1, 혼란계로 적을 멈춰 세울 수 있음.' },
  cm: { n:'참모',     base:'sag', ak:'guard',                    note:'작전을 짜는 참모. 2칸 안의 아군은 방어 +1.' },
  nb: { n:'노병',     base:'arc', mov:3, atkB:2, critB:6, still:1,   note:'쇠뇌를 쏘는 병사. 공격 +2, 치명타 +6%, 이동 3칸. 제자리에서만 쏠 수 있어 이동한 턴에는 공격하지 못함.' },
  ds: { n:'도사',     base:'sag', spells:['confuse','weak','shield'], note:'방술로 전장을 흔드는 도사. 혼란계·약화계(적 공격 -2, 2턴)·둔갑(아군 방어 +2, 2턴)을 쓸 수 있음.' },
  jj: { n:'중장보병', base:'inf', mov:3, defB:4, atkB:1,           note:'두꺼운 갑옷의 보병. 방어 +3, 공격 +1, 이동 3칸.' },
  cj: { n:'전차병',   base:'cav', atkB:1, defB:1, charge:1.5, ban:['F','M','w','B'], note:'전차를 모는 병사. 출발점에서 3칸 이상 달려가 공격하면 피해 50% 증가. 숲·산·여울·대하는 지나지 못함.' },
  gsg: { n:'거서간',   base:'inf', atkB:1, defB:2, ak:'guard', note:'사로 6촌이 받든 첫 군주. 공격 +1, 방어 +2, 2칸 안의 아군은 방어 +1.' },
  hrj: { n:'해륙장',   base:'cav', atkB:1, defB:1, spells:['water','confuse'], mpK:.25, note:'바다와 땅을 오가며 싸우는 장군. 공격 +1, 방어 +1, 수계·혼란계를 쓸 수 있음. 상성·지형은 기병과 같음.' },
  ssw: { n:'순수왕',   base:'cav', atkB:1, defB:1, ak:'cmd', note:'영토를 돌며 직접 군을 이끄는 왕. 공격 +1, 방어 +1, 3칸 안의 아군은 공격 +1.' },
  jgj: { n:'지기장',   base:'sag', ak:'guard', note:'앞일을 내다보는 책사. 혼란계와 회복계를 쓰고, 2칸 안의 아군은 방어 +1.' },
  tdg: { n:'태대각간', base:'cav', atkB:3, defB:3, critB:10, movB:1, note:'신라 최고의 관직. 기병 이동력 +1, 공격 +3, 방어 +3, 치명타 +10%.' },
  wgj: { n:'외교군주', base:'sag', ak:'guard', note:'외교와 지략으로 판을 짜는 군주. 혼란계와 회복계를 쓰고, 2칸 안의 아군은 방어 +1.' },
  hrd: { n:'호국대룡', base:'cav', atkB:2, defB:2, note:'바다를 지키는 용이 된 왕. 공격 +2, 방어 +2. 상성·지형은 기병과 같음.' },
  cgj: { n:'철기군주', base:'cav', atkB:1, defB:2, movB:1, note:'철기를 이끌고 끝까지 싸우는 군주. 이동 +1, 공격 +1, 방어 +2.' },
  ojg: { n:'개국궁장', base:'cav', min:2, max:3, forestDef:1, note:'건국기의 기마 궁수. 사거리 2~3칸이고, 숲·산에서 방어 +1.' },
  jcg: { n:'정복기병', base:'cav', defB:2, charge:1.3, note:'중갑을 두른 철기병. 방어 +2, 출발점에서 3칸 이상 달려가 공격하면 피해 30% 증가.' },
  ss:  { n:'수사', base:'cav', mov:4, defB:3, atkB:1, note:'말과 사람 모두 갑옷을 입은 백제의 중장기병. 이동 4칸, 방어 +3, 공격 +1.' },
  jy:  { n:'정예 기병', base:'cav', atkB:1, defB:1, note:'왕과 장군을 따르는 정예 기병. 공격 +1, 방어 +1.' },
  tsb: { n:'태자 선봉기병', base:'cav', atkB:1, movB:1, note:'선봉을 서는 기병. 이동 +1, 공격 +1.' },
  gsc: { n:'공성 충차병', base:'inf', movB:-1, siege:1.3, note:'충차로 성을 부수는 병사. 이동 -1, 성문·성루·요새·성채 위의 적에게 피해 30% 증가.' },
  jp:  { n:'좌평 참모', base:'sag', ak:'guard', note:'백제의 좌평급 참모. 혼란계와 회복계를 쓰고, 2칸 안의 아군은 방어 +1.' },
  gsd: { n:'결사대장', base:'inf', atkB:1, defB:2, gritB:3, note:'죽음을 각오한 결사대. 공격 +1, 방어 +1, 병력이 30% 이하가 되면 방어 +3.' },
  hm: { n:'호국무사', base:'gm', atkB:1, defB:1, note:'나라를 지키는 무사. 공격 +1, 방어 +1, 회복계와 화계를 쓸 수 있음.' },
  ks: { n:'호국책사', base:'gm', min:1, max:2, intAtk:1, mov:6, defB:-1, atkB:-2, hpK:.7, mpK:.55, ak:'guard', spells:['heal','fire','water','earth','wind','confuse','weak','shield'], note:'말 탄 책사. 이동 6칸, 병력·공격·방어는 낮지만 기력이 많고 회복·화수지풍 4계·혼란계·약화계·둔갑 등 책략 8종을 모두 씁니다. 2칸 안의 아군은 방어 +1.' },
  lsp: { n:'창병', base:'inf', antiCav:.2, noCavEdge:1, note:'창을 세워 기병을 막는 보병. 기병이 공격해도 상성 이득이 없고 피해 20% 감소. 궁병에게는 약하다.' },
  lsw: { n:'보병', base:'inf', rangedDef:.15, defB:1, note:'방패를 든 보병. 방어 +1, 2칸 이상 떨어진 곳에서 쏘는 공격의 피해 15% 감소.' },
  hcv: { n:'중기병', base:'cav', note:'갑주를 두른 정규 기병. 경기병보다 단단하고 느리다.' },
  lar: { n:'궁병', base:'arc', forestDef:1, note:'숲과 산을 끼고 쏘는 궁수. 숲·산 위에서는 방어 +1.' },
  lcv: { n:'경기병', base:'cav', movB:1, defB:-1, note:'가볍게 달리는 기병. 이동 +1, 방어 -1.' },
  hr: { n:'화랑',     base:'cav', mov:5, atkB:1, defB:1, note:'[임시] 신라의 화랑. 날쌘 중기병으로 이동 5칸, 공격 +1, 방어 +1.' },
  hb: { n:'화백',     base:'sag', spells:['confuse','heal'], note:'[임시] 신라의 화백 회의 대표. 혼란계와 회복계를 쓴다.' },
  sn: { n:'선인',     base:'sag', spells:['weak','shield'], note:'[임시] 고구려의 선인. 약화계(적 공격 -2)와 둔갑(아군 방어 +2)을 쓴다.' },
  bs: { n:'박사',     base:'sag', ak:'guard', spells:['heal'], note:'[임시] 백제의 박사. 회복계를 쓰고, 2칸 안의 아군은 방어 +1.' },
  ui: { n:'의원',     base:'sag', spells:['heal'], hpK:.8, note:'다친 병사를 돌보는 의원. 회복계만 쓸 수 있고, 병력과 방어가 낮아 뒤에서 아군을 살려야 합니다.' },
  sr: { n:'승려',     base:'sag', ak:'guard', heal:.08,           note:'기도로 병사를 돕는 승려. 2칸 안의 아군은 방어 +1, 매 턴 시작에 8% 회복.' }
};
const hasK = (u, k) => u.kind === k || !!(u.sp && SPEC[u.sp] && SPEC[u.sp].ak === k);
const clsOf = u => (u.sp && SPEC[u.sp]) ? { ...CLS[u.cls], ...SPEC[u.sp] } : CLS[u.cls];
const NO = 99;
const TERR = {
  '.': { n:'평지',   def:0, cost:{ inf:1, arc:1, cav:1, sag:1, nav:NO } },
  'F': { n:'숲',     def:2, cost:{ inf:1, arc:1, cav:2, sag:2, nav:NO } },
  'M': { n:'산',     def:3, cost:{ inf:2, arc:2, cav:3, sag:3, nav:NO } },
  'w': { n:'여울',   def:0, cost:{ inf:2, arc:2, cav:3, sag:2, nav:2 } },
  'D': { n:'황무지', def:0, cost:{ inf:1, arc:1, cav:2, sag:2, nav:NO } },
  'W': { n:'하천',   def:0, cost:{ inf:NO, arc:NO, cav:NO, sag:NO, nav:NO } },
  'B': { n:'대하',   def:0, cost:{ inf:2, arc:2, cav:2, sag:2, nav:1 } },
  'X': { n:'성벽',   def:0, cost:{ inf:NO, arc:NO, cav:NO, sag:NO, nav:NO } },
  'G': { n:'성문',   def:1, cost:{ inf:1, arc:1, cav:1, sag:1, nav:NO } },
  'K': { n:'성루',   def:3, cost:{ inf:1, arc:1, cav:2, sag:1, nav:NO } },
  'V': { n:'마을',   def:0, heal:.10, cost:{ inf:1, arc:1, cav:1, sag:1, nav:NO } },
  'R': { n:'요새',   def:2, heal:.15, cost:{ inf:1, arc:1, cav:1, sag:1, nav:NO } },
  'C': { n:'성채',   def:3, heal:.20, cost:{ inf:1, arc:1, cav:2, sag:1, nav:NO } }
};
for (const k of Object.keys(TERR)) TERR[k].cost.gm = TERR[k].cost.cav;
const HIDE_T = ['F', 'M'];
const GROW = 0.35, LV_MAX = 99, XP_PER_LV = 100;
function xpNeed(lv) { return XP_PER_LV + Math.round(Math.max(0, (lv || 1) - 20) * 2.5); }
const clampSt = v => Math.max(1, Math.min(100, Math.round(v)));
const canCast = u => u.cls === 'sag' || !!clsOf(u).spells;
const spellsOf = u => (u.cls === 'sag' && SPEC[u.sp] && SPEC[u.sp].spells) ? SPELLS.filter(s => SPEC[u.sp].spells.includes(s.id)) : u.cls === 'sag' ? SPELLS.filter(s => !s.only || s.only.includes(u.sp)) : SPELLS.filter(s => (clsOf(u).spells || []).includes(s.id));
const KIND = {
  last:   { n:'결사항전',  note:'병력이 줄수록 공격이 늘어납니다(최대 +60%).' },
  founder:  { n:'개국의 군주', note:'3칸 안 아군은 방어 +1, 매 턴 시작에 병력 3% 회복.' },
  majesty:  { n:'칠지도의 위엄', note:'3칸 안 아군은 치명타 +10%, 5칸 안 적은 공격 -1.' },
  weakspot: { n:'빈틈 노리기', note:'병력이 절반 이하인 적에게 피해 30% 증가.' },
  mireuk:   { n:'미륵 서원', note:'3칸 안 아군은 매 턴 시작에 병력 5% 회복.' },
  loyal:    { n:'충간', note:'5칸 안에 숨은 적의 복병을 간파해 드러냅니다.' },
  archer:   { n:'주몽의 신궁', note:'치명타 확률 +15%.' },
  conqueror:{ n:'정복의 기세', note:'적을 쓰러뜨리면 자신의 병력이 20% 회복됩니다.' },
  divine: { n:'신장',      note:'3칸 안의 아군은 공격 +2.' },
  cmd:    { n:'지휘',      note:'3칸 안의 아군은 공격 +1.' },
  guard:  { n:'진형',      note:'2칸 안의 아군은 방어 +1.' },
  wall:   { n:'성주',      note:'스스로 방어 +2, 3칸 안의 아군은 방어 +1.' },
  kaema:  { n:'중갑',  note:'중갑 기병. 방어 +2, 이동 -1.' },
  valor:  { n:'백의 무쌍', note:'치명타 확률 +10%.' },
  grit:   { n:'불굴',      note:'병력이 30% 이하가 되면 방어 +3.' },
  ambush: { n:'기습의 달인', note:'전투 시작과 매 첫 공격이 기습: 피해 1.8배, 반격 없음.' },
  virtue: { n:'인덕',      note:'살아 있는 동안 아군 공격 +2(사기). 쓰러지면 아군 사기가 크게 꺾입니다.' },
  sindeok: { n:'신덕', note:'3칸 안 아군은 회피 +10%, 막기 +10%.' },
  sovereign:{ n:'정복군주', note:'적 부대를 쓰러뜨릴 때마다 아군 사기가 오릅니다(한 전투에 최대 2번).' },
  wisdom: { n:'지기삼사', note:'3칸 안 아군은 매 턴 시작에 기력 4 회복.' },
  dragon: { n:'호국대룡', note:'스스로 방어 +1, 3칸 안 아군은 방어 +1. 배 위에서는 각각 +2.' },
  scheme: { n:'모략',      note:'책략 위력 +30%. 적의 책략 피해는 20% 줄어듭니다.' }
};
const SPELLS = [
  { id:'fire',  n:'화계',   mp:8, kind:'atk',  terr:['.','F','B','G','K','R','C'], pw:.30, where:'평지·숲·대하와 성문·성루·요새·성채 위의 적',          fx:'숲과 배 위에서는 피해 30% 증가, 숲은 불타 황무지가 됩니다.' },
  { id:'water', n:'수계',   mp:8, kind:'atk',  terr:['w','B'],     pw:.34, where:'여울·대하(배)의 적',         fx:'' },
  { id:'earth', n:'지계',   mp:8, kind:'atk',  terr:['M','D'],     pw:.30, where:'산지·황무지의 적',            fx:'' },
  { id:'wind',  n:'풍계',   mp:6, kind:'atk',  terr:null, not:['K','G','R','C'], pw:.22, where:'성루·성문·요새·성채 밖 어디든',     fx:'' },
  { id:'heal',  n:'회복계', mp:8, kind:'heal', terr:null,          pw:.28, where:'아군(자신 포함)',            fx:'' },
  { id:'confuse', n:'혼란계', mp:10, kind:'conf', terr:null, only:['ms','gn','ds','jp','jgj','wgj'], pw:0, where:'3칸 안의 적(모사·군신·도사·좌평 참모 전용)', fx:'적이 1~2턴 동안 움직이지 못합니다.' },
  { id:'weak',   n:'약화계', mp:9,  kind:'weak',   terr:null, only:['ds'], pw:0, where:'3칸 안의 적(도사 전용)', fx:'적의 공격이 2턴 동안 2 줄어듭니다.' },
  { id:'shield', n:'둔갑',   mp:9,  kind:'shield', terr:null, only:['ds'], pw:0, where:'3칸 안의 아군(도사 전용)', fx:'아군의 방어가 2턴 동안 2 오릅니다.' }
];
const SPELL_RANGE = [1, 3], HEAL_RANGE = [0, 2];

/* =====================  상태와 도구  ===================== */
let W = 12, H_ = 12, MAP = [], BATTLE = null, UNITS = [];
const $ = id => document.getElementById(id);
const cellsEl = $('cells'), fxEl = $('fx'), infoEl = $('info'), hintEl = $('hint'), logEl = $('log'), turnEl = $('turn'), morEl = $('mor'), spellsEl = $('spells');
const bWait = $('bWait'), bSpell = $('bSpell'), bUndo = $('bUndo'), bEnd = $('bEnd');
const resultEl = $('result');
const FAST = () => !!window.__fast;
const sleep = ms => new Promise(r => setTimeout(r, FAST() ? 0 : ms));
const rnd = () => (window.__rand ? window.__rand() : Math.random());
let S;
const key = (x, y) => x + ',' + y;
const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H_;
const T = (x, y) => TERR[MAP[y][x]];
const costOf = (cls, x, y) => TERR[MAP[y][x]].cost[cls];
const heroFull = id => { const h = H[id]; if (!h) return ''; if (h.full) return h.full; if (h.comp) return (h.fb || h.name) + (h.sp && SPEC[h.sp] ? '(' + SPEC[h.sp].n + ')' : ''); return h.name; };
const fullName = u => (u && u.id && H[u.id]) ? heroFull(u.id) : ((u && u.name) || '');
const alive = u => u.hp > 0 && !u.res;
const unitAt = (x, y) => S.units.find(u => alive(u) && u.x === x && u.y === y);
const manh = (ax, ay, bx, by) => Math.abs(ax - bx) + Math.abs(ay - by);
const pct = v => Math.min(25, Math.round(v * 0.25));
const onBoat = (u, x = u.x, y = u.y) => u.cls !== 'nav' && MAP[y][x] === 'B';
const SAVE_KEY = 'krhist.v1';

// 레벨에 따른 실제 능력치: st는 기준 레벨(lv0)일 때의 값이고, 레벨이 오를수록 GROW씩 자란다.
function effSt(u) {
  const lv = u.lv || u.lv0 || 1, d = (lv - (u.lv0 || 1)) * GROW;
  return u.st.map(v => clampSt(v + d));
}
function calcStats(u) {
  const [tong, mu, ji, min, haeng] = effSt(u), c = clsOf(u);
  u.maxHp = Math.round(tong * (u.pc ? 0.8 : 0.5) * (c.hpK || 1));
  u.atk = Math.round((c.intAtk ? Math.max(mu * 0.18, ji * 0.15) : mu * 0.18)) + (c.atkB || 0);
  u.def = Math.max(1, Math.round(tong * 0.08) + c.defB) + (u.kind === 'kaema' ? 2 : 0);
  u.mov = c.mov + (c.movB || 0) + (min >= 85 ? 1 : 0) - (min <= 30 ? 1 : 0) - (u.kind === 'kaema' ? 1 : 0);
  u.int = ji;
  u.mpMax = u.cls === 'sag' ? Math.round(ji * 0.4) : (c.mpK ? Math.round(ji * c.mpK) : 0);
  u.crit = Math.min(35, pct(haeng) + (u.kind === 'valor' ? 10 : 0) + (u.kind === 'archer' ? 15 : 0) + (c.critB || 0)); u.dodge = pct(min); u.block = pct(tong);
}
function derive(src) {
  const u = { ...src };
  calcStats(u);
  u.hp = u.maxHp; u.mp = u.mpMax;
  u.done = false; u.hurt = false; u.fell = false; u.sx = u.x; u.sy = u.y;
  u.hid = !!u.amb; u.surp = !!u.amb || u.kind === 'ambush'; if (u.ar === undefined) u.ar = u.team === 'e' ? 2 : 0;
  return u;
}
function buildUnits(b) { return b.units.map(u => ({ ...u })); }
