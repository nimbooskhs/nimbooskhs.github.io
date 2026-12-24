/* =====================  천계(총집합): 왕검성 함락 (BC 108)  ===================== */
Object.assign(H, {
  rwj: { name:'유철(한 무제)', ch:'철', fac:'han', cls:'cav', sp:'dj', st:[98,84,88,78,85], kind:'sovereign' },
  ryb: { name:'양복', ch:'복', fac:'han', cls:'inf', sp:'mj', st:[78,84,60,58,50], kind:'grit' },
  rsc: { name:'순체', ch:'체', fac:'han', cls:'cav', sp:'cg', st:[80,86,62,62,50], kind:'guard' },
  rws: { name:'위산', ch:'산', fac:'han', cls:'sag', sp:'ms', st:[70,40,86,60,55], kind:'scheme' },
  rwg: { name:'우거', ch:'거', fac:'ws', cls:'arc', sp:'my', st:[80,76,66,70,55], kind:'wall' },
  rsg: { name:'성기', ch:'기', fac:'ws', cls:'inf', sp:'sj', st:[78,86,56,58,50], kind:'last' },
  rnr: { name:'노인', ch:'인', fac:'ws', cls:'inf', sp:'mj', st:[66,72,54,60,40], kind:'ambush' },
  rhe: { name:'한음', ch:'음', fac:'ws', cls:'sag', sp:'cm', st:[60,38,78,56,45], kind:'scheme' },
  rwk: { name:'왕겸', ch:'겸', fac:'ws', cls:'cav', sp:'pg', st:[68,78,50,72,45], kind:'valor' }
});
PORT_IDS.push('rwj','ryb','rsc','rws','rwg','rsg','rnr','rhe','rwk');

const TOT_CFG = [
 { id:'tot_wanggeom', title:'왕검성 함락 · 세 나라의 합심', year:'기원전 108년 (천계)', sideE:'한군·내분 세력', fac:'han', map:'city', leader:'rwj',
   heroes:[['rsc','front'],['ryb','front'],['rws','back']],
   mix:{ jj:3, jjo:2, inf:3, nb:4, cav:3, arc:3, ds:2 }, guard:8, limit:22,
   res:{ at:5, fac:'ws', mix:{ inf:2, cav:1 }, heroes:['rnr','rhe','rwk'], msg:'왕검성 안에서 내분이 일어났다! 노인, 한음, 왕겸이 한군에 붙었다!' },
   goalWin:'왕검성에서 한 무제 유철을 쓰러뜨리기. 성 안에서 내분 세력이 나타나니 책사 한음을 먼저 제압하고, 순체와 양복은 일기토로 상대하자', duels:['rsc','ryb'] }
];
TOT_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.75; c.lv = [97, 99]; c.hard = 1.7;
  const b = gskBattle(c);
  // 일반 병종은 소수만: 아군 일반 부대는 세 나라 혼성 6부대
  const gen = b.units.filter(u => u.team === 'p' && !H[u.id]);
  const keep = new Set([...gen.filter(u => u.cls === 'inf').slice(0, 2), ...gen.filter(u => u.cls === 'arc').slice(0, 2), ...gen.filter(u => u.sp === 'km').slice(0, 1), ...gen.filter(u => u.sp === 'ac').slice(0, 1)]);
  b.units = b.units.filter(u => u.team !== 'p' || H[u.id] || keep.has(u));
  const rot = ['sil', 'bae', 'gog'], nmOf = { inf: '보병', arc: '궁병', cav: '기병' };
  b.units.filter(u => u.team === 'p' && !H[u.id] && u.sp !== 'km').forEach((u, i) => {
    u.fac = rot[i % 3];
    u.name = FAC[u.fac] + ' ' + (u.sp === 'ac' ? '궁기병' : nmOf[u.cls] || '병사');
  });
  b.nation = 'sg'; b.side.p = '세 나라 천계군'; b.addCap = 14;
  b.goalLose = '주인공이 쓰러지거나, 세 나라 천계군이 전멸하거나, ' + c.limit + '턴이 지나면 패배';
  BATTLES[c.id] = b;
});
