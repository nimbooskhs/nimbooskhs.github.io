/* =====================  공용 데이터: 장수, 병사, 전투  ===================== */
const FAC = { hero:'호국', sil:'신라', bae:'백제', gog:'고구려', sui:'수', tang:'당', wa:'왜', bur:'부흥군', mal:'말갈', bir:'비류국', hae:'행인국', buk:'북옥저', pae:'패려', hy:'후연', dbu:'동부여', yr:'영류왕군', wei:'위', wu:'오', shu:'촉', hh:'후한', hg:'황건적', dt:'동탁군', wm:'왕망군', han:'한', xn:'흉노', oc:'오초칠국', ny:'남월', jn:'진(晉)', jy:'전연', jq:'전진', hj:'한·후조', bw:'북위', ln:'양·남조', bz:'북주·북제', tk:'동돌궐', gx:'군웅', ws:'위만조선', hn:'한사군군', mh:'마한' };
const CN = { inf:'보병', arc:'궁병', cav:'기병', sag:'책사', nav:'전함', gm:'호국무사' };
// 5능력치 [통솔, 무력, 지력, 민첩, 행운]. n 보통, e 정예, w 지친 병사
const Q = {
  n: { inf:[64,62,25,45,30], arc:[50,62,30,55,30], cav:[60,64,30,60,30], sag:[45,35,72,55,35], nav:[58,58,30,45,30] },
  e: { inf:[92,80,25,50,35], arc:[62,78,30,55,30], cav:[80,76,30,62,30], sag:[50,40,78,55,35], nav:[78,72,30,45,30] },
  w: { inf:[52,52,25,45,25], arc:[42,52,30,50,25], cav:[50,54,30,55,25], sag:[40,30,60,50,30], nav:[48,48,30,40,25] }
};
// 장수 (능력치는 사료를 바탕으로 한 시험판 초안)
const H = {
  ys:  { name:'김유신', ch:'유', fac:'sil', cls:'cav', st:[90,86,78,72,70], kind:'divine', sprite:'kimyusin' },
  hs:  { name:'김흠순', ch:'흠', fac:'sil', cls:'inf', st:[74,78,60,60,50] },
  pi:  { name:'김품일', ch:'품', fac:'sil', cls:'inf', st:[74,72,62,55,50] },
  bg:  { name:'김반굴', ch:'굴', fac:'sil', cls:'cav', st:[55,70,40,70,40], hwarang:true },
  gc:  { name:'김관창', ch:'창', fac:'sil', cls:'cav', st:[45,68,35,78,60], hwarang:true },
  kmr: { name:'김무력', ch:'무', fac:'sil', cls:'cav', sp:'cg', st:[88,86,62,65,75], kind:'cmd' },
  dodo:{ name:'도도',   ch:'도', fac:'sil', cls:'inf', st:[50,72,35,70,55] },
  wd:  { name:'우덕',   ch:'덕', fac:'sil', cls:'inf', st:[66,62,60,50,40] },
  tj:  { name:'탐지',   ch:'탐', fac:'sil', cls:'arc', st:[65,60,58,50,40] },
  kim: { name:'김인문', ch:'문', fac:'sil', cls:'sag', sp:'cm', st:[78,66,78,60,60], kind:'virtue' },
  sd:  { name:'시득',   ch:'득', fac:'sil', cls:'nav', st:[76,74,66,72,68] },
  gb:  { name:'계백',   ch:'계', fac:'bae', cls:'inf', st:[90,96,60,60,40], kind:'last', sprite:'gyebaek' },
  cs:  { name:'충상',   ch:'충', fac:'bae', cls:'inf', st:[68,64,72,50,40] },
  sy:  { name:'상영',   ch:'상', fac:'bae', cls:'arc', st:[72,72,50,58,40] },
  sw:  { name:'성왕',   ch:'성', fac:'bae', cls:'cav', st:[78,70,72,60,20], kind:'guard' },
  gch: { name:'근초고왕', ch:'초', fac:'bae', cls:'cav', sp:'cg', st:[92,80,85,70,90], kind:'cmd' },
  gg:  { name:'근구수', ch:'구', fac:'bae', cls:'cav', st:[82,84,70,78,75] },
  sg:  { name:'사기',   ch:'기', fac:'bae', cls:'sag', st:[55,60,80,75,50] },
  mgh: { name:'막고해', ch:'해', fac:'bae', cls:'sag', st:[60,50,88,50,50] },
  ggw: { name:'고국원왕', ch:'원', fac:'gog', cls:'cav', st:[75,72,60,60,25] },
  ejm: { name:'을지문덕', ch:'을', fac:'gog', cls:'cav', sp:'gn', st:[95,70,95,75,85], kind:'scheme', sprite:'eulji' },
  asj: { name:'안시성주', ch:'성', fac:'gog', cls:'cav', sp:'gs', st:[95,82,88,76,85], kind:'wall', sprite:'asj' },
  gys: { name:'고연수', ch:'연', fac:'gog', cls:'cav', sp:'km', st:[60,62,45,55,30], kind:'grit' },
  ghj: { name:'고혜진', ch:'혜', fac:'gog', cls:'cav', sp:'km', st:[62,58,50,50,30], kind:'guard' },
  nk:  { name:'연남건', ch:'건', fac:'gog', cls:'inf', sp:'mj', st:[76,76,62,60,20], kind:'last' },
  ns:  { name:'연남산', ch:'산', fac:'gog', cls:'inf', st:[60,50,60,50,35] },
  ssn: { name:'신성',   ch:'신', fac:'gog', cls:'sag', sp:'sr', st:[40,30,55,50,40], kind:'virtue' },
  ujm: { name:'우중문', ch:'중', fac:'sui', cls:'cav', sp:'cg', st:[78,70,75,60,30], kind:'valor' },
  ums: { name:'우문술', ch:'술', fac:'sui', cls:'cav', sp:'dj', st:[70,68,62,50,35], kind:'cmd' },
  tt:  { name:'당 태종', ch:'종', fac:'tang', cls:'cav', sp:'tc', st:[92,82,88,70,70], kind:'cmd' },
  jsm: { name:'장손무기', ch:'손', fac:'tang', cls:'sag', sp:'ms', st:[70,40,86,50,65], kind:'scheme' },
  ljs: { name:'이세적', ch:'적', fac:'tang', cls:'cav', sp:'dj', st:[90,78,88,65,80], kind:'cmd' },
  lig: { name:'유인궤', ch:'궤', fac:'tang', cls:'sag', st:[88,60,90,60,75], kind:'guard' },
  sis: { name:'손인사', ch:'사', fac:'tang', cls:'nav', st:[80,74,70,66,70] },
  lwn: { name:'유인원', ch:'원', fac:'tang', cls:'nav', st:[72,60,72,55,60] },
  sir: { name:'설인귀', ch:'귀', fac:'tang', cls:'cav', sp:'bk', st:[86,95,60,80,50], kind:'valor' },
  by:  { name:'부여풍', ch:'풍', fac:'bur', cls:'inf', st:[60,55,45,55,20] },
  jss: { name:'지수신', ch:'신', fac:'bur', cls:'arc', st:[74,72,60,60,50] },
  abe: { name:'아베노히라부', ch:'아', fac:'wa', cls:'nav', st:[70,68,50,60,35] },
  ech: { name:'에치노타쿠쓰', ch:'에', fac:'wa', cls:'nav', st:[64,70,40,60,25] },
  // ---- 고구려 건국기 (동명성왕 편) ----
  jm:  { name:'동명성왕', ch:'동', fac:'gog', cls:'cav', sp:'gs', st:[88,90,78,86,90], kind:'cmd', sprite:'jm' },
  oi:  { name:'오이',   ch:'오', fac:'gog', cls:'inf', sp:'mj', st:[74,78,48,60,50], kind:'grit' },
  mr:  { name:'마리',   ch:'마', fac:'gog', cls:'inf', sp:'mj', st:[70,76,45,58,45], kind:'ambush' },
  hb:  { name:'협보',   ch:'협', fac:'gog', cls:'sag', sp:'cm', st:[60,45,76,50,45], kind:'scheme' },
  sso: { name:'소서노', ch:'소', fac:'gog', cls:'sag', sp:'cm', st:[66,40,82,60,70], sprite:'sso', kind:'virtue' },
  bbn: { name:'부분노', ch:'분', fac:'gog', cls:'cav', sp:'pg', st:[66,82,60,78,55], sprite:'bbn', kind:'ambush' },
  bwy: { name:'부위염', ch:'위', fac:'gog', cls:'inf', sp:'mj', st:[70,74,50,60,50], kind:'guard' },
  syg: { name:'송양',   ch:'양', fac:'bir', cls:'arc', sp:'my', st:[82,70,55,58,40], sprite:'syg' },
  mjk: { name:'말갈 추장', ch:'추', fac:'mal', cls:'inf', sp:'mj', st:[90,90,35,55,35], sprite:'mjk' },
  hij: { name:'행인국왕', ch:'행', fac:'hae', cls:'inf', st:[80,68,45,50,35] },
  bok: { name:'북옥저 족장', ch:'옥', fac:'buk', cls:'inf', sp:'mj', st:[88,74,40,55,35] },
  // ---- 광개토태왕 편 ----
  gwt: { name:'광개토태왕', ch:'담', fac:'gog', cls:'cav', sp:'ht', st:[96,94,84,82,92], kind:'cmd', sprite:'gwt' },
  mdr: { name:'모두루', ch:'모', fac:'gog', cls:'inf', sp:'mj', st:[78,80,55,60,50], kind:'guard' },
  gmu: { name:'고무(가상)', ch:'무', fac:'gog', cls:'cav', sp:'pg', st:[70,84,48,82,55], kind:'valor' },
  asn: { name:'아신왕', ch:'신', fac:'bae', cls:'arc', sp:'my', st:[72,70,58,58,25] },
  gms: { name:'관미성 수장(가상)', ch:'관', fac:'bae', cls:'inf', sp:'sj', st:[86,72,52,50,35], kind:'wall' },
  pjk: { name:'패려 족장(가상)', ch:'패', fac:'pae', cls:'cav', sp:'pg', st:[86,86,40,72,35] },
  wjg: { name:'왜 장군(가상)', ch:'왜', fac:'wa', cls:'inf', st:[84,80,45,55,35] },
  nmw: { name:'내물 마립간', ch:'물', fac:'sil', cls:'inf', st:[66,60,62,70,68], kind:'guard' },
  myh: { name:'모용희', ch:'희', fac:'hy', cls:'cav', sp:'dg', st:[80,82,38,66,25], kind:'valor' },
  myg: { name:'모용귀', ch:'귀', fac:'hy', cls:'cav', sp:'dg', st:[84,80,60,72,35], kind:'valor' },
  dbw: { name:'동부여왕(가상)', ch:'부', fac:'dbu', cls:'inf', st:[86,76,55,50,35] },
  // ---- 연개소문·안시성주 편 ----
  ykm: { name:'연개소문', ch:'개', fac:'gog', cls:'cav', sp:'dm', st:[94,88,86,76,88], kind:'valor' },
  yry: { name:'영류왕', ch:'류', fac:'yr', cls:'inf', st:[55,45,60,50,40] },
  dhs: { name:'당항성 수장(가상)', ch:'당', fac:'sil', cls:'inf', sp:'sj', st:[84,74,55,52,40], kind:'wall' },
  sjb: { name:'소정방', ch:'정', fac:'tang', cls:'cav', sp:'pg', st:[88,84,82,72,60], kind:'ambush' },
  bht: { name:'방효태', ch:'효', fac:'tang', cls:'inf', sp:'mj', st:[78,76,62,55,45], kind:'grit' }
};
const PORT_IDS = Object.keys(H);

let _n = 0;
const QLV = { n: 10, e: 18, w: 6 };
const tr = (team, fac, cls, x, y, q = 'n', o = {}) =>
  ({ id: 't' + (++_n), name: (o.nm || FAC[fac] + ' ' + (cls === 'sag' ? '군사' : CN[cls])), fac, team, cls, st: Q[q][cls], x, y, lv0: QLV[q], ...o });
const hr = (team, id, x, y, o = {}) => ({ id, ...H[id], team, x, y, lv0: 20, ...o });
const P = (...a) => tr('p', ...a);
const E = (...a) => tr('e', ...a);
// 궁기병: 기병 기준(이동·상성·지형), 사거리 2칸의 말 탄 궁수
const AE = (fac, x, y, q = 'n', o = {}) => tr('e', fac, 'cav', x, y, q, { sp: 'ac', nm: FAC[fac] + ' 궁기병', ...o });
const AP = (fac, x, y, q = 'n', o = {}) => tr('p', fac, 'cav', x, y, q, { sp: 'ac', nm: FAC[fac] + ' 궁기병', ...o });
const HOLD = (aggro = 0, until = 99) => ({ hold: true, holdUntil: until, aggro });
const RES = (at, wave, msg) => ({ res: true, at, wave, msg });

const BATTLES = {};

/* ---------- 고구려 1: 살수대첩 (612) ---------- */
BATTLES.gog_salsu = {
  join: ['ejm'], lvRange: [26, 32],
  theme: 'summer', id: 'gog_salsu', nation: 'gog', title: '살수대첩', year: '612년', side: { p: '고구려', e: '수' },
  map: [
    "V.F....F..R.",
    ".F......M...",
    "....F.......",
    "..........F.",
    ".F..........",
    "............",
    "WWwWWWWWwWWW",
    "WWwWWWWWwWWW",
    "WWwWWWWWwWWW",
    "..F.....F...",
    "..F..F.F....",
    "......V....."
  ],
  mode: 'rout', limit: 9, maxEscape: 5, exitY: 11,
  goalWin: '수군을 거의 모두 쓰러뜨리기 (남쪽 끝으로 달아나는 수군이 5부대 이하일 때). 두 곳의 여울을 막고, 남쪽 기슭 숲의 복병을 쓰자',
  goalLose: '수군 6부대가 남쪽 끝으로 달아나거나, 을지문덕이 쓰러지거나, 9턴이 지나면 패배',
  units: [
    hr('p','ejm',5,1,{ leader:true }),
    P('gog','cav',3,2), P('gog','cav',8,2), P('gog','cav',6,2), P('gog','inf',4,2), P('gog','inf',7,1), P('gog','inf',2,1),
    P('gog','arc',9,1), P('gog','arc',5,2), P('gog','sag',6,1),
    // 살수 남쪽 기슭 숲에 숨은 고구려 복병 (강을 반쯤 건넌 수군의 앞길을 끊는다)
    P('gog','cav',2,10,'e',{ amb:true }), P('gog','inf',5,10,'n',{ amb:true }), P('gog','arc',8,9,'n',{ amb:true }), P('gog','cav',7,10,'n',{ amb:true }),
    hr('e','ujm',6,4,{ leader:true, flee:true }), hr('e','ums',5,4,{ flee:true }),
    E('sui','inf',4,3,'w',{ flee:true }), E('sui','inf',7,3,'w',{ flee:true }), E('sui','inf',3,4,'w',{ flee:true }), E('sui','inf',8,4,'w',{ flee:true }),
    E('sui','arc',5,3,'w',{ flee:true }), E('sui','arc',6,3,'w',{ flee:true }), E('sui','arc',2,5,'w',{ flee:true }), E('sui','arc',9,5,'w',{ flee:true }),
    E('sui','cav',4,5,'w',{ flee:true }), E('sui','cav',7,5,'w',{ flee:true })
  ]
};

/* ---------- 고구려 2: 안시성 (645) ---------- */
BATTLES.gog_ansi = {
  theme: 'summer', id: 'gog_ansi', nation: 'gog', title: '안시성 전투', year: '645년', side: { p: '고구려', e: '당' }, lvRange: [34, 40],
  map: [
    "..F....F....",
    "............",
    ".F..........",
    "....MM....F.",
    "....M.......",
    "..XXXGGXXX..",
    "..XKKKKKKX..",
    "..X......X..",
    "..X..C...X..",
    "..XV....VX..",
    "..XXXXXXXX..",
    "............"
  ],
  mode: 'survive', maxTurn: 12,
  goalWin: '12턴 동안 안시성을 지켜내기. 성채·마을에서는 병력과 기력이 회복되고, 성 밖 숲의 복병이 토산 공사대를 칠 수 있다',
  goalLose: '안시성주가 쓰러지거나, 고구려군이 전멸하면 패배',
  units: [
    hr('p','asj',6,8,{ leader:true }),
    P('gog','arc',3,6), P('gog','arc',4,6), P('gog','arc',7,6), P('gog','arc',8,6),
    P('gog','inf',5,6,'e'), hr('p','gys',5,7), hr('p','ghj',6,7), P('gog','inf',4,7), P('gog','inf',7,7),
    P('gog','cav',5,9), P('gog','cav',7,9), P('gog','sag',5,8),
    // 성 밖 숲에 숨은 고구려 유격대
    P('gog','cav',10,3,'e',{ amb:true }), P('gog','arc',1,2,'n',{ amb:true }),
    hr('e','tt',5,1,{ ...HOLD(0, 1) }), hr('e','jsm',6,0),
    E('tang','inf',3,2), E('tang','inf',7,2), E('tang','inf',8,2), E('tang','inf',4,2),
    E('tang','arc',5,2), E('tang','arc',6,2), E('tang','arc',9,3),
    E('tang','inf',3,1,'n',{ ...RES(3, 2, '당군의 두 번째 부대가 성벽 앞에 도착했다!') }), E('tang','inf',8,1,'n',RES(3,2)), E('tang','cav',6,1,'n',RES(3,2)),
    E('tang','inf',2,2,'n',RES(5,3,'당군이 토산을 쌓으며 새 부대를 보냈다!')), E('tang','inf',9,2,'n',RES(5,3)), E('tang','arc',4,3,'n',RES(5,3)), E('tang','arc',5,3,'n',RES(5,3)),
    E('tang','inf',3,0,'e',RES(7,4,'당 태종의 정예가 총공격에 나섰다!')), E('tang','inf',8,0,'e',RES(7,4)), E('tang','inf',9,1,'e',RES(7,4)), E('tang','arc',4,1,'n',RES(7,4)),
    E('tang','cav',5,0,'e',RES(9,5,'당군의 마지막 총공세다!')), E('tang','cav',7,0,'e',RES(9,5)), E('tang','inf',2,1,'n',RES(9,5)), E('tang','inf',9,0,'n',RES(9,5))
  ]
};

/* ---------- 고구려 3: 평양성 (668) ---------- */
BATTLES.gog_pyeongyang = {
  theme: 'autumn', id: 'gog_pyeongyang', nation: 'gog', title: '평양성 전투', year: '668년', side: { p: '고구려', e: '당·신라' }, lvRange: [38, 44],
  map: [
    "............",
    ".F.......F..",
    "............",
    "..XXXGGXXX..",
    "..XKKKKKKX..",
    "..X......X..",
    "..X..MM..X..",
    "..XV....VX..",
    "..XXXXXXXX..",
    "............",
    ".F........F.",
    "............"
  ],
  mode: 'survive', maxTurn: 12,
  events: [{ turn: 8, tiles: [[5, 8, 'G']], msg: '승려 신성이 남쪽 성문을 열어 버렸다! 남문이 뚫렸다.' }],
  goalWin: '12턴 동안 평양성을 지켜내기',
  goalLose: '연남건이 쓰러지거나, 고구려군이 전멸하면 패배',
  units: [
    hr('p','nk',6,6,{ leader:true }), hr('p','ns',5,5), hr('p','ssn',6,7),
    // 성 밖 숲의 고구려 유격대
    P('gog','cav',1,1,'e',{ amb:true }), P('gog','arc',10,10,'n',{ amb:true }),
    P('gog','inf',3,5), P('gog','inf',8,5), P('gog','inf',5,4,'e'),
    P('gog','arc',3,4), P('gog','arc',4,4), P('gog','arc',7,4), P('gog','arc',8,4),
    P('gog','cav',4,6), P('gog','cav',7,6),
    hr('e','ljs',5,1,{ leader:false }),
    E('tang','inf',3,1), E('tang','inf',4,2), E('tang','inf',7,2), E('tang','inf',8,1),
    E('tang','arc',5,0), E('tang','arc',6,2), E('tang','arc',9,2), E('tang','sag',6,0),
    E('tang','inf',3,0,'n',RES(3,2,'당군의 증원이 북쪽에 도착했다!')), E('tang','inf',8,0,'n',RES(3,2)), E('tang','arc',5,1,'n',RES(3,2)),
    hr('e','kim',9,9,RES(4,3,'김인문이 이끄는 신라군이 남쪽에 나타났다!')), E('sil','inf',7,10,'n',RES(4,3)), E('sil','inf',4,10,'n',RES(4,3)), E('sil','arc',6,10,'n',RES(4,3)), E('sil','cav',5,9,'n',RES(4,3)),
    E('tang','inf',2,0,'e',RES(6,4,'당군의 정예가 성문 앞에 몰려왔다!')), E('tang','inf',9,0,'e',RES(6,4)), E('tang','cav',6,1,'n',RES(6,4))
  ]
};

/* ---------- 백제 1: 평양성 (371) ---------- */
BATTLES.bae_pyeongyang = {
  join: ['gch'],
  theme: 'autumn', id: 'bae_pyeongyang', nation: 'bae', title: '평양성 전투', year: '371년', side: { p: '백제', e: '고구려' },
  map: [
    "..XXXXXXXX..",
    "..XKKKKKKX..",
    "..X...C..X..",
    "..XXXGGXXX..",
    "............",
    ".F....M..F..",
    "............",
    "WWwWWWWwWWwW",
    "WWwWWWWwWWwW",
    "......R.....",
    "..F.....F.V.",
    "............"
  ],
  mode: 'leader', limit: 14,
  goalWin: '고구려의 고국원왕을 쓰러뜨리기',
  goalLose: '근초고왕이 쓰러지거나, 백제군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    P('bae','inf',1,5,'e',{ amb:true }), P('bae','arc',9,5,'n',{ amb:true }),
    hr('p','gch',6,10,{ leader:true }), hr('p','gg',4,10), hr('p','sg',5,11), hr('p','mgh',7,11),
    P('bae','inf',3,10), P('bae','inf',5,9), P('bae','inf',8,10),
    P('bae','arc',4,11), P('bae','arc',8,11), P('bae','arc',6,11),
    P('bae','cav',2,10), P('bae','cav',9,10),
    hr('e','ggw',6,2,{ leader:true, ...HOLD(4) }),
    E('gog','inf',4,2,'n',HOLD(4)), E('gog','inf',5,2,'n',HOLD(4)), E('gog','inf',7,2,'n',HOLD(4)), E('gog','inf',8,2,'n',HOLD(4)),
    E('gog','arc',3,1,'n',HOLD(4)), E('gog','arc',5,1,'n',HOLD(4)), E('gog','arc',7,1,'n',HOLD(4)), E('gog','arc',8,1,'n',HOLD(4)),
    E('gog','cav',4,5,'n',HOLD(5)), E('gog','cav',8,5,'n',HOLD(5)), E('gog','inf',5,4,'n',HOLD(5)), E('gog','inf',6,4,'n',HOLD(5)), E('gog','inf',3,4,'e',HOLD(5)), E('gog','inf',9,4,'e',HOLD(5))
  ]
};

/* ---------- 황산벌: 지형 공통 ---------- */
const HWS_MAP = [
  "F.M..MM..M.F",
  ".FM..MM..MF.",
  "..R..FC..R..",
  "D...D...D..D",
  "............",
  "WWwWWwWWWwWW",
  "...F...F....",
  ".F....D.....",
  "............",
  "..F.....F...",
  ".V........V.",
  "............"
];
const HWS_BAE = (team, hold) => [
  hr(team,'gb',6,1,{ leader:true, ...(hold ? HOLD(0,5) : {}) }),
  hr(team,'cs',2,1,hold ? HOLD(0,5) : {}), hr(team,'sy',9,1,hold ? HOLD(0,5) : {}),
  ...[['inf',5,2],['inf',6,2],['inf',9,2],['arc',5,1],['arc',2,0],['inf',3,1],['arc',10,2],...(hold ? [['inf',4,2],['arc',8,1]] : [])].map(([c, x, y]) => tr(team,'bae',c,x,y,'e',{ name:'결사대 ' + CN[c], ...(hold ? HOLD(0,5) : {}) })),
  // 강가 숲에 숨긴 결사대 복병
  tr(team,'bae','inf',3,6,'e',{ name:'결사대 매복', amb:true }), tr(team,'bae','arc',7,6,'e',{ name:'결사대 매복', amb:true })
];

/* ---------- 백제 2: 황산벌 (660, 백제판) ---------- */
BATTLES.bae_hws = {
  theme: 'summer', id: 'bae_hws', nation: 'bae', title: '황산벌 전투', year: '660년', side: { p: '백제', e: '신라' },
  map: HWS_MAP, mode: 'waves', maxTurn: 12, goalWaves: 4,
  goalWin: '신라군의 4차 공세를 막아내거나 12턴 버티기',
  goalLose: '계백이 쓰러지거나, 백제군이 전멸하면 패배',
  units: [
    ...HWS_BAE('p', false),
    hr('e','pi',9,10,RES(1,1,'신라군의 1차 공세가 몰려온다!')), E('sil','inf',8,10,'n',RES(1,1)), E('sil','inf',3,10,'n',RES(1,1)), E('sil','inf',5,10,'n',RES(1,1)), E('sil','arc',7,11,'n',RES(1,1)),
    hr('e','hs',2,10,RES(3,2,'신라군의 2차 공세가 몰려온다!')), E('sil','inf',4,10,'n',RES(3,2)), E('sil','inf',6,10,'n',RES(3,2)), E('sil','arc',4,11,'n',RES(3,2)),
    hr('e','bg',6,10,RES(5,3,'신라군의 3차 공세가 몰려온다! 화랑 반굴이 앞장선다.')), E('sil','cav',5,10,'n',RES(5,3)), E('sil','inf',4,10,'n',RES(5,3)),
    hr('e','gc',6,11,RES(7,4,'신라군의 4차 공세가 몰려온다! 화랑 관창이 앞장선다.')), E('sil','cav',5,11,'n',RES(7,4)), E('sil','inf',4,10,'n',RES(7,4)), E('sil','arc',7,11,'n',RES(7,4)),
    hr('e','ys',5,11,{ leader:true, ...RES(9,5,'김유신이 직접 군을 이끌고 나타났다!') }), E('sil','inf',6,10,'n',RES(9,5)), E('sil','inf',4,10,'n',RES(9,5))
  ]
};

/* ---------- 백제 3: 백강 (663) ---------- */
const SEA = [
  "..FwBBBBBBBB",
  "..DwBBBBwBBB",
  "V..wBBBBBBBB",
  "..FwBBBBBBBB",
  "...wBBwBBBBB",
  ".CDwBBBBBBBB",
  "...wBBBBBBwB",
  "..FwBBBBBBBB",
  "...wBBBBBBBB",
  "V..wBBwBBBBB",
  "...wBBBBBBBB",
  "..FwBBBBBBBB"
];
BATTLES.bae_baekgang = {
  theme: 'summer', id: 'bae_baekgang', nation: 'bae', title: '백강 전투', year: '663년', side: { p: '백제 부흥군·왜', e: '당' },
  map: SEA, mode: 'leader', limit: 10,
  goalWin: '당의 수군 지휘관 유인궤를 쓰러뜨리기',
  goalLose: '부여풍이 쓰러지거나, 부흥군·왜군이 전멸하거나, 10턴이 지나면 패배',
  units: [
    hr('p','by',2,5,{ leader:true }), hr('p','abe',5,3), hr('p','ech',5,8), hr('p','jss',1,4),
    P('wa','nav',5,1), P('wa','nav',5,5), P('wa','nav',5,10), P('wa','nav',4,3), P('bur','nav',3,8),
    P('bur','inf',1,3), P('bur','inf',1,8), P('bur','arc',2,4), P('bur','arc',2,7,'n',{ amb:true }),
    hr('e','lig',10,5,{ leader:true, ...HOLD(4, 4) }), hr('e','sis',9,5,HOLD(4, 4)), hr('e','lwn',10,9,HOLD(4, 4)),
    E('tang','nav',9,2,'e',HOLD(4,4)), E('tang','nav',9,4,'e',HOLD(4,4)), E('tang','nav',9,6,'e',HOLD(4,4)), E('tang','nav',9,8,'e',HOLD(4,4)), E('tang','nav',10,3,'e',HOLD(4,4)), E('tang','nav',10,7,'e',HOLD(4,4)), E('tang','nav',8,3,'e',HOLD(4,4)), E('tang','nav',8,7,'e',HOLD(4,4)), E('tang','nav',10,11,'e',HOLD(4,4)),
    E('tang','arc',10,1,'n',HOLD(4,4)), E('tang','arc',10,10,'n',HOLD(4,4))
  ]
};

/* ---------- 신라 1: 관산성 (554) ---------- */
BATTLES.sil_gwansan = {
  join: ['kmr'],
  theme: 'summer', id: 'sil_gwansan', nation: 'sil', title: '관산성 전투', year: '554년', side: { p: '신라', e: '백제' },
  map: [
    "MMMF....FMMM",
    "MF...C....FM",
    "M..V.......M",
    "MMXXKGGKXXMM",
    "F..........F",
    "..F......R..",
    ".V........F.",
    "...F...F....",
    "MMMM..MMMMMM",
    "F..........F",
    "..F......F..",
    "............"
  ],
  mode: 'leader', limit: 12,
  goalWin: '구천 길로 오는 백제의 성왕을 쓰러뜨리기',
  goalLose: '김무력이 쓰러지거나, 신라군이 전멸하거나, 성왕이 태자의 진영(요새)에 닿거나, 12턴이 지나면 패배',
  units: [
    // 1단계: 산성 방어 (우덕·탐지가 관산성 문을 지킨다)
    hr('p','wd',5,3), P('sil','inf',6,3), hr('p','tj',7,3), P('sil','arc',4,3), P('sil','inf',5,2), P('sil','inf',6,2), P('sil','cav',8,1),
    // 2단계: 신주 군주 김무력의 구원군 (4턴)
    hr('p','kmr',9,1,{ leader:true, ...RES(4, 0, '신주 군주 김무력이 구원군을 이끌고 성의 뒤편에 도착했다!') }), P('sil','inf',9,2,'n',RES(4,0)), P('sil','inf',8,2,'n',RES(4,0)), P('sil','cav',9,0,'n',RES(4,0)),
    // 3단계: 삼년산군의 복병 (5턴, 구천 길목의 산등성이와 숲에 숨는다)
    hr('p','dodo',3,8,{ amb:true, ...RES(5, 0, '삼년산군의 고간 도도가 구천 길목의 산등성이에 매복했다!') }), P('sil','inf',6,8,'n',{ amb:true, ...RES(5,0) }), P('sil','arc',7,7,'n',{ amb:true, ...RES(5,0) }), P('sil','cav',2,7,'n',{ amb:true, ...RES(5,0) }),
    // 백제·가야·왜 연합군 (태자 여창이 지휘하는 본대)
    E('bae','inf',3,5), E('bae','inf',4,5,'e'), E('bae','inf',8,5), E('wa','inf',9,5,'e'),
    E('bae','arc',4,6), E('bae','arc',6,6), E('wa','arc',8,6),
    E('bae','cav',2,6),
    // 성왕의 소수 호위 (6턴, 남서쪽에서 들어와 요새의 태자 진영으로 향한다)
    hr('e','sw',1,10,{ leader:true, dest:{x:9,y:5}, destLose:true, ...RES(6, 0, '백제 성왕이 호위 50여 기만 거느리고 구천 길로 들어섰다!') }),
    E('bae','cav',0,10,'n',{ dest:{x:9,y:5}, ...RES(6,0) }), E('bae','cav',1,11,'n',{ dest:{x:9,y:5}, ...RES(6,0) }),
    E('bae','inf',0,11,'n',{ dest:{x:9,y:5}, ...RES(6,0) }), E('bae','inf',2,11,'n',{ dest:{x:9,y:5}, ...RES(6,0) })
  ]
};

/* ---------- 신라 2: 황산벌 (660, 신라판) ---------- */
BATTLES.sil_hws = {
  id: 'sil_hws', nation: 'sil', title: '황산벌 전투', year: '660년', side: { p: '신라', e: '백제' },
  map: HWS_MAP, mode: 'leader',
  goalWin: '백제의 계백을 쓰러뜨리기',
  goalLose: '김유신이 쓰러지거나, 신라군이 전멸하면 패배',
  units: [
    hr('p','ys',5,10,{ leader:true }), hr('p','hs',2,10), hr('p','pi',9,10), hr('p','bg',4,9), hr('p','gc',7,9),
    P('sil','inf',3,10), P('sil','inf',8,10), P('sil','arc',4,11), P('sil','arc',7,11), P('sil','sag',5,11),
    ...HWS_BAE('e', true)
  ]
};

/* ---------- 신라 3: 기벌포 (676) ---------- */
const GIBOL = [
  "..BBBBBBBBBB",
  ".DBBBBBwBBBB",
  "FDBBBBBBBBBB",
  "..BBwBBBBBBB",
  ".DBBBBBBBBwB",
  ".DBBBBBBBBBB",
  "..BBBwBBBBBB",
  "FDBBBBBBBBBB",
  ".DBBBBBBwBBB",
  "..BBBBBBBBBB",
  ".DBBBBBBBBBB",
  "..BBBBBBBBBB"
];
BATTLES.sil_gibolpo = {
  theme: 'autumn', id: 'sil_gibolpo', nation: 'sil', title: '기벌포 전투', year: '676년', side: { p: '신라', e: '당' },
  map: GIBOL, mode: 'leader', limit: 12,
  goalWin: '당의 수군 총사령 설인귀를 쓰러뜨리기',
  goalLose: '시득이 쓰러지거나, 신라군이 전멸하거나, 12턴이 지나면 패배',
  units: [
    hr('p','sd',2,5,{ leader:true }), P('sil','nav',3,3,'e'), P('sil','nav',4,5,'e'), P('sil','nav',3,7), P('sil','nav',3,9), P('sil','nav',2,3), P('sil','nav',2,8),
    P('sil','arc',0,2,'n',{ amb:true }), P('sil','arc',0,7,'n',{ amb:true }), P('sil','inf',1,5), P('sil','inf',0,6),
    hr('e','sir',10,6,{ leader:true }), E('tang','nav',9,2), E('tang','nav',9,4,'e'), E('tang','nav',9,8), E('tang','nav',10,3), E('tang','nav',10,9),
    E('tang','arc',10,5), E('tang','arc',10,7),
    E('tang','nav',11,4,'n',RES(5,1,'당의 증원 함대가 동쪽에서 나타났다!')), E('tang','nav',11,8,'n',RES(5,1))
  ]
};


/* ---------- 맵 확대: 12×12 원형 지도에 가장자리 지형을 덧붙여 키운다 ----------
   pl·pr: 각 줄의 왼쪽·오른쪽에 붙일 글자(같은 길이), top·bottom: 위·아래에 붙일 줄.
   부대·목적지·지형 변경 좌표는 자동으로 밀리고, add에 적은 부대는 확대된 좌표 기준이다. */
function grow(id, o) {
  const b = BATTLES[id], dx = o.pl[0].length, dy = o.top ? 1 : 0;
  b.map = [...(o.top ? [o.top] : []), ...b.map.map((r, i) => o.pl[i] + r + o.pr[i]), ...(o.bottom ? [o.bottom] : [])];
  for (const u of b.units) { u.x += dx; u.y += dy; if (u.dest) u.dest = { x: u.dest.x + dx, y: u.dest.y + dy }; }
  if (b.events) for (const ev of b.events) if (ev.tiles) ev.tiles = ev.tiles.map(([x, y, c]) => [x + dx, y + dy, c]);
  if (b.exitY !== undefined) b.exitY += dy;
  Object.assign(b, o.set || {});
  b.units.push(...(o.add || []));
}

/* 1차 샘플: 전투 규모에 맞춰 맵을 키우고 시간대(time: day / night)를 정한다 */
grow('sil_gwansan', {
  top: 'MMMMFF....FFMMMM', bottom: '..F.F......F.F..',
  pl: ['MM','MM','MF','MM','FF','..','F.','..','MM','FF','.F','..'],
  pr: ['MM','MM','FM','MM','FF','..','.F','..','MM','FF','F.','..'],
  set: { time: 'night', limit: 14, goalLose: '김무력이 쓰러지거나, 신라군이 전멸하거나, 성왕이 태자의 진영(요새)에 닿거나, 14턴이 지나면 패배' },
  add: [P('sil','inf',12,3,'n',RES(4,0)), P('sil','cav',3,3)]
});
grow('gog_salsu', {
  top: 'F.....F......F.F', bottom: '..F..F......F...',
  pl: ['..','F.','..','..','..','..','WW','WW','WW','..','F.','..'],
  pr: ['.F','..','F.','..','.F','..','WW','WW','WW','..','.F','..'],
  set: { time: 'day', maxEscape: 6, limit: 10,
    goalWin: '수군을 거의 모두 쓰러뜨리기 (남쪽 끝으로 달아나는 수군이 6부대 이하일 때). 두 곳의 여울을 막고, 남쪽 기슭 숲의 복병을 쓰자',
    goalLose: '수군 7부대가 남쪽 끝으로 달아나거나, 을지문덕이 쓰러지거나, 10턴이 지나면 패배' },
  add: [P('gog','cav',2,3), P('gog','cav',13,3), P('gog','inf',13,11,'n',{ amb:true }),
        E('sui','inf',3,5,'w',{ flee:true }), E('sui','inf',12,5,'w',{ flee:true }), E('sui','arc',2,6,'w',{ flee:true }), E('sui','arc',13,6,'w',{ flee:true })]
});
grow('gog_ansi', {
  top: 'F..F.....F....F.', bottom: '..F....F.....F..',
  pl: ['F.','..','.F','..','M.','..','..','..','..','..','..','..'],
  pr: ['..','F.','..','.F','.M','..','..','..','..','..','..','..'],
  set: { time: 'day' },
  add: [E('tang','inf',2,3), E('tang','inf',13,3)]
});


/* =====================  고구려 건국기: 동명성왕 편 (기원전 37~28)  ===================== */
const JM_FRONT = (x0 = 0) => [
  hr('p','jm',6,8,{ leader:true }), hr('p','oi',4,8), hr('p','mr',8,8), hr('p','sso',5,9), hr('p','hb',7,9),
  P('gog','inf',3,8), P('gog','inf',5,8), P('gog','inf',7,8), P('gog','inf',9,8),
  P('gog','arc',3,9), P('gog','arc',6,9), P('gog','arc',9,9), P('gog','cav',2,8), P('gog','cav',10,8)
];

/* ---------- 동명성왕 1: 말갈 격퇴 ---------- */
BATTLES.jm_malgal = {
  paint: true, id: 'jm_malgal', nation: 'gog', title: '말갈 격퇴', year: '기원전 37년', side: { p: '고구려', e: '말갈' }, time: 'day', lvRange: [1, 6],
  map: [
    "MM..F.....MM",
    "M..F...F..FM",
    "...........F",
    ".F....V.....",
    "....F.......",
    "..........F.",
    ".F....F.....",
    "............",
    "..F......F..",
    "............"
  ],
  mode: 'leader', limit: 10,
  goalWin: '말갈 추장을 쓰러뜨리기. 숲에 숨은 복병으로 적 기병의 옆구리를 치자',
  goalLose: '동명성왕이 쓰러지거나, 고구려군이 전멸하거나, 10턴이 지나면 패배',
  units: [
    ...JM_FRONT(),
    P('gog','cav',10,5,'n',{ amb:true }), P('gog','inf',1,6,'n',{ amb:true }),
    hr('e','mjk',6,0,{ leader:true, ...HOLD(5) }),
    E('mal','cav',4,2,'n',HOLD(7)), E('mal','cav',8,2,'n',HOLD(7)), AE('mal',3,3,'e',HOLD(7)), AE('mal',9,3,'e',HOLD(7)),
    E('mal','inf',5,2,'n',HOLD(4)), E('mal','inf',7,2,'n',HOLD(4)), E('mal','inf',6,3,'n',HOLD(4)),
    E('mal','arc',5,1,'n',HOLD(4)), E('mal','arc',7,1,'n',HOLD(4)), E('mal','arc',2,2,'n',HOLD(4)),
    E('mal','cav',2,0,'n',RES(4,2,'말갈의 두 번째 기병대가 북쪽 산길로 내려왔다!')), E('mal','cav',9,0,'n',RES(4,2)), E('mal','inf',6,0,'n',RES(4,2))
  ]
};

/* ---------- 동명성왕 2: 비류국 병합 ---------- */
BATTLES.jm_biryu = {
  id: 'jm_biryu', nation: 'gog', title: '비류국 병합', year: '기원전 36년', side: { p: '고구려', e: '비류국' }, time: 'day', lvRange: [2, 8],
  map: [
    "..F..MM..F..",
    ".....R......",
    ".V.......V..",
    "............",
    "WWwWWWWwWWWW",
    "WWwWWWWwWWWW",
    "............",
    ".F.......F..",
    "............",
    "..F......F.."
  ],
  mode: 'leader', limit: 14,
  goalWin: '비류국왕 송양을 쓰러뜨리기. 비류수의 여울은 두 곳뿐이다. 건너는 적을 여울에서 막자',
  goalLose: '동명성왕이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...JM_FRONT().map(u => ({ ...u, y: u.y })),
    P('gog','cav',9,7,'n',{ amb:true }), P('gog','arc',1,7,'n',{ amb:true }),
    hr('e','syg',5,1,{ leader:true, ...HOLD(3, 3) }),
    E('bir','inf',4,2,'n',HOLD(4,3)), E('bir','inf',6,2,'n',HOLD(4,3)), E('bir','inf',7,3,'e',HOLD(4,3)), E('bir','inf',3,3,'n',HOLD(4,3)),
    E('bir','arc',5,2,'e',HOLD(4,3)), E('bir','arc',4,1,'n',HOLD(4,3)), E('bir','arc',6,1,'n',HOLD(4,3)), E('bir','arc',2,2,'n',HOLD(4,3)),
    E('bir','cav',2,3,'n',HOLD(5,3)), E('bir','cav',8,3,'n',HOLD(5,3)),
    E('bir','inf',5,3,'n',RES(5,2,'비류국의 구원병이 성에서 쏟아져 나왔다!')), E('bir','arc',7,2,'n',RES(5,2))
  ]
};

/* ---------- 동명성왕 3: 행인국 정벌 (오이·부분노) ---------- */
BATTLES.jm_haeng = {
  paint: true, id: 'jm_haeng', nation: 'gog', title: '행인국 정벌', year: '기원전 32년', side: { p: '고구려', e: '행인국' }, time: 'day', lvRange: [3, 9],
  map: [
    "MMMM.MM.MMMM",
    "MM.F.MM.F.MM",
    "M..F....F..M",
    ".F...MM...F.",
    "..F.M..M.F..",
    "............",
    ".F....F..F..",
    "............",
    "..F.....F...",
    "............"
  ],
  mode: 'leader', limit: 12,
  goalWin: '산속 성채의 행인국왕을 쓰러뜨리기. 산길 숲에는 적의 복병이 숨어 있다',
  goalLose: '동명성왕이 쓰러지거나, 고구려군이 전멸하거나, 12턴이 지나면 패배',
  units: [
    hr('p','jm',5,7,{ leader:true }), hr('p','oi',6,8), hr('p','bbn',5,9), hr('p','mr',7,9),
    P('gog','inf',4,8), P('gog','inf',5,8), P('gog','inf',7,8), P('gog','inf',8,8,'e'),
    P('gog','arc',4,9), P('gog','arc',8,9), P('gog','arc',6,9), P('gog','cav',3,9), P('gog','cav',9,9), P('gog','sag',6,7),
    hr('e','hij',5,1,{ leader:true, ...HOLD(2) }),
    E('hae','inf',4,2,'n',HOLD(3)), E('hae','inf',7,2,'n',HOLD(3)), E('hae','inf',3,3,'n',HOLD(3)), E('hae','inf',9,3,'n',HOLD(3)),
    E('hae','arc',5,2,'n',HOLD(3)), E('hae','arc',6,1,'n',HOLD(3)), E('hae','arc',2,2,'n',HOLD(3)), E('hae','arc',8,1,'n',HOLD(3)),
    E('hae','inf',6,4,'e',HOLD(3)), E('hae','inf',4,4,'e',HOLD(3)), E('hae','inf',8,4,'e',HOLD(3)),
    E('hae','inf',2,4,'n',{ amb:true }), E('hae','arc',9,4,'n',{ amb:true }), E('hae','inf',6,6,'n',{ amb:true })
  ]
};

/* ---------- 동명성왕 4: 북옥저 정벌 (부위염) ---------- */
BATTLES.jm_okjeo = {
  id: 'jm_okjeo', nation: 'gog', title: '북옥저 정벌', year: '기원전 28년', side: { p: '고구려', e: '북옥저' }, time: 'day', lvRange: [4, 10],
  join: ['jm'],
  map: [
    "MM..F....BBB",
    "M..F.....BBB",
    "...V...R..BB",
    ".F.......BBB",
    "....F......B",
    "..........BB",
    ".F....F....B",
    "..........BB",
    "..F...V...BB",
    "............"
  ],
  mode: 'leader', limit: 12,
  goalWin: '북옥저 족장을 쓰러뜨리기. 동쪽은 바다라 적은 마을과 요새에서 병력을 회복한다',
  goalLose: '부위염이 쓰러지거나, 고구려군이 전멸하거나, 12턴이 지나면 패배',
  units: [
    hr('p','bwy',3,8,{ leader:true }), hr('p','jm',4,9), hr('p','oi',2,9), hr('p','bbn',5,8), hr('p','sso',3,9),
    P('gog','inf',2,8), P('gog','inf',4,8), P('gog','inf',5,9,'e'), P('gog','arc',1,9), P('gog','arc',6,9), P('gog','arc',6,8), P('gog','cav',7,8), P('gog','cav',1,8),
    hr('e','bok',7,2,{ leader:true, ...HOLD(2) }),
    E('buk','inf',6,2,'n',HOLD(3)), E('buk','inf',8,3,'n',HOLD(3)), E('buk','inf',5,3,'n',HOLD(3)), E('buk','inf',7,3,'e',HOLD(3)),
    E('buk','inf',6,4,'e',HOLD(3)), E('buk','inf',4,4,'e',HOLD(3)), E('buk','arc',5,4,'n',HOLD(3)),
    E('buk','arc',6,3,'n',HOLD(3)), E('buk','arc',8,2,'n',HOLD(3)), E('buk','arc',4,2,'n',HOLD(3)), E('buk','cav',3,3,'n',HOLD(4)), E('buk','cav',7,4,'n',HOLD(4)),
    E('buk','inf',9,5,'n',RES(5,2,'북옥저의 해안 부락에서 지원병이 몰려왔다!')), E('buk','arc',8,5,'n',RES(5,2)), E('buk','inf',9,6,'n',RES(5,2))
  ]
};


/* =====================  고구려 전성기: 광개토태왕 편 (392~410)  ===================== */
const GW = (dx = 0, yb = 10) => [
  hr('p','gwt',8+dx,yb,{ leader:true }), hr('p','mdr',6+dx,yb), hr('p','gmu',10+dx,yb),
  P('gog','inf',4+dx,yb,'e'), P('gog','inf',12+dx,yb,'e'), P('gog','inf',7+dx,yb+1,'e'),
  P('gog','arc',3+dx,yb+1,'n'), P('gog','arc',5+dx,yb+1,'e'), P('gog','arc',9+dx,yb+1,'e'), P('gog','arc',11+dx,yb+1,'n'),
  P('gog','cav',2+dx,yb+1,'e'), P('gog','cav',13+dx,yb+1,'e')
];

/* ---------- 광개토태왕 1: 관미성 공략 (392) ---------- */
BATTLES.gwt_gwanmi = {
  theme: 'autumn', paint: true, id: 'gwt_gwanmi', nation: 'gog', title: '관미성 공략', year: '392년', side: { p: '고구려', e: '백제' }, time: 'day', lvRange: [8, 14],
  map: [
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBBBXXXXXXBBBBB",
    "BBBBBXKKKKXBBBBB",
    "MM...XC..VX...MM",
    "M...FX....X....M",
    "....FXXGGXX..F..",
    "..F..F........F.",
    "................",
    ".V....F...F.....",
    "..F...........F.",
    "................"
  ],
  mode: 'leader', limit: 16,
  goalWin: '관미성의 수장을 쓰러뜨리기. 사방이 바다와 절벽인 성이라 성문 쪽으로만 길이 있다. 성루의 궁병을 먼저 흔들자',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 16턴이 지나면 패배',
  units: [
    ...GW(),
    hr('e','gms',8,4,{ leader:true, ...HOLD(2) }),
    E('bae','arc',6,3,'e',HOLD(0)), E('bae','arc',7,3,'e',HOLD(0)), E('bae','arc',8,3,'n',HOLD(0)), E('bae','arc',9,3,'e',HOLD(0)),
    E('bae','inf',6,5,'n',HOLD(2)), E('bae','inf',7,5,'e',HOLD(2)), E('bae','inf',8,5,'e',HOLD(2)), E('bae','inf',9,5,'n',HOLD(2)),
    E('bae','inf',7,6,'e',HOLD(3)), E('bae','inf',8,6,'e',HOLD(3)),
    E('bae','arc',4,5,'n',HOLD(4)), E('bae','arc',12,6,'n',HOLD(4)), E('bae','inf',3,6,'n',HOLD(4)),
    E('bae','cav',13,5,'n',RES(6,2,'백제의 구원군이 동쪽 해안길로 달려왔다!')), E('bae','cav',14,5,'n',RES(6,2)), E('bae','inf',13,6,'e',RES(6,2))
  ]
};

/* ---------- 광개토태왕 2: 패려 정벌, 염수 (395) ---------- */
BATTLES.gwt_paeryeo = {
  id: 'gwt_paeryeo', nation: 'gog', title: '패려 정벌 (염수)', year: '395년', side: { p: '고구려', e: '패려' }, time: 'day', lvRange: [10, 16],
  map: [
    "D..F..........F.",
    "...D....F.D.D...",
    "....WWWW........",
    "..F.WWWW...F...D",
    "....WwwW........",
    "D.......F.......",
    "......F......F..",
    ".D..............",
    "..F.......F.....",
    "................",
    ".F...D......F...",
    "................"
  ],
  mode: 'leader', limit: 14,
  goalWin: '패려 족장을 쓰러뜨리기. 초원의 기병이 일제히 달려드니 소금호수(염수)를 끼고 대열을 지키자',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...GW(),
    hr('e','pjk',8,1,{ leader:true, ...HOLD(4) }),
    E('pae','cav',2,1,'n',HOLD(9)), E('pae','cav',5,1,'e',HOLD(9)), E('pae','cav',10,1,'e',HOLD(9)), E('pae','cav',13,1,'n',HOLD(9)),
    AE('pae',4,5,'n',HOLD(9)), AE('pae',11,5,'e',HOLD(9)), AE('pae',13,4,'n',HOLD(9)),
    E('pae','inf',6,1,'n',HOLD(5)), E('pae','inf',9,0,'n',HOLD(5)), E('pae','inf',12,0,'n',HOLD(5)),
    E('pae','arc',7,5,'n',HOLD(5)), E('pae','arc',9,2,'n',HOLD(5)), E('pae','arc',3,4,'n',HOLD(5)), E('pae','arc',12,3,'n',HOLD(5)),
    E('pae','cav',1,0,'n',RES(5,2,'패려의 다른 부락에서 기병이 합류했다!')), E('pae','cav',14,0,'n',RES(5,2)), E('pae','inf',8,0,'n',RES(5,2))
  ]
};

/* ---------- 광개토태왕 3: 아리수 도하와 백제 정벌 (396) ---------- */
BATTLES.gwt_arisu = {
  id: 'gwt_arisu', nation: 'gog', title: '아리수 도하', year: '396년', side: { p: '고구려', e: '백제' }, time: 'day', lvRange: [12, 18],
  map: [
    "M..F....R....F.M",
    "M.....V.....V...",
    "...F.....M....F.",
    "................",
    "WWWwwWWWWWWwwWWW",
    "WWWwwWWWWWWwwWWW",
    "WWWwwWWWWWWwwWWW",
    "................",
    ".F....F.....F...",
    "........F.......",
    "..F.........F...",
    "................"
  ],
  mode: 'leader', limit: 18,
  goalWin: '북쪽 위례성의 아신왕을 쓰러뜨리기. 아리수의 여울은 두 곳뿐이다. 건너는 동안 강 북쪽의 활이 쏟아진다',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 18턴이 지나면 패배',
  units: [
    ...GW(),
    hr('e','asn',8,0,{ leader:true, ...HOLD(3) }),
    E('bae','arc',3,3,'e',HOLD(0)), E('bae','arc',10,3,'e',HOLD(0)),
    E('bae','inf',5,3,'n',HOLD(0)), E('bae','inf',9,3,'e',HOLD(0)), E('bae','inf',12,3,'n',HOLD(0)),
    E('bae','inf',7,1,'e',HOLD(3)), E('bae','inf',9,1,'e',HOLD(3)), E('bae','cav',6,2,'n',HOLD(5)), E('bae','cav',12,2,'n',HOLD(5)),
    E('bae','arc',4,3,'n',HOLD(0)), E('bae','arc',11,3,'n',HOLD(0)),
    E('bae','cav',5,0,'e',RES(6,2,'백제의 정예 기병이 위례성에서 나왔다!')), E('bae','cav',11,0,'e',RES(6,2))
  ]
};

/* ---------- 광개토태왕 4: 신라 구원, 종발성 (400) ---------- */
BATTLES.gwt_jongbal = {
  id: 'gwt_jongbal', nation: 'gog', title: '신라 구원 (종발성)', year: '400년', side: { p: '고구려·신라', e: '왜' }, time: 'day', lvRange: [14, 20],
  map: [
    "MM...F......F.MM",
    "M...XXXXXXXX...M",
    "....XKKKKKKX....",
    "..F.XV....CX..F.",
    "....XXXXGGXX....",
    "..F.............",
    "......F....F....",
    "..............F.",
    "...F............",
    ".V.....F..V.....",
    "......F.........",
    "................"
  ],
  mode: 'leader', limit: 14,
  goalWin: '임나가라 종발성의 왜 장군을 쓰러뜨리기. 신라의 구원군과 함께 성문을 열고 성을 되찾자',
  goalLose: '광개토태왕이 쓰러지거나, 고구려·신라군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...GW(),
    hr('p','nmw',2,9), P('sil','inf',1,10,'n'), P('sil','inf',3,10,'n'), P('sil','arc',2,10,'n'), P('sil','arc',3,9,'n'),
    hr('e','wjg',8,3,{ leader:true, ...HOLD(2) }),
    E('wa','arc',5,2,'e',HOLD(0)), E('wa','arc',7,2,'n',HOLD(0)), E('wa','arc',9,2,'e',HOLD(0)), E('wa','arc',10,2,'n',HOLD(0)),
    E('wa','inf',6,3,'e',HOLD(2)), E('wa','inf',7,3,'n',HOLD(2)), E('wa','inf',9,3,'e',HOLD(2)), E('wa','inf',10,3,'n',HOLD(2)),
    E('wa','inf',8,4,'e',HOLD(3)), E('wa','inf',9,4,'e',HOLD(3)),
    E('wa','inf',5,5,'n',HOLD(4)), E('wa','inf',12,5,'n',HOLD(4)), E('wa','arc',6,6,'n',HOLD(4)), E('wa','arc',11,6,'n',HOLD(4)),
    E('wa','inf',13,6,'n',RES(5,2,'왜군의 후속 부대가 성 동쪽으로 합류했다!')), E('wa','arc',14,6,'n',RES(5,2)), E('wa','inf',14,5,'e',RES(5,2))
  ]
};

/* ---------- 광개토태왕 5: 후연 숙군성 (402) ---------- */
BATTLES.gwt_sukgun = {
  id: 'gwt_sukgun', nation: 'gog', title: '후연 숙군성', year: '402년', side: { p: '고구려', e: '후연' }, time: 'day', lvRange: [16, 22],
  map: [
    "MM..F......F..MM",
    "M..F..........FM",
    "....XXXXXXXX....",
    "....XKKKKKKX....",
    "..F.XC....VX.F..",
    "....XXXGGXXX....",
    "..........F.....",
    "WWWwwWWWWWWwwWWW",
    "WWWwwWWWWWWwwWWW",
    "......F....F....",
    "..F...........F.",
    "................"
  ],
  mode: 'leader', limit: 18,
  goalWin: '숙군성의 후연 평주자사 모용귀를 쓰러뜨리기. 강 건너 성 밖에는 선비 기병이 포진해 있다',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 18턴이 지나면 패배',
  units: [
    ...GW(),
    hr('e','myg',8,4,{ leader:true, ...HOLD(2) }),
    E('hy','arc',5,3,'e',HOLD(0)), E('hy','arc',7,3,'n',HOLD(0)), E('hy','arc',8,3,'e',HOLD(0)), E('hy','arc',10,3,'n',HOLD(0)),
    E('hy','inf',6,4,'e',HOLD(2)), E('hy','inf',9,4,'e',HOLD(2)), E('hy','inf',7,5,'n',HOLD(3)), E('hy','inf',8,5,'n',HOLD(3)),
    AE('hy',5,6,'n',HOLD(8)), AE('hy',9,6,'e',HOLD(8)), E('hy','cav',12,6,'n',HOLD(8)),
    E('hy','arc',4,6,'n',HOLD(5)), E('hy','arc',11,6,'n',HOLD(5)),
    E('hy','cav',2,1,'e',RES(6,2,'후연의 선비 기병이 북쪽에서 지원을 왔다!')), E('hy','cav',13,1,'e',RES(6,2))
  ]
};

/* ---------- 광개토태왕 6: 대방계, 왜군 격퇴 (404) ---------- */
BATTLES.gwt_daebang = {
  id: 'gwt_daebang', nation: 'gog', title: '대방계 왜군 격퇴', year: '404년', side: { p: '고구려', e: '왜·백제' }, time: 'day', lvRange: [18, 24],
  map: [
    "..F.........BBBB",
    "M...F......BBBBB",
    "....F.....BBBBBB",
    ".F.......BBBBBBB",
    "........BBBBBBBB",
    "....F...BBBBBBBB",
    ".......BBBBBBBBB",
    "..F.....BBBBBBBB",
    "......F.....BBBB",
    ".V..........BBBB",
    "..F.........BBBB",
    "............BBBB"
  ],
  mode: 'leader', limit: 14,
  goalWin: '상륙한 왜 장군을 쓰러뜨리기. 바다에는 왜의 배가 떠 있어 해안의 아군을 노린다',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...GW(-2),
    hr('e','wjg',4,2,{ leader:true, ...HOLD(3) }),
    E('wa','nav',10,2,'e',HOLD(0)), E('wa','nav',10,4,'n',HOLD(0)), E('wa','nav',9,6,'e',HOLD(0)), E('wa','nav',12,8,'n',HOLD(0)),
    E('wa','inf',5,3,'e',HOLD(3)), E('wa','inf',6,3,'n',HOLD(3)), E('wa','inf',5,5,'e',HOLD(3)), E('wa','inf',7,5,'n',HOLD(3)), E('wa','inf',4,4,'n',HOLD(3)),
    E('wa','arc',7,4,'e',HOLD(3)), E('wa','arc',6,5,'n',HOLD(3)), 
    E('bae','inf',2,6,'n',HOLD(5)), E('bae','cav',2,4,'n',HOLD(6)),
    E('wa','nav',11,3,'e',RES(5,2,'왜의 후속 배가 해안에 닿았다!')), E('wa','inf',8,3,'n',RES(5,2)), E('wa','inf',7,3,'n',RES(5,2))
  ]
};

/* ---------- 광개토태왕 7: 후연 요동성 공방 (405) ---------- */
BATTLES.gwt_yodong = {
  id: 'gwt_yodong', nation: 'gog', title: '후연 요동성 공방', year: '405년', side: { p: '고구려', e: '후연' }, time: 'day', lvRange: [19, 25],
  map: [
    "MM..F........F.M",
    "M....F.......F..",
    "..XXXXXXXXXXXX..",
    "..XKRR....RRKX..",
    "..XR........RX..",
    "..XC....V...CX..",
    "..XR........RX..",
    "..XXXXXGGXXXXX..",
    "......F....F....",
    "................",
    "WWWwwWWWWWWwwWWW",
    "WWWwwWWWWWWwwWWW",
    "..F...........F.",
    "......F....F...."
  ],
  mode: 'leader', limit: 14,
  goalWin: '요동성을 지키며 후연의 왕 모용희를 쓰러뜨리기. 성벽과 성문을 방패로 삼고 기병이 달려들면 활로 꺾자',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    hr('p','gwt',7,5,{ leader:true }), hr('p','mdr',5,5), hr('p','gmu',10,5),
    P('gog','inf',4,6,'e'), P('gog','inf',11,6,'e'), P('gog','inf',8,6,'e'),
    P('gog','arc',3,3,'n'), P('gog','arc',12,3,'n'), P('gog','arc',4,3,'e'), P('gog','arc',11,3,'e'),
    P('gog','cav',6,6,'e'), P('gog','cav',9,6,'e'),
    hr('e','myh',8,12,{ leader:true, ...HOLD(0,4) }), hr('e','myg',10,12,HOLD(0,4)),
    E('hy','inf',5,9,'n',HOLD(0)), E('hy','inf',7,9,'e',HOLD(0)), E('hy','inf',9,9,'e',HOLD(0)), E('hy','inf',11,9,'n',HOLD(0)),
    E('hy','arc',4,8,'n',HOLD(0)), E('hy','arc',6,8,'e',HOLD(0)), E('hy','arc',9,8,'e',HOLD(0)), E('hy','arc',11,8,'n',HOLD(0)),
    E('hy','cav',3,12,'e',HOLD(7)), E('hy','cav',12,12,'e',HOLD(7)), E('hy','cav',5,13,'n',HOLD(7)), E('hy','cav',11,13,'n',HOLD(7)),
    AE('hy',7,12,'e',HOLD(7)), AE('hy',9,13,'e',HOLD(7)),
    E('hy','cav',2,13,'e',RES(5,2,'후연의 후속 기병이 강 건너편에 모습을 드러냈다!')), E('hy','cav',14,13,'e',RES(5,2)), E('hy','inf',8,13,'n',RES(5,2)), E('hy','arc',6,13,'n',RES(5,2))
  ]
};

/* ---------- 광개토태왕 7: 동부여 정벌 (410) ---------- */
BATTLES.gwt_dongbuyeo = {
  id: 'gwt_dongbuyeo', nation: 'gog', title: '동부여 정벌', year: '410년', side: { p: '고구려', e: '동부여' }, time: 'day', lvRange: [20, 26],
  join: ['gwt'],
  map: [
    "MMM..MM....MM..M",
    "MR...F....F...RM",
    "M...XXXXXXXX...M",
    "....XKKKKKKX....",
    "..F.XC....VX.F..",
    "....XXXGGXXX....",
    ".F........F.....",
    "......MM........",
    "..F.....F.....F.",
    ".V.....V.......V",
    "................",
    "................"
  ],
  mode: 'leader', limit: 16,
  goalWin: '동부여왕을 쓰러뜨리기. 성 양쪽의 요새에도 병력이 있다. 요새는 병력을 회복시키니 먼저 정리하자',
  goalLose: '광개토태왕이 쓰러지거나, 고구려군이 전멸하거나, 16턴이 지나면 패배',
  units: [
    ...GW(),
    hr('e','dbw',7,4,{ leader:true, ...HOLD(2) }),
    E('dbu','arc',7,3,'n',HOLD(0)), E('dbu','arc',8,3,'e',HOLD(0)),
    E('dbu','inf',6,4,'e',HOLD(2)), E('dbu','inf',8,4,'e',HOLD(2)), E('dbu','inf',9,4,'n',HOLD(2)), E('dbu','inf',7,5,'e',HOLD(3)), E('dbu','inf',8,5,'e',HOLD(3)),
    E('dbu','inf',1,1,'e',HOLD(4)), E('dbu','inf',14,1,'e',HOLD(4)),
    E('dbu','cav',3,6,'n',HOLD(7)), E('dbu','cav',12,6,'n',HOLD(7)), E('dbu','inf',5,6,'n',HOLD(5)), E('dbu','inf',11,6,'n',HOLD(5)),
    E('dbu','cav',2,0,'e',RES(6,2,'동부여의 구원병이 북쪽 산길에서 내려왔다!')), E('dbu','cav',13,0,'e',RES(6,2)), E('dbu','inf',8,2,'n',RES(6,2)), E('dbu','arc',7,2,'n',RES(6,2))
  ]
};

/* =====================  고구려 중기: 을지문덕 편 (612)  ===================== */
BATTLES.ejm_yodong = {
  theme: 'summer', id: 'ejm_yodong', nation: 'gog', title: '요동성 방어', year: '612년', side: { p: '고구려', e: '수' }, time: 'day', lvRange: [22, 28],
  map: [
    "..F......F......",
    "................",
    "..F.........F...",
    "......MM........",
    "................",
    "....XXXGGXXX....",
    "....XKKKKKKX....",
    "....X..C...X....",
    "....XV....VX....",
    "....XXXXXXXX....",
    "................",
    "................"
  ],
  mode: 'survive', maxTurn: 11,
  goalWin: '11턴 동안 요동성을 지켜내기. 성채·마을에서는 병력이 회복되고, 성 밖 숲의 유격대가 공성 부대를 칠 수 있다',
  goalLose: '을지문덕이 쓰러지거나, 고구려군이 전멸하면 패배',
  units: [
    hr('p','ejm',8,8,{ leader:true }),
    P('gog','arc',5,6), P('gog','arc',6,6), P('gog','arc',9,6), P('gog','arc',10,6),
    P('gog','inf',7,6,'e'), P('gog','inf',8,6), P('gog','inf',6,7), P('gog','inf',9,7),
    P('gog','cav',7,8), P('gog','cav',9,8), P('gog','sag',8,7),
    P('gog','cav',12,3,'e',{ amb:true }), P('gog','arc',2,2,'n',{ amb:true }),
    hr('e','ums',7,1,{ ...HOLD(0, 1) }), hr('e','ujm',8,0),
    E('sui','inf',5,2), E('sui','inf',9,2), E('sui','inf',10,2), E('sui','inf',6,2),
    E('sui','arc',7,2), E('sui','arc',8,2), E('sui','arc',11,3),
    E('sui','inf',5,1,'n',RES(3,2,'수의 두 번째 부대가 성벽 앞에 도착했다!')), E('sui','inf',10,1,'n',RES(3,2)), E('sui','cav',8,1,'n',RES(3,2)),
    E('sui','inf',4,2,'n',RES(5,3,'수 양제가 공성 부대를 더 보냈다!')), E('sui','inf',11,2,'n',RES(5,3)), E('sui','arc',6,3,'n',RES(5,3)), E('sui','arc',7,3,'n',RES(5,3)),
    E('sui','inf',5,0,'e',RES(7,4,'수군이 성벽 밑으로 몰려든다! 총공세다!')), E('sui','inf',10,0,'e',RES(7,4)), E('sui','inf',11,1,'e',RES(7,4)), E('sui','arc',6,1,'n',RES(7,4)),
    E('sui','cav',7,0,'e',RES(9,5,'수군의 마지막 돌격이다!')), E('sui','cav',9,0,'e',RES(9,5)), E('sui','inf',4,1,'n',RES(9,5)), E('sui','inf',11,0,'n',RES(9,5))
  ]
};

BATTLES.ejm_yuin = {
  theme: 'summer', id: 'ejm_yuin', nation: 'gog', title: '유인과 후퇴', year: '612년', side: { p: '고구려', e: '수' }, time: 'day', lvRange: [24, 30],
  map: [
    "F....M......F...",
    "..F.......F.....",
    "................",
    ".....F....M.....",
    "................",
    "WwwWWWWWWwwWWWWW",
    "WwwWWWWWWwwWWWWW",
    "................",
    "..F.......F.....",
    "....V......V....",
    "................",
    "F.......F......."
  ],
  mode: 'leader', limit: 12,
  goalWin: '수군 선봉장 우문술을 쓰러뜨리기. 일곱 번 지는 척하며 끌어들인 수군이 강을 건너오니, 여울에서 적의 대열이 길게 늘어질 때를 노리자',
  goalLose: '을지문덕이 쓰러지거나, 고구려군이 전멸하거나, 12턴이 지나면 패배',
  units: [
    hr('p','ejm',8,9,{ leader:true }),
    P('gog','inf',5,8,'e'), P('gog','inf',7,8), P('gog','inf',9,8), P('gog','inf',12,8),
    P('gog','arc',4,9), P('gog','arc',6,9), P('gog','arc',9,9), P('gog','arc',11,9),
    P('gog','cav',3,8), P('gog','cav',13,8), P('gog','cav',8,8), P('gog','sag',8,10),
    P('gog','cav',2,8,'e',{ amb:true }), P('gog','arc',10,8,'n',{ amb:true }),
    hr('e','ums',8,2,{ leader:true, ...HOLD(4) }),
    E('sui','inf',6,2,'n',HOLD(2)), E('sui','inf',7,3,'n',HOLD(2)), E('sui','inf',9,3,'n',HOLD(2)), E('sui','inf',10,2,'n',HOLD(2)), E('sui','inf',5,3,'n',HOLD(3)), E('sui','inf',11,3,'n',HOLD(3)),
    E('sui','arc',7,2,'n',HOLD(1)), E('sui','arc',9,2,'n',HOLD(1)), E('sui','arc',4,2,'n',HOLD(2)), E('sui','arc',12,2,'n',HOLD(2)),
    E('sui','cav',5,1,'n',HOLD(6)), E('sui','cav',11,1,'n',HOLD(6)), E('sui','cav',3,3,'n',HOLD(6)), E('sui','cav',13,3,'n',HOLD(6)),
    E('sui','cav',6,0,'n',RES(5,2,'수군의 후속 부대가 강 북쪽에 도착했다!')), E('sui','inf',9,0,'n',RES(5,2)), E('sui','inf',7,0,'n',RES(5,2)), E('sui','arc',10,1,'n',RES(5,2))
  ]
};

/* =====================  고구려 후기: 연개소문·안시성주 편 (642~662)  ===================== */
const YK = (yb = 9) => [
  hr('p','ykm',8,yb,{ leader:true }),
  P('gog','inf',4,yb,'e'), P('gog','inf',12,yb,'e'), P('gog','inf',7,yb+1,'e'),
  P('gog','arc',3,yb+1,'n'), P('gog','arc',5,yb+1,'e'), P('gog','arc',9,yb+1,'e'), P('gog','arc',11,yb+1,'n'),
  P('gog','cav',2,yb+1,'e'), P('gog','cav',13,yb+1,'e')
];

BATTLES.ykm_coup = {
  theme: 'autumn', id: 'ykm_coup', nation: 'gog', title: '연개소문의 정변', year: '642년', side: { p: '연개소문', e: '영류왕' }, time: 'night', lvRange: [28, 34],
  map: [
    "..F..........F..",
    "................",
    "...XXXXXGGXXXXX.",
    "...XKK......KKX.",
    "...X..........X.",
    "...X....C.V...X.",
    "...X..........X.",
    "...XXXXXGGXXXXX.",
    "................",
    "..F.........F...",
    "................",
    "................"
  ],
  mode: 'leader', limit: 12,
  goalWin: '영류왕을 쓰러뜨리기. 궁성 안의 군사와 성루의 궁수가 막아 선다. 밖의 근위병은 시간이 지나면 몰려오니 서두르자',
  goalLose: '연개소문이 쓰러지거나, 연개소문의 군사가 전멸하거나, 12턴이 지나면 패배',
  units: [
    hr('p','ykm',8,6,{ leader:true }),
    P('gog','inf',6,6,'e'), P('gog','inf',10,6,'e'), P('gog','inf',7,5,'e'), P('gog','inf',9,5,'e'),
    P('gog','arc',5,5,'n'), P('gog','arc',11,5,'n'), P('gog','arc',6,5,'n'), P('gog','arc',10,5,'n'),
    P('gog','cav',5,6,'e'), P('gog','cav',12,6,'e'),
    hr('e','yry',8,3,{ leader:true, ...HOLD(1) }),
    E('yr','inf',6,4,'n',HOLD(1)), E('yr','inf',7,4,'n',HOLD(1)), E('yr','inf',9,4,'n',HOLD(1)), E('yr','inf',10,4,'n',HOLD(1)), E('yr','inf',8,4,'n',HOLD(0)),
    E('yr','arc',4,3,'n',HOLD(0)), E('yr','arc',5,3,'n',HOLD(0)), E('yr','arc',12,3,'n',HOLD(0)), E('yr','arc',13,3,'n',HOLD(0)),
    E('yr','cav',11,4,'n',HOLD(4)),
    E('yr','inf',6,1,'n',RES(3,2,'궁성 밖의 근위병이 달려왔다!')), E('yr','inf',10,1,'n',RES(3,2)), E('yr','arc',8,1,'n',RES(3,2)),
    E('yr','cav',5,8,'n',RES(6,3,'도성 밖의 군사가 남문으로 밀려든다!')), E('yr','cav',11,8,'n',RES(6,3)), E('yr','inf',8,9,'n',RES(6,3)), E('yr','arc',7,9,'n',RES(6,3))
  ]
};

BATTLES.ykm_dangsung = {
  theme: 'autumn', id: 'ykm_dangsung', nation: 'gog', title: '당항성 공략', year: '643년', side: { p: '고구려', e: '신라' }, time: 'day', lvRange: [30, 36],
  map: [
    "MM..F.......F.MM",
    "M...............",
    "....XXXXXXXX....",
    "..F.XKKKKKKX.F..",
    "....XC....VX....",
    "....XXXGGXXX....",
    "................",
    "..F....MM....F..",
    "................",
    "....V.......V...",
    "................",
    "................"
  ],
  mode: 'leader', limit: 14,
  goalWin: '당항성 수장을 쓰러뜨리기. 당항성은 신라가 당으로 가는 길목이다. 성루의 궁수와 성채의 회복을 조심하고, 신라의 구원군이 오기 전에 끝내자',
  goalLose: '연개소문이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...YK(9),
    hr('e','dhs',5,4,{ leader:true, ...HOLD(2) }),
    E('sil','arc',5,3,'n',HOLD(0)), E('sil','arc',7,3,'n',HOLD(0)), E('sil','arc',8,3,'n',HOLD(0)), E('sil','arc',10,3,'n',HOLD(0)),
    E('sil','inf',6,4,'n',HOLD(2)), E('sil','inf',7,4,'n',HOLD(2)), E('sil','inf',8,4,'n',HOLD(2)), E('sil','inf',9,4,'n',HOLD(2)),
    E('sil','inf',7,5,'e',HOLD(0)), E('sil','inf',8,5,'e',HOLD(0)),
    E('sil','cav',3,6,'n',HOLD(6)), E('sil','cav',12,6,'n',HOLD(6)),
    E('sil','cav',2,0,'n',RES(7,2,'신라의 구원군이 북쪽 길로 달려왔다!')), E('sil','cav',13,0,'n',RES(7,2)), E('sil','inf',7,0,'n',RES(7,2)), E('sil','inf',9,0,'n',RES(7,2))
  ]
};

BATTLES.ykm_jupil = {
  theme: 'summer', id: 'ykm_jupil', nation: 'gog', title: '주필산 전투', year: '645년', side: { p: '고구려', e: '당' }, time: 'day', lvRange: [32, 38],
  map: [
    "MM...F......F.MM",
    "M..............M",
    "..F.....MM....F.",
    "................",
    "....F......F....",
    "......MMMM......",
    "......MMMM......",
    "................",
    "..F........F....",
    "...V........V...",
    "................",
    "................"
  ],
  mode: 'survive', maxTurn: 10,
  goalWin: '10턴 동안 주필산 언덕을 지키기. 산 위의 부대는 방어가 높고 궁수의 사거리가 닿는다. 숲의 유격대로 적의 옆구리를 치자',
  goalLose: '고연수가 쓰러지거나, 고구려군이 전멸하면 패배',
  units: [
    hr('p','gys',7,6,{ leader:true }), hr('p','ghj',8,6),
    P('gog','inf',6,6,'e'), P('gog','inf',9,6,'e'), P('gog','inf',5,7), P('gog','inf',10,7),
    P('gog','arc',6,5,'n'), P('gog','arc',7,5,'n'), P('gog','arc',8,5,'n'), P('gog','arc',9,5,'n'),
    P('gog','cav',4,7), P('gog','cav',11,7), P('gog','sag',7,7),
    P('gog','cav',11,8,'e',{ amb:true }), P('gog','arc',4,4,'n',{ amb:true }),
    hr('e','tt',8,1,{ ...HOLD(0, 1) }), hr('e','jsm',7,0),
    E('tang','inf',5,2), E('tang','inf',8,2), E('tang','inf',10,2), E('tang','inf',6,3),
    E('tang','arc',7,2), E('tang','arc',9,3), E('tang','arc',11,3),
    E('tang','inf',4,1,'n',RES(3,2,'당군의 두 번째 부대가 산 아래에 도착했다!')), E('tang','inf',11,1,'n',RES(3,2)), E('tang','cav',8,0,'n',RES(3,2)),
    E('tang','inf',3,2,'n',RES(5,3,'당 태종이 정예 기병을 몰아 왔다!')), E('tang','cav',12,2,'n',RES(5,3)), E('tang','arc',6,1,'n',RES(5,3)), E('tang','arc',9,1,'n',RES(5,3)),
    E('tang','inf',5,0,'e',RES(7,4,'당군의 총공세다! 언덕으로 몰려든다!')), E('tang','inf',10,0,'e',RES(7,4)), E('tang','cav',7,1,'e',RES(7,4)), E('tang','arc',12,1,'n',RES(7,4))
  ]
};

BATTLES.ykm_sasu = {
  theme: 'winter', id: 'ykm_sasu', nation: 'gog', title: '사수 대첩', year: '662년', side: { p: '고구려', e: '당' }, time: 'day', lvRange: [36, 42],
  join: ['ykm', 'asj'],
  map: [
    "M...F.......F..M",
    "................",
    "..F.....F.......",
    "................",
    "WwwWWWWWWWWwwWWW",
    "WwwWWWWWWWWwwWWW",
    "................",
    "....F......F....",
    "................",
    "...V........V...",
    "................",
    "................"
  ],
  mode: 'leader', limit: 14,
  goalWin: '당의 대장 소정방을 쓰러뜨리기. 당군은 사수를 건너오는 중이다. 여울에서 대열이 늘어졌을 때 허리를 끊자',
  goalLose: '연개소문이 쓰러지거나, 고구려군이 전멸하거나, 14턴이 지나면 패배',
  units: [
    ...YK(9),
    hr('p','asj',6,8),
    AP('gog',10,9,'n'), AP('gog',5,8,'n'),
    hr('e','sjb',8,1,{ leader:true, ...HOLD(4) }), hr('e','bht',6,2,{ ...HOLD(2) }),
    E('tang','inf',5,1,'n',HOLD(2)), E('tang','inf',7,2,'n',HOLD(2)), E('tang','inf',9,2,'n',HOLD(2)), E('tang','inf',10,1,'n',HOLD(2)), E('tang','inf',4,2,'n',HOLD(3)), E('tang','inf',11,2,'n',HOLD(3)),
    E('tang','arc',6,1,'n',HOLD(1)), E('tang','arc',8,2,'n',HOLD(1)), E('tang','arc',3,1,'n',HOLD(2)), E('tang','arc',12,1,'n',HOLD(2)),
    E('tang','cav',2,2,'n',HOLD(5)), E('tang','cav',13,2,'n',HOLD(5)), E('tang','cav',5,3,'n',HOLD(5)), E('tang','cav',11,3,'n',HOLD(5)),
    AE('tang',7,3,'n',HOLD(3)), AE('tang',9,3,'n',HOLD(3)),
    E('tang','cav',6,0,'n',RES(5,2,'당의 후속 부대가 강 북쪽에 도착했다!')), E('tang','inf',9,0,'n',RES(5,2)), E('tang','inf',7,0,'n',RES(5,2)), E('tang','arc',10,0,'n',RES(5,2))
  ]
};

grow('gog_pyeongyang', {
  pl: ['..','..','..','..','..','..','..','..','..','..','..','..'],
  pr: ['..','..','..','..','..','..','..','..','..','..','..','..'],
  set: { goalWin: '12턴 동안 평양성을 지켜내기. 8턴에 성안의 배신으로 남문이 열린다. 호국의 혼들과 함께 막아내면 시간선이 갈라진다',
         goalLose: '연남건이 쓰러지거나, 고구려군이 전멸하면 패배' },
  add: [E('tang','cav',2,2,'e',RES(8,5,'당군이 열린 남문으로 총공격을 시작했다!')), E('tang','cav',13,2,'e',RES(8,5)), E('tang','inf',3,0,'e',RES(8,5)), E('tang','arc',12,0,'e',RES(8,5)),
        E('sil','cav',9,11,'e',RES(8,5)), E('sil','inf',6,11,'e',RES(8,5))]
});

const NATIONS = [
  { id: 'gog', name: '고구려', color: '#3fae7a', battles: ['jm_malgal', 'jm_biryu', 'jm_haeng', 'jm_okjeo', 'gwt_gwanmi', 'gwt_paeryeo', 'gwt_arisu', 'gwt_jongbal', 'gwt_sukgun', 'gwt_daebang', 'gwt_yodong', 'gwt_dongbuyeo', 'ejm_yodong', 'ejm_yuin', 'gog_salsu', 'ykm_coup', 'ykm_dangsung', 'ykm_jupil', 'gog_ansi', 'ykm_sasu', 'gog_pyeongyang'] },
  { id: 'bae', name: '백제', color: '#d9503f', battles: ['bae_pyeongyang', 'bae_hws', 'bae_baekgang'] },
  { id: 'sil', name: '신라', color: '#4a82d4', battles: ['sil_gwansan', 'sil_hws', 'sil_gibolpo'] }
];
