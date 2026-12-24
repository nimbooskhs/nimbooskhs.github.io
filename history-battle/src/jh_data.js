/* =====================  천계(총집합) 이어서: 전한 초기 (BC 202~195)  ===================== */
Object.assign(H, {
  vlb: { name:'유방(한 고조)', ch:'방', fac:'han', cls:'cav', sp:'dj', st:[92,78,90,68,92], kind:'sovereign' },
  vfk: { name:'번쾌', ch:'쾌', fac:'han', cls:'inf', sp:'mj', st:[76,94,40,64,50], kind:'valor' },
  vgy: { name:'관영', ch:'영', fac:'han', cls:'cav', sp:'cg', st:[82,84,68,76,58], kind:'cmd' },
  vzb: { name:'주발', ch:'발', fac:'han', cls:'inf', sp:'sj', st:[80,82,56,58,55], kind:'wall' },
  vyb: { name:'영포', ch:'포', fac:'gx', cls:'cav', sp:'da', st:[88,94,62,76,60], kind:'valor' },
  vcx: { name:'진희', ch:'희', fac:'gx', cls:'cav', sp:'yj', st:[76,80,72,72,55], kind:'ambush' },
  vhw: { name:'한왕 신', ch:'신', fac:'xn', cls:'cav', sp:'ac', st:[78,76,70,80,50], kind:'scheme' }
});
PORT_IDS.push('vlb','vfk','vgy','vzb','vyb','vcx','vhw');

const JH_CFG = [
 { id:'jh_qi', title:'기서 전투 · 영포의 난', year:'기원전 196년 (천계)', sideE:'한군·영포군', fac:'han', map:'field', leader:'vlb',
   heroes:[['vfk','front'],['vgy','flank'],['vyb','front']],
   mix:{ jj:3, inf:4, cav:3, arc:3, nb:3, ds:1 }, guard:7, limit:20,
   res:{ at:5, fac:'gx', mix:{ inf:2, cav:2, arc:1 }, heroes:[], msg:'동쪽에서 회남의 영포군이 몰려왔다! 한군과 영포군이 한꺼번에 덮친다!' },
   goalWin:'기 땅에서 한 고조 유방을 쓰러뜨리기. 영포는 강한 맹장이니 일기토로 상대하고, 번쾌는 정면의 보병 대열을 흔들어 놓자', duels:['vfk','vyb'] },
 { id:'jh_dai', title:'진희의 난 · 대 지역', year:'기원전 197년 (천계)', sideE:'한군·진희군·흉노', fac:'han', map:'pass', leader:'vzb',
   heroes:[['vcx','front'],['vfk','front'],['vgy','flank']],
   mix:{ jj:3, inf:3, cav:3, arc:4, nb:3, ds:1 }, guard:7, limit:20,
   res:{ at:6, fac:'xn', mix:{ cav:2, ac:3 }, heroes:['vhw'], msg:'북쪽 고개 너머에서 흉노 기병이 나타났다! 한왕 신이 흉노와 함께 내려온다!' },
   goalWin:'대 지역 산길에서 한군 총대장 주발을 쓰러뜨리기. 진희는 일기토로 상대하고, 흉노 기병이 나타나는 6턴째에 대열이 흩어지지 않게 하자', duels:['vcx','vfk'] }
];
JH_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.75; c.lv = [97, 99]; c.hard = 1.7;
  const b = gskBattle(c);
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
