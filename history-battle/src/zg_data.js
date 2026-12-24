/* =====================  천계(총집합) 이어서: 전국시대 (기원전 353~279)  ===================== */
Object.assign(FAC, { qi:'제', wd:'위(魏)' });
Object.assign(H, {
  tgi: { name:'전기', ch:'기', fac:'qi', cls:'cav', sp:'dj', st:[90,84,82,68,70], kind:'cmd' },
  sbn: { name:'손빈', ch:'빈', fac:'qi', cls:'sag', sp:'jcg', st:[82,38,98,50,72], kind:'scheme' },
  tyn: { name:'전영', ch:'영', fac:'qi', cls:'cav', sp:'cg', st:[76,86,60,66,58], kind:'valor' },
  pjn: { name:'방연', ch:'연', fac:'wd', cls:'cav', sp:'dj', st:[88,90,72,72,60], kind:'grit' },
  wsh: { name:'태자 신', ch:'신', fac:'wd', cls:'inf', sp:'mj', st:[66,78,56,56,50], kind:'guard' },
  tdn: { name:'전단', ch:'단', fac:'qi', cls:'cav', sp:'dj', st:[90,84,88,70,76], kind:'cmd' },
  wjk: { name:'왕촉', ch:'촉', fac:'qi', cls:'inf', sp:'sj', st:[74,86,60,58,60], kind:'wall' }
});
PORT_IDS.push('tgi','sbn','tyn','pjn','wsh','tdn','wjk');

const ZG_CFG = [
 { id:'ch_jeukmuk', title:'즉묵 전투 · 전단의 화우진', year:'기원전 279년 (천계)', sideE:'제', fac:'qi', map:'city', leader:'tdn',
   heroes:[['wjk','front']],
   mix:{ jj:2, inf:4, nb:2, arc:3, cav:2, ds:1 }, guard:3, limit:24,
   res:{ at:5, fac:'qi', mix:{ cav:3, inf:2 }, heroes:[], msg:'해 질 녘, 성문이 열리며 불꽃을 단 소 떼가 쏟아져 나온다! 화우진이다!' },
   goalWin:'즉묵의 전단을 쓰러뜨리기. 5턴째 성문에서 불붙은 소 떼가 덮치니 성문 앞을 비우고, 왕촉은 일기토로 상대하자', duels:['wjk'] },
 { id:'ch_maling', title:'마릉 전투 · 방연의 최후', year:'기원전 342년 (천계)', sideE:'위(魏)', fac:'wd', map:'pass', leader:'pjn',
   heroes:[['wsh','front']],
   mix:{ jj:2, inf:4, nb:2, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'wd', mix:{ inf:3, cav:2, arc:1 }, heroes:[], msg:'위의 후속 부대가 골짜기 입구로 몰려든다!' },
   goalWin:'마릉에서 위의 방연을 쓰러뜨리기. 좁은 골짜기에서 한 부대씩 꺾고, 태자 신은 일기토로 상대하자', duels:['wsh'] },
 { id:'ch_gyeryung', title:'계릉 전투 · 위위구조', year:'기원전 353년 (천계)', sideE:'제', fac:'qi', map:'field', leader:'tgi',
   heroes:[['sbn','back'],['tyn','front']],
   mix:{ jj:2, inf:3, nb:3, arc:3, cav:3, ds:1 }, guard:3, limit:24,
   res:{ at:6, fac:'qi', mix:{ cav:2, inf:2, arc:2 }, heroes:[], msg:'손빈의 계책대로 제의 별동대가 측면에서 나타났다!' },
   goalWin:'계릉에서 제의 전기를 쓰러뜨리기. 뒤쪽의 손빈이 계책을 쓰니 먼저 노리고, 전영은 일기토로 상대하자', duels:['tyn'] }
];
ZG_CFG.forEach(c => {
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
