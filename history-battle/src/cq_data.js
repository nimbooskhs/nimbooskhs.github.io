/* =====================  천계(총집합) 이어서: 춘추시대 (기원전 632~496)  ===================== */
Object.assign(FAC, { ow:'오(吳)', yu:'월', jc:'진(晉)' });
Object.assign(H, {
  gcn: { name:'구천(월왕)', ch:'천', fac:'yu', cls:'cav', sp:'dj', st:[88,84,86,72,80], kind:'grit' },
  ygf: { name:'영고부', ch:'부', fac:'yu', cls:'inf', sp:'mj', st:[74,88,58,66,55], kind:'valor' },
  hly: { name:'합려(오왕)', ch:'려', fac:'ow', cls:'cav', sp:'dj', st:[92,88,84,72,74], kind:'cmd' },
  fgi: { name:'부개', ch:'개', fac:'ow', cls:'cav', sp:'pg', st:[80,90,56,72,58], kind:'valor' },
  ozs: { name:'오자서', ch:'서', fac:'ow', cls:'inf', sp:'mj', st:[82,76,92,60,70], kind:'guard' },
  jwg: { name:'중이(진 문공)', ch:'이', fac:'jc', cls:'cav', sp:'dj', st:[90,80,90,72,78], kind:'cmd' },
  hye: { name:'호언', ch:'언', fac:'jc', cls:'inf', sp:'sj', st:[76,70,80,60,66], kind:'wall' },
  sjn: { name:'선진', ch:'진', fac:'jc', cls:'cav', sp:'cg', st:[82,88,68,70,60], kind:'valor' }
});
PORT_IDS.push('gcn','ygf','hly','fgi','ozs','jwg','hye','sjn');

const CQ_CFG = [
 { id:'ch_chwiri', title:'취리 전투 · 구천의 결사대', year:'기원전 496년 (천계)', sideE:'월', fac:'yu', map:'river', leader:'gcn',
   heroes:[['ygf','front']],
   mix:{ jj:2, inf:4, nb:2, arc:3, cav:2, ds:1 }, guard:3, limit:24,
   res:{ at:5, fac:'yu', mix:{ inf:4, arc:1 }, heroes:[], msg:'월의 죄수 결사대가 줄지어 나와 스스로 목을 벤다! 그 틈에 월군이 덮쳐 온다!' },
   goalWin:'취리에서 월의 구천을 쓰러뜨리기. 5턴째 결사대가 나타나 시선을 끄니 흔들리지 말고, 영고부는 일기토로 상대하자', duels:['ygf'] },
 { id:'ch_baeoju', title:'백거 전투 · 오자서의 복수', year:'기원전 506년 (천계)', sideE:'오(吳)', fac:'ow', map:'field', leader:'hly',
   heroes:[['fgi','front'],['ozs','flank']],
   mix:{ jj:2, inf:3, nb:2, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'ow', mix:{ cav:3, inf:2, arc:1 }, heroes:[], msg:'부개가 이끄는 별동대가 대열 옆구리를 향해 돌진한다!' },
   goalWin:'백거에서 오의 합려를 쓰러뜨리기. 6턴째 별동대가 옆구리를 치니 대열을 모으고, 부개와 오자서는 일기토로 상대하자', duels:['fgi','ozs'] },
 { id:'ch_seongbok', title:'성복 전투 · 퇴피삼사', year:'기원전 632년 (천계)', sideE:'진(晉)', fac:'jc', map:'field', leader:'jwg',
   heroes:[['hye','front'],['sjn','flank']],
   mix:{ jj:2, inf:3, nb:2, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:5, fac:'jc', mix:{ cav:3, inf:2 }, heroes:[], msg:'호랑이 가죽을 뒤집어쓴 말들이 달려 나온다! 대열이 흔들린다!' },
   goalWin:'성복에서 진의 중이(문공)를 쓰러뜨리기. 5턴째 가죽 쓴 말들에 대열이 흔들리니 흩어지지 말고, 호언과 선진은 일기토로 상대하자', duels:['hye','sjn'] }
];
CQ_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.4; c.lv = [97, 99]; c.hard = 0.9;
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
