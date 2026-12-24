/* =====================  천계(총집합) 이어서: 진(秦) 시대 (기원전 260~221)  ===================== */
Object.assign(FAC, { qin:'진', cu:'초' });
Object.assign(H, {
  ubq: { name:'백기', ch:'기', fac:'qin', cls:'cav', sp:'dj', st:[96,92,88,72,70], kind:'cmd' },
  uwh: { name:'왕흘', ch:'흘', fac:'qin', cls:'cav', sp:'cg', st:[80,84,62,66,55], kind:'valor' },
  umo: { name:'몽오', ch:'오', fac:'qin', cls:'inf', sp:'sj', st:[78,82,64,60,58], kind:'wall' },
  uwj: { name:'왕전', ch:'전', fac:'qin', cls:'cav', sp:'dj', st:[92,82,92,66,70], kind:'cmd' },
  umw: { name:'몽무', ch:'무', fac:'qin', cls:'inf', sp:'mj', st:[76,86,56,60,55], kind:'guard' },
  ulx: { name:'이신', ch:'신', fac:'qin', cls:'cav', sp:'pg', st:[82,90,60,82,55], kind:'valor' },
  uwb: { name:'왕분', ch:'분', fac:'qin', cls:'cav', sp:'yj', st:[84,88,70,70,60], kind:'valor' },
  uhy: { name:'항연', ch:'연', fac:'cu', cls:'cav', sp:'dg', st:[86,88,74,70,70], kind:'grit' }
});
PORT_IDS.push('ubq','uwh','umo','uwj','umw','ulx','uwb','uhy');

const QIN_CFG = [
 { id:'ch_qin_chu', title:'초 정벌 · 왕전의 대군', year:'기원전 224년 (천계)', sideE:'진', fac:'qin', map:'field', leader:'uwj',
   heroes:[['umw','front'],['ulx','flank'],['uwb','flank']],
   mix:{ jj:2, inf:3, nb:2, arc:2, cav:2, ds:1 }, guard:3, limit:24,
   res:{ at:5, fac:'cu', mix:{ cav:2, inf:2, arc:1 }, heroes:['uhy'], msg:'초의 대장군 항연이 정예를 이끌고 들판 끝에서 달려온다!' },
   goalWin:'진의 왕전을 쓰러뜨리기. 쇠뇌는 이동한 턴에는 쏘지 못하니 가까이 붙어 제압하고, 이신과 왕분은 일기토로 상대하자', duels:['ulx','uwb'] },
 { id:'ch_changping', title:'장평 전투 · 백기의 포위', year:'기원전 260년 (천계)', sideE:'진', fac:'qin', map:'pass', leader:'ubq',
   heroes:[['uwh','front'],['umo','front']],
   mix:{ jj:3, inf:4, nb:5, arc:4, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'qin', mix:{ inf:3, arc:2, cav:2 }, heroes:[], msg:'진의 별동대가 후방 산길에서 나타났다!' },
   goalWin:'장평에서 진의 백기를 쓰러뜨리기. 길목의 요새와 숲에 의지해 한 부대씩 꺾고, 왕흘과 몽오는 일기토로 상대하자', duels:['uwh','umo'] }
];
QIN_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.4; c.lv = [97, 99]; c.hard = c.id === 'ch_qin_chu' ? 0.8 : 1.2;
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
