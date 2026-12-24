/* =====================  천계(총집합) 이어서: 초한시대 (BC 206~202)  ===================== */
Object.assign(H, {
  vxy: { name:'항우', ch:'우', fac:'gx', cls:'cav', sp:'da', st:[100,100,64,80,62], kind:'valor' },
  vzm: { name:'종리매', ch:'매', fac:'gx', cls:'cav', sp:'cg', st:[82,88,60,70,58], kind:'guard' },
  vjp: { name:'계포', ch:'포', fac:'gx', cls:'inf', sp:'mj', st:[78,86,56,62,60], kind:'grit' },
  vlj: { name:'용저', ch:'저', fac:'gx', cls:'cav', sp:'pg', st:[80,90,50,74,50], kind:'valor' }
});
PORT_IDS.push('vxy','vzm','vjp','vlj');

const CH_CFG = [
 { id:'ch_haha', title:'해하 전투 · 사면초가', year:'기원전 202년 (천계)', sideE:'초군', fac:'gx', map:'field', leader:'vxy',
   heroes:[['vzm','front'],['vjp','front']],
   mix:{ jj:3, inf:4, cav:4, arc:3, nb:2, ds:1 }, guard:3, limit:20,
   res:{ at:5, fac:'gx', mix:{ inf:2, cav:2, arc:1 }, heroes:[], msg:'사방에서 초나라 노래가 울려 퍼지고, 항우의 마지막 정예가 몰려온다!' },
   goalWin:'해하에서 초의 패왕 항우를 쓰러뜨리기. 항우는 가장 강한 맹장이니 일기토로 상대하고, 종리매와 계포의 정면 대열을 먼저 흔들자', duels:['vzm','vjp'] },
 { id:'ch_pengseong', title:'팽성 전투 · 항우의 반격', year:'기원전 205년 (천계)', sideE:'초군', fac:'gx', map:'city', leader:'vxy',
   heroes:[['vlj','flank'],['vzm','front'],['vyb','front']],
   mix:{ jj:3, jjo:2, inf:3, cav:4, arc:3, nb:2, ds:1 }, guard:3, limit:20,
   res:{ at:6, fac:'gx', mix:{ cav:3, inf:2 }, heroes:[], msg:'항우가 직접 정예 기병을 이끌고 성 밖에서 되돌아왔다!' },
   goalWin:'팽성에서 초의 패왕 항우를 쓰러뜨리기. 용저의 기병은 일기토로 상대하고, 영포는 정면에서 맞서자', duels:['vlj','vyb'] }
];
CH_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.4; c.lv = [97, 99]; c.hard = 1.3;
  const b = gskBattle(c);
  const gen = b.units.filter(u => u.team === 'p' && !H[u.id]);
  const keep = new Set([...gen.filter(u => u.cls === 'inf').slice(0, 2), ...gen.filter(u => u.cls === 'arc').slice(0, 2), ...gen.filter(u => u.sp === 'km').slice(0, 1), ...gen.filter(u => u.sp === 'ac').slice(0, 1)]);
  b.units = b.units.filter(u => u.team !== 'p' || H[u.id] || keep.has(u));
  const rot = ['sil', 'bae', 'gog'], nmOf = { inf: '보병', arc: '궁병', cav: '기병' };
  b.units.filter(u => u.team === 'p' && !H[u.id] && u.sp !== 'km').forEach((u, i) => {
    u.fac = rot[i % 3];
    u.name = FAC[u.fac] + ' ' + (u.sp === 'ac' ? '궁기병' : nmOf[u.cls] || '병사');
  });
  b.nation = 'sg'; b.side.p = '세 나라 천계군'; b.addCap = 8;
  b.goalLose = '주인공이 쓰러지거나, 세 나라 천계군이 전멸하거나, ' + c.limit + '턴이 지나면 패배';
  BATTLES[c.id] = b;
});
