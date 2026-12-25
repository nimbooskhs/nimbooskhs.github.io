/* =====================  천계편 「호국천정」 — 고구려 천계 장  ===================== */
const NB = (fac, x, y, q = 'n', o = {}) => tr('e', fac, 'arc', x, y, q, { sp: 'nb', nm: FAC[fac] + ' 노병', ...o });
const DS = (fac, x, y, q = 'n', o = {}) => tr('e', fac, 'sag', x, y, q, { sp: 'ds', nm: FAC[fac] + ' 도사', ...o });
const JJ = (fac, x, y, q = 'n', o = {}) => tr('e', fac, 'inf', x, y, q, { sp: 'jj', nm: FAC[fac] + ' 중장보병', ...o });
const CJ = (fac, x, y, q = 'n', o = {}) => tr('e', fac, 'cav', x, y, q, { sp: 'cj', nm: FAC[fac] + ' 전차병', ...o });
const KM = (x, y, q = 'e', o = {}) => tr('p', 'gog', 'cav', x, y, q, { sp: 'km', nm: '고구려 개마무사', ...o });

Object.assign(H, {
  ygw: { name:'수 양제(양광)', ch:'광', fac:'sui', cls:'cav', sp:'dj', st:[84,66,78,58,55], kind:'cmd' },
  hgh: { name:'한금호', ch:'호', fac:'sui', cls:'inf', sp:'mj', st:[82,88,58,60,55], kind:'valor' },
  hyp: { name:'하약필', ch:'필', fac:'sui', cls:'cav', sp:'cg', st:[80,72,82,66,60], kind:'scheme' },
  yso: { name:'양소', ch:'소', fac:'sui', cls:'cav', sp:'cj', st:[88,80,80,60,65], kind:'cmd' }
});
Object.assign(H, {
  zugd: { name:'울지경덕', ch:'덕', fac:'tang', cls:'inf', sp:'mj', st:[78,94,40,62,55], kind:'valor' },
  zjk:  { name:'진경', ch:'경', fac:'tang', cls:'cav', sp:'yj', st:[80,90,50,66,55], kind:'grit' }
});
PORT_IDS.push('ygw', 'hgh', 'hyp', 'yso', 'zugd', 'zjk');

// 장안성 지도: 수·당편에서 총대장만 바꿔 되풀이해 쓰는 전장
const MAP_CHANGAN = [
  "MM..FF......FF.M",
  "M.XXXXXXXXXXXX..",
  "..XKR..CC..RKX..",
  "..X.V......V.X..",
  "..X..........X..",
  "..XR........RX..",
  "..XXXXXGGXXXXX..",
  "F....F......F...",
  "..............F.",
  "M............M..",
  "MM....F..F....MM",
  "................",
  "..F..........F..",
  "................"
];

/* ---------- 천계 · 수 1: 건강성 함락 (589) ---------- */
BATTLES.gsk_sui1 = {
  id: 'gsk_sui1', nation: 'gsk', title: '건강성 함락', year: '589년', side: { p: '고구려 천계군', e: '수' }, time: 'day', lvRange: [42, 48],
  scale: 0.6, hard: 0.82,
  map: [
    "WWWWWWWWWWWWWWWW",
    "WWWWWwwWWwwWWWWW",
    "F..XXXXXXXXXX..F",
    "...XK.RCCR.KX...",
    "...X........X...",
    "...X.VV..VV.X...",
    "...XXXXGGXXXX...",
    "F......F......F.",
    "................",
    "..M..........M..",
    "M.....F..F....M.",
    "................",
    "..F..........F..",
    "................"
  ],
  mode: 'leader', limit: 16,
  goalWin: '성문 앞의 전차 진을 깨고 건강성에 들어가 수의 진왕 양광을 쓰러뜨리기. 전차는 숲과 산을 못 지나니 지형으로 옭아매자',
  goalLose: '주인공이 쓰러지거나, 고구려 천계군이 전멸하거나, 16턴이 지나면 패배',
  units: [
    P('gog','inf',5,11,'e'), P('gog','inf',8,11,'e'), P('gog','inf',11,11,'e'),
    P('gog','arc',4,12,'e'), P('gog','arc',7,12,'n'), P('gog','arc',9,12,'n'), P('gog','arc',12,12,'e'),
    P('gog','cav',6,12,'e'), P('gog','cav',10,12,'e'),
    KM(7,11), KM(9,11), AP('gog',3,11,'e'), AP('gog',13,11,'e'),
    hr('e','ygw',8,3,{ leader:true, ...HOLD(0,6) }),
    hr('e','hgh',6,5,HOLD(4)), hr('e','hyp',9,5,HOLD(4)), hr('e','yso',8,8,HOLD(0,3)),
    CJ('sui',4,8,'e',HOLD(0,3)), CJ('sui',6,8,'e',HOLD(0,3)), CJ('sui',10,8,'e',HOLD(0,3)), CJ('sui',12,8,'e',HOLD(0,3)),
    JJ('sui',6,4,'e',HOLD(4)), JJ('sui',9,4,'e',HOLD(4)), JJ('sui',7,5,'n',HOLD(4)), JJ('sui',10,5,'n',HOLD(4)),
    NB('sui',4,3,'e',HOLD(5)), NB('sui',11,3,'e',HOLD(5)), NB('sui',5,4,'n',HOLD(5)), NB('sui',10,4,'n',HOLD(5)),
    DS('sui',7,4,'n',HOLD(5)), DS('sui',8,4,'n',HOLD(5)),
    E('sui','inf',5,7,'n',HOLD(3)), E('sui','inf',11,7,'n',HOLD(3)), E('sui','arc',3,7,'n',HOLD(3)), E('sui','arc',13,7,'n',HOLD(3)),
    E('sui','inf',2,9,'e',RES(5,2,'장강 나루에 수의 후속 군대가 도착했다!')), E('sui','inf',13,9,'e',RES(5,2)), NB('sui',3,9,'e',RES(5,2)), NB('sui',12,9,'e',RES(5,2)), DS('sui',1,8,'e',RES(5,2))
  ]
};

/* ---------- 천계 · 수 2: 장안성 (수 양제) ---------- */
BATTLES.gsk_sui2 = {
  id: 'gsk_sui2', nation: 'gsk', title: '장안성 전투 · 당 태종', year: '당 정관 연간 (천계)', side: { p: '고구려 천계군', e: '당' }, time: 'day', lvRange: [40, 46],
  scale: 0.6, hard: 0.92,
  map: MAP_CHANGAN,
  mode: 'leader', limit: 18,
  goalWin: '당의 도읍 장안성의 성문을 뚫고 궁성 성채의 당 태종 이세민을 쓰러뜨리기. 성루의 쇠뇌는 이동한 턴에는 쏘지 못하니 가까이 붙어 치자',
  goalLose: '주인공이 쓰러지거나, 고구려 천계군이 전멸하거나, 18턴이 지나면 패배',
  units: [
    P('gog','inf',5,11,'e'), P('gog','inf',8,11,'e'), P('gog','inf',11,11,'e'), P('gog','inf',7,12,'n'),
    P('gog','arc',4,12,'e'), P('gog','arc',9,12,'e'), P('gog','arc',12,12,'e'), P('gog','arc',6,13,'n'),
    P('gog','cav',3,12,'e'), P('gog','cav',13,12,'e'),
    KM(7,11), KM(9,11), AP('gog',2,11,'e'), AP('gog',14,11,'e'),
    hr('e','tt',8,2,{ leader:true, ...HOLD(0,8) }),
    hr('e','ljs',6,4,HOLD(4)), hr('e','zugd',10,4,HOLD(4)), hr('e','jsm',4,5,HOLD(4)), hr('e','zjk',8,8,HOLD(0,3)),
    CJ('tang',5,8,'e',HOLD(0,3)), CJ('tang',11,8,'e',HOLD(0,3)), CJ('tang',3,9,'n',HOLD(0,4)),
    JJ('tang',4,2,'e',HOLD(5)), JJ('tang',11,2,'e',HOLD(5)), JJ('tang',5,4,'n',HOLD(4)), JJ('tang',9,5,'n',HOLD(4)), JJ('tang',7,5,'n',HOLD(4)),
    NB('tang',3,2,'e',HOLD(5)), NB('tang',12,2,'e',HOLD(5)), NB('tang',6,3,'e',HOLD(5)), NB('tang',9,3,'e',HOLD(5)), NB('tang',5,5,'n',HOLD(5)),
    DS('tang',7,3,'e',HOLD(5)), DS('tang',8,3,'e',HOLD(5)), DS('tang',10,5,'n',HOLD(5)),
    E('tang','inf',6,7,'n',HOLD(3)), E('tang','inf',9,7,'n',HOLD(3)), E('tang','arc',4,7,'n',HOLD(3)), E('tang','arc',12,7,'n',HOLD(3)),
    E('tang','cav',2,8,'n',HOLD(0,4)), E('tang','cav',13,8,'n',HOLD(0,4)),
    E('tang','inf',1,9,'e',RES(6,2,'낙양에서 올라온 당의 원군이 도착했다!')), E('tang','inf',14,9,'e',RES(6,2)), E('tang','cav',2,10,'e',RES(6,2)), E('tang','cav',13,10,'e',RES(6,2)), NB('tang',3,10,'e',RES(6,2)), DS('tang',12,10,'e',RES(6,2))
  ]
};

NATIONS.push({ id: 'gsk', name: '천계 (고구려편)', color: '#9b7be0', battles: ['gsk_sui2', 'gsk_sui1'] });
