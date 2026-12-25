/* =====================  천계(총집합) 마지막: 주(周) · 상(商) · 신화시대 (기원전 771~태고)  ===================== */
Object.assign(FAC, { zh:'주(周)', sh:'상(商)', yl:'구려(치우군)' });
Object.assign(H, {
  ywg: { name:'희궁녈(주 유왕)', ch:'녈', fac:'zh', cls:'cav', sp:'dj', st:[74,70,52,54,35], kind:'cmd' },
  jhg: { name:'정 환공', ch:'환', fac:'zh', cls:'inf', sp:'sj', st:[78,72,74,62,66], kind:'wall' },
  gsb: { name:'괵석보', ch:'석', fac:'zh', cls:'inf', sp:'mj', st:[60,76,48,52,40], kind:'valor' },
  wgg: { name:'무경', ch:'경', fac:'sh', cls:'cav', sp:'dj', st:[80,78,66,64,50], kind:'grit' },
  gjs: { name:'관숙', ch:'관', fac:'sh', cls:'cav', sp:'cg', st:[74,82,58,62,52], kind:'valor' },
  cjs: { name:'채숙', ch:'채', fac:'sh', cls:'inf', sp:'mj', st:[70,72,60,58,50], kind:'guard' },
  zsn: { name:'제신(상 주왕)', ch:'신', fac:'sh', cls:'cav', sp:'dj', st:[92,96,70,72,40], kind:'cmd' },
  bry: { name:'비렴', ch:'렴', fac:'sh', cls:'cav', sp:'cg', st:[78,92,52,86,60], kind:'valor' },
  ylu: { name:'악래', ch:'래', fac:'sh', cls:'inf', sp:'mj', st:[82,95,40,60,55], kind:'valor' },
  cyw: { name:'치우', ch:'우', fac:'yl', cls:'cav', sp:'dj', st:[94,98,76,68,70], kind:'cmd' },
  pbk: { name:'풍백', ch:'풍', fac:'yl', cls:'sag', sp:'jcg', st:[72,70,90,80,70], kind:'scheme' },
  wsa: { name:'우사', ch:'우', fac:'yl', cls:'cav', sp:'pg', st:[74,88,70,72,58], kind:'valor' }
});
PORT_IDS.push('ywg','jhg','gsb','wgg','gjs','cjs','zsn','bry','ylu','cyw','pbk','wsa');

const OLD_CFG = [
 { id:'ch_takrok', title:'탁록 전투 · 치우의 안개', year:'태고 (신화·천계)', sideE:'구려(치우군)', fac:'yl', map:'field', leader:'cyw',
   heroes:[['wsa','front'],['pbk','back']],
   mix:{ jj:2, inf:4, nb:3, arc:3, cav:3, ds:1 }, guard:3, limit:26,
   res:{ at:5, fac:'yl', mix:{ cav:3, inf:2, arc:1 }, heroes:[], msg:'치우가 짙은 안개를 일으킨다! 안개 속에서 구려의 군사가 쏟아진다!' },
   goalWin:'탁록에서 치우를 쓰러뜨리기. 5턴째 안개 속에서 후속 부대가 나오니 대열을 모으고, 뒤쪽의 풍백을 먼저 노리며 우사는 일기토로 상대하자', duels:['wsa'] },
 { id:'ch_muye', title:'목야 전투 · 상의 마지막', year:'기원전 1046년 (천계)', sideE:'상(商)', fac:'sh', map:'field', leader:'zsn',
   heroes:[['bry','flank'],['ylu','front']],
   mix:{ jj:2, inf:4, nb:2, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'sh', mix:{ inf:4, cav:2, arc:1 }, heroes:[], msg:'상의 대군이 끝없이 몰려든다! 노예와 포로를 앞세운 대열이다!' },
   goalWin:'목야에서 상의 제신(주왕)을 쓰러뜨리기. 6턴째 대군이 몰려드니 길목에서 맞서고, 비렴과 악래는 일기토로 상대하자', duels:['bry','ylu'] },
 { id:'ch_samgam', title:'삼감의 난 · 주공의 동정', year:'기원전 1042년 (천계)', sideE:'상(商) 유민', fac:'sh', map:'river', leader:'wgg',
   heroes:[['gjs','front'],['cjs','flank']],
   mix:{ jj:2, inf:3, nb:2, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'sh', mix:{ cav:3, inf:2, arc:1 }, heroes:[], msg:'동쪽 오랑캐가 반란군에 가세했다! 후속 부대가 강 건너에서 나타난다!' },
   goalWin:'삼감의 난을 일으킨 무경을 쓰러뜨리기. 6턴째 동쪽 후속 부대가 강 건너에서 오니 도하 지점을 지키고, 관숙과 채숙은 일기토로 상대하자', duels:['gjs','cjs'] },
 { id:'ch_haojing', title:'호경 전투 · 봉화대의 거짓말', year:'기원전 771년 (천계)', sideE:'주(周)', fac:'zh', map:'city', leader:'ywg',
   heroes:[['jhg','front'],['gsb','flank']],
   mix:{ jj:2, inf:4, nb:3, arc:3, cav:2, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'zh', mix:{ inf:3, cav:2, arc:1 }, heroes:[], msg:'봉화를 보고 달려온 제후군은 없었다. 대신 성안 근위대가 뛰쳐나온다!' },
   goalWin:'호경에서 주 유왕(희궁녈)을 쓰러뜨리기. 6턴째 근위대가 성에서 나오니 성문 앞을 지키고, 정 환공과 괵석보는 일기토로 상대하자', duels:['jhg','gsb'] }
];
OLD_CFG.forEach(c => {
  c.ally = 'gog'; c.scale = 0.4; c.lv = [97, 99]; c.hard = (c.id === 'ch_takrok' ? 0.75 : 0.9);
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
