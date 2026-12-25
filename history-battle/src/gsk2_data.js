/* =====================  천계편 2: 남북조 ~ 전한 (고구려 천계 장)  ===================== */
Object.assign(H, {
  xwgn: { name:'원굉(효문제)', ch:'굉', fac:'bw', cls:'cav', sp:'dj', st:[88,72,86,64,70], kind:'cmd' },
  xydy: { name:'양대안', ch:'안', fac:'bw', cls:'cav', sp:'yj', st:[78,92,50,86,55], kind:'valor' },
  xwyg: { name:'원영', ch:'영', fac:'bw', cls:'cav', st:[82,78,76,64,60], kind:'guard' },
  xpbl: { name:'파륙한발릉', ch:'릉', fac:'bw', cls:'inf', sp:'mj', st:[70,84,48,60,50], kind:'grit' },
  xmhw: { name:'모용황', ch:'황', fac:'jy', cls:'cav', sp:'dg', st:[82,86,76,66,60], kind:'valor' },
  xmgk: { name:'모용각', ch:'각', fac:'jy', cls:'cav', sp:'cg', st:[86,84,80,70,60], kind:'cmd' },
  xmss: { name:'모용수', ch:'수', fac:'jy', cls:'cav', sp:'ac', st:[84,80,86,66,60], kind:'scheme' },
  xmpy: { name:'모용평', ch:'평', fac:'jy', cls:'inf', st:[60,50,56,50,40] },
  xsmy: { name:'서진 무제(사마염)', ch:'염', fac:'jn', cls:'cav', sp:'dj', st:[80,62,72,58,60], kind:'cmd' },
  xdye: { name:'두예', ch:'예', fac:'jn', cls:'sag', sp:'ms', st:[84,56,94,52,62], kind:'scheme' },
  xwjn: { name:'왕준', ch:'준', fac:'jn', cls:'inf', sp:'mj', st:[80,76,76,60,58], kind:'ambush' },
  xgjc: { name:'가충', ch:'충', fac:'jn', cls:'sag', sp:'cm', st:[72,52,80,52,50], kind:'guard' },
  xjjo: { name:'조조', ch:'조', fac:'wei', cls:'cav', sp:'dj', st:[96,82,92,70,75], kind:'cmd' },
  xhhd: { name:'하후돈', ch:'돈', fac:'wei', cls:'cav', sp:'da', st:[86,92,60,74,58], kind:'last' },
  xsh:  { name:'서황', ch:'황', fac:'wei', cls:'cav', sp:'cg', st:[84,88,70,66,60], kind:'grit' },
  xjh:  { name:'장합', ch:'합', fac:'wei', cls:'cav', sp:'pg', st:[86,86,78,84,60], kind:'ambush' },
  xjhg: { name:'조홍', ch:'홍', fac:'wei', cls:'inf', sp:'mj', st:[80,84,56,58,55], kind:'guard' },
  xjin: { name:'조인', ch:'인', fac:'wei', cls:'inf', sp:'sj', st:[84,82,64,60,58], kind:'wall' },
  xzl:  { name:'장료', ch:'료', fac:'wei', cls:'cav', sp:'yj', st:[90,92,76,80,66], kind:'valor' },
  xhj:  { name:'허저', ch:'저', fac:'wei', cls:'inf', sp:'mj', st:[70,98,30,62,50], kind:'valor' },
  xlsu: { name:'유수(광무제)', ch:'수', fac:'hh', cls:'cav', sp:'dj', st:[92,84,90,72,85], kind:'cmd' },
  xdu:  { name:'등우', ch:'우', fac:'hh', cls:'sag', sp:'ms', st:[86,50,90,56,66], kind:'scheme' },
  xow:  { name:'오한', ch:'한', fac:'hh', cls:'cav', sp:'pg', st:[82,88,60,78,58], kind:'valor' },
  xwp:  { name:'왕패', ch:'패', fac:'hh', cls:'inf', st:[78,80,60,62,55], kind:'grit' },
  xwmg: { name:'왕망', ch:'망', fac:'wm', cls:'sag', sp:'ds', st:[70,42,86,45,30], kind:'scheme' },
  xwy:  { name:'왕읍', ch:'읍', fac:'wm', cls:'cav', st:[76,70,62,60,40] },
  xwsh: { name:'왕심', ch:'심', fac:'wm', cls:'inf', sp:'sj', st:[74,74,66,56,40], kind:'wall' },
  xmd:  { name:'묵돌선우', ch:'돌', fac:'xn', cls:'cav', sp:'ac', st:[90,90,76,82,70], kind:'cmd' },
  xzhw: { name:'좌현왕', ch:'좌', fac:'xn', cls:'cav', st:[78,80,56,74,55] },
  xyhw: { name:'우현왕', ch:'우', fac:'xn', cls:'cav', sp:'ac', st:[76,78,56,76,55] },
  xwc:  { name:'위청', ch:'청', fac:'han', cls:'cav', sp:'dj', st:[95,80,88,70,80], kind:'cmd' },
  xgo:  { name:'공손오', ch:'오', fac:'han', cls:'inf', st:[74,76,56,60,50] },
  xsj:  { name:'소건', ch:'건', fac:'han', cls:'cav', sp:'pg', st:[78,76,60,70,55], kind:'grit' }
});
PORT_IDS.push(...['xwgn','xydy','xwyg','xpbl','xmhw','xmgk','xmss','xmpy','xsmy','xdye','xwjn','xgjc','xjjo','xhhd','xsh','xjh','xjhg','xjin','xhj','xzl','xlsu','xdu','xow','xwp','xwmg','xwy','xwsh','xmd','xzhw','xyhw','xwc','xgo','xsj']);

/* ----- 지도 틀 (16×14) ----- */
const GMAPS = {
  city: { m: BATTLES.gsk_sui1.map, L: [8,3], fr: [5,4,3], md: [4,3], bk: [4,3,5], fl: [5,4], out: [8,7], res: [9,8,10], P: [11,12,10,13] },
  changan: { m: MAP_CHANGAN, L: [8,2], fr: [5,4,3], md: [3,4,2], bk: [3,4,2], fl: [5,4], out: [8,7], res: [9,10,8], P: [11,12,10,13] },
  field: { m: [
    "M..F........F..M","..............F.","....R......R....","..F..........F..","................","......V....V....","................","F..............F","...M........M...","................","..F....VV....F..","................","M..F........F..M","................"
  ], L: [8,1], fr: [4,5,3], md: [3,2,4], bk: [2,1,0], fl: [4,3], out: [6,5], res: [3,2,1], P: [11,12,10,13] },
  river: { m: [
    "M..F...F....F..M","................","..R....FF....R..","................","...F........F...","................","WWWWWwwWWwwWWWWW","WWWWWwwWWwwWWWWW","................","..F..........F..","M.....V..V.....M","................","..F..........F..","................"
  ], L: [8,2], fr: [5,4], md: [4,3,2], bk: [2,1,0], fl: [5,4], out: [5,4], res: [3,2], P: [10,11,12,13] },
  pass: { m: [
    "MMMMMM....MMMMMM","MMMM..R..R..MMMM","MMM....CC....MMM","MM...F....F...MM","M....M....M....M",".....F......F...","..M..........M..","................","F....V....V....F","................","..F..........F..","................","M..............M","................"
  ], L: [8,2], fr: [3,4], md: [2,3], bk: [1,2], fl: [4,3], out: [5,6], res: [5,6], P: [10,11,12,13] }
};
const GCE = [8,7,9,6,10,5,11,4,12,3,13,2,14,1,15,0], GEO = [0,15,1,14,2,13,3,12,4,11,5,10,6,9,7,8];
const GSPEC = { inf:['inf',null,'front'], jj:['inf','jj','front'], jjo:['inf','jj','out'], cj:['cav','cj','out'], cav:['cav',null,'flank'], km:['cav','km','flank'], ac:['cav','ac','flank'], cg:['cav','cg','flank'], pg:['cav','pg','flank'], dg:['cav','dg','flank'], arc:['arc',null,'mid'], nb:['arc','nb','mid'], ds:['sag','ds','back'], ms:['sag','ms','back'] };
const GNAME = { jj:'중장보병', jjo:'중장보병', cj:'전차병', km:'개마무사', ac:'궁기병', cg:'철기', pg:'질풍기병', dg:'돌격기병', nb:'노병', ds:'도사', ms:'모사' };

function gskBattle(c) {
  const M = GMAPS[c.map], map = M.m, used = new Set(), units = [];
  const ok = (x, y, cj) => { const t = map[y][x]; if (t === 'W' || t === 'X') return false; if (cj && 'FMwB'.includes(t)) return false; return !used.has(x + ',' + y); };
  const take = (rows, order, cj) => { for (const y of rows) for (const x of order) if (ok(x, y, cj)) { used.add(x + ',' + y); return [x, y]; } return [0, 0]; };
  used.add(M.L.join(','));
  // 아군
  const af = c.ally || 'gog', pr = M.P, pc = [['inf','e'],['inf','e'],['inf','n'],['inf','n'],['arc','e'],['arc','e'],['arc','n'],['arc','n'],['cav','e'],['cav','e']];
  for (const [cl, q] of pc) { const [x, y] = take(pr, GCE); units.push(af !== 'gog' && cl === 'cav' ? tr('p', af, 'cav', x, y, q, af === 'bae' ? { sp: 'ss', nm: '백제 수사' } : { sp: 'hcv', nm: '신라 중기병' }) : P(af, cl, x, y, q)); }
  for (let i = 0; i < 2; i++) { const [x, y] = take(pr, GEO); units.push(af !== 'gog' ? tr('p', af, 'cav', x, y, 'e', af === 'bae' ? { sp: 'ss', nm: '백제 수사' } : { sp: 'hcv', nm: '신라 중기병' }) : KM(x, y)); }
  for (let i = 0; i < 2; i++) { const [x, y] = take(pr, GEO); units.push(AP(af, x, y, 'e')); }
  // 천계 전용 지원군(영령): 그 전투에서만 함께 싸우고, 쓰러져도 다음 전투에는 영향이 없다
  { const NN = { gog:'고구려', bae:'백제', sil:'신라' }[af], sg = { gog:['km','개마무사'], bae:['ss','수사'], sil:['pg','화랑 질풍기병'] }[af];
    const back = pr.slice().reverse();
    for (let i = 0; i < 2; i++) { const [x, y] = take(pr, GCE); units.push(tr('p', af, 'inf', x, y, 'e', { sp: 'mj', nm: NN + ' 영령 맹장', st: [94, 92, 30, 56, 45], lv0: 20, sup: true })); }
    { const [x, y] = take(pr, GEO); units.push(tr('p', af, 'cav', x, y, 'e', { sp: sg[0], nm: NN + ' 영령 ' + sg[1], st: [90, 90, 40, 64, 50], lv0: 20, sup: true })); }
    for (let i = 0; i < 2; i++) { const [x, y] = take(back, GCE); units.push(tr('p', af, 'sag', x, y, 'e', { sp: 'ui', nm: NN + ' 영령 의원', st: [46, 30, 84, 50, 35], lv0: 20, sup: true })); } }
  // 적 장수
  const rowsOf = g => ({ front: M.fr, mid: M.md, back: M.bk, flank: M.fl, out: M.out }[g] || M.fr);
  const fac = c.fac;
  units.push(hr('e', c.leader, M.L[0], M.L[1], { leader: true, ...HOLD(0, c.lh || 6) }));
  for (const [id, g] of c.heroes) {
    const sp = H[id].sp, cj = sp === 'cj', gg = g || 'front';
    const [x, y] = take(rowsOf(gg), gg === 'flank' ? GEO : GCE, cj);
    units.push(hr('e', id, x, y, gg === 'flank' || gg === 'out' ? HOLD(0, 3) : HOLD(4)));
  }
  const mkUnits = (mix, f, hold, resW) => {
    for (const [k, n] of Object.entries(mix)) {
      const [cl, sp, g] = GSPEC[k], cj = k === 'cj';
      for (let i = 0; i < n; i++) {
        const rows = resW ? M.res : rowsOf(g);
        const [x, y] = take(rows, resW || g === 'flank' ? GEO : GCE, cj);
        const q = i < Math.ceil(n / 2) ? 'e' : 'n';
        const lab = (c.names && c.names[k]) || GNAME[k] || (cl === 'inf' ? '보병' : cl === 'arc' ? '궁병' : '기병');
        const o = { ...(sp ? { sp } : {}), nm: FAC[f] + ' ' + lab, ...(resW ? { wv: true, ...RES(resW.at, 2, i === 0 && k === Object.keys(mix)[0] ? resW.msg : undefined) } : (g === 'flank' || g === 'out') ? HOLD(0, 3) : HOLD(4)) };
        units.push(tr('e', f, cl, x, y, q, o));
      }
    }
  };
  // 적 본대는 먼저, 나머지는 증원(웨이브)으로 늦게 도착한다
  const mixA = {}, mixB = {};
  for (const [k, n] of Object.entries(c.mix)) { if (!c.res || c.wave2 === false) { mixA[k] = n; continue; } const a = Math.ceil(n * 0.6); mixA[k] = a; if (n - a > 0) mixB[k] = n - a; }
  mkUnits(mixA, fac);
  if (Object.keys(mixB).length) mkUnits(mixB, fac, null, { at: c.res.at + 4, msg: c.sideE + '의 본대가 뒤따라 도착했다!' });
  { const gn = c.guard != null ? c.guard : 2, near = [];
    for (let d = 1; d <= 3; d++) for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++) if (Math.abs(dx) + Math.abs(dy) === d) near.push([M.L[0] + dx, M.L[1] + dy]);
    let k = 0;
    for (const [x, y] of near) { if (k >= gn) break; if (y < 0 || y >= map.length || x < 0 || x >= map[0].length || !ok(x, y, false)) continue; used.add(x + ',' + y); k++;
      units.push(tr('e', fac, 'inf', x, y, 'e', { sp: 'jj', nm: FAC[fac] + ' 친위보병', ...HOLD(0, 99) })); } }
  if (c.res) {
    const rf = c.res.fac || fac;
    mkUnits(c.res.mix, rf, null, c.res);
    for (const id of c.res.heroes || []) { const [x, y] = take(M.res, GEO); units.push(hr('e', id, x, y, RES(c.res.at, 2, c.res.msg))); }
  }
  return { id: c.id, nation: 'gsk', title: c.title, year: c.year, side: { p: af === 'bae' ? '백제 천계군' : af === 'sil' ? '신라 천계군' : '고구려 천계군', e: c.sideE }, time: 'day', lvRange: c.lv, scale: c.scale || 0.6, hard: c.hard,
    map: map.slice(), mode: 'leader', limit: c.limit || 18, goalWin: c.goalWin, goalLose: '주인공이 쓰러지거나, ' + (af === 'bae' ? '백제' : af === 'sil' ? '신라' : '고구려') + ' 천계군이 전멸하거나, ' + (c.limit || 18) + '턴이 지나면 패배', units };
}

Object.assign(H, {
  // 촉(고구려편 삼국시대 전투에서 먼저 쓰이므로 여기에 정의)
  qyb: { name:'유비', ch:'비', fac:'shu', cls:'cav', sp:'dj', st:[88,80,82,68,85], kind:'virtue' },
  qzg: { name:'제갈량', ch:'량', fac:'shu', cls:'sag', sp:'ms', st:[96,38,100,66,80], kind:'scheme' },
  qgw: { name:'관우', ch:'우', fac:'shu', cls:'cav', sp:'yj', st:[90,98,76,70,70], kind:'valor' },
  qjv: { name:'장비', ch:'비', fac:'shu', cls:'cav', sp:'dg', st:[78,98,40,66,55], kind:'grit' },
  qjw: { name:'조운', ch:'운', fac:'shu', cls:'cav', sp:'pg', st:[86,94,74,84,75], kind:'valor' },
  qmc: { name:'마초', ch:'초', fac:'shu', cls:'cav', sp:'dg', st:[82,94,50,80,60], kind:'valor' },
  qhc: { name:'황충', ch:'충', fac:'shu', cls:'arc', sp:'my', st:[80,90,56,62,60], kind:'archer' },
  qwn: { name:'위연', ch:'연', fac:'shu', cls:'cav', sp:'cg', st:[82,88,58,70,50], kind:'ambush' },
  qbt: { name:'방통', ch:'통', fac:'shu', cls:'sag', sp:'ms', st:[78,38,96,56,60], kind:'scheme' },
  qbj: { name:'법정', ch:'법', fac:'shu', cls:'sag', sp:'cm', st:[74,40,92,54,60], kind:'scheme' }
});
const GSK_CFG = [
 { id:'gsk_nbj2', title:'육진의 난 · 북위', year:'523년 (천계)', sideE:'북위', fac:'bw', map:'field', leader:'xwgn', heroes:[['xpbl','front'],['xydy','flank'],['xwyg','front']],
   mix:{ jj:3, inf:4, cg:4, ac:2, arc:3, nb:2, ds:2 }, res:{ at:5, mix:{ inf:3, cg:2, arc:2 }, msg:'북쪽 변경에서 반란군과 북위의 기병이 한꺼번에 몰려왔다!' },
   goalWin:'북위의 원굉을 쓰러뜨려 북방의 큰 불길을 끄기. 중장기병과 도사의 약화계를 조심하자', duels:['xpbl','xydy'] },
 { id:'gsk_nbj1', title:'종리 전투 · 북위', year:'507년 (천계)', sideE:'북위', fac:'bw', map:'river', leader:'xwgn', heroes:[['xwyg','front'],['xydy','flank']],
   mix:{ jj:4, inf:2, cg:4, arc:4, nb:2, ds:1 }, res:{ at:5, mix:{ cg:2, jj:2, arc:2 }, msg:'북위의 후속 기병이 강 건너에 나타났다!' },
   goalWin:'회수의 여울을 사이에 두고 북위의 원굉(효문제)을 쓰러뜨리기. 철기는 여울에서 발이 묶이니 건너오는 순간을 노리자', duels:['xydy','xwyg'] },
 { id:'gsk_ohg2', title:'업성 전투 · 전연', year:'370년 (천계)', sideE:'전연', fac:'jy', map:'city', leader:'xmhw', heroes:[['xmpy','front'],['xmgk','flank'],['xmss','back']],
   mix:{ jj:4, jjo:4, inf:2, cg:2, arc:3, nb:4, ds:2, ac:2 }, res:{ at:6, mix:{ cg:2, ac:2, nb:2 }, msg:'전연의 정예가 성문 밖에 몰려왔다!' },
   goalWin:'업성에 들어가 전연의 모용황을 쓰러뜨리기. 성루의 쇠뇌는 제자리에서만 쏘니 가까이 붙어 제압하자', duels:['xmpy','xmgk'] },
 { id:'gsk_ohg1', title:'방두 전투 · 전연', year:'369년 (천계)', sideE:'전연', fac:'jy', map:'field', leader:'xmhw', heroes:[['xmgk','flank'],['xmss','flank']],
   mix:{ cg:4, ac:4, dg:2, inf:4, arc:4, nb:2, ds:1 }, res:{ at:5, mix:{ cg:2, ac:2, inf:2 }, msg:'전연의 후속 철기가 들판 저편에서 나타났다!' },
   goalWin:'전연의 철기를 막아내며 모용황을 쓰러뜨리기. 돌격기병은 멀리서 달려오면 피해가 크니 앞을 막아 거리를 좁히자', duels:['xmgk','xmss'] },
 { id:'gsk_jin2', title:'석두성 전투 · 서진', year:'280년 (천계)', sideE:'서진', fac:'jn', map:'city', leader:'xsmy', heroes:[['xwjn','front'],['xdye','back'],['xgjc','back']],
   mix:{ jj:4, jjo:3, inf:3, cav:2, arc:3, nb:4, ds:2 }, res:{ at:6, mix:{ jj:2, nb:2, arc:2 }, msg:'서진의 수군이 성 밖 강가에 상륙했다!' },
   goalWin:'석두성을 깨고 서진의 무제 사마염을 쓰러뜨리기. 도사의 방술에 대열이 흩어지지 않게 하자', duels:['xwjn','xdye'] },
 { id:'gsk_jin1', title:'장강 도하 · 서진', year:'279년 (천계)', sideE:'서진', fac:'jn', map:'river', leader:'xsmy', heroes:[['xdye','back'],['xwjn','front']],
   mix:{ jj:4, inf:2, cav:2, arc:4, nb:4, ds:1 }, res:{ at:5, mix:{ inf:3, arc:2, nb:2 }, msg:'서진의 후속 부대가 강나루에 도착했다!' },
   goalWin:'서진의 무제 사마염을 쓰러뜨리기. 강노의 사정에서 벗어나 여울목을 장악하자', duels:['xwjn'] },
 { id:'gsk_wei3', title:'이릉대전 · 촉', year:'222년 (천계)', sideE:'촉', fac:'shu', map:'field', leader:'qyb', heroes:[['qjv','front'],['qmc','flank'],['qhc','back'],['qjw','flank']],
   mix:{ inf:4, jj:2, arc:3, nb:3, cav:3 }, res:{ at:5, mix:{ inf:3, cav:2, arc:2 }, msg:'촉의 후속 부대가 영채에서 달려왔다!' },
   goalWin:'이릉에서 촉의 유비를 쓰러뜨리기. 수풀 가까이 진을 친 촉군을 불로 흔들고 숲에서 먼저 끌어내자', duels:['qjv','qmc'], limit:20 },
 { id:'gsk_wei2', title:'정군산 전투 · 촉', year:'219년 (천계)', sideE:'촉', fac:'shu', map:'pass', leader:'qyb', heroes:[['qhc','front'],['qbj','back'],['qbt','back'],['qwn','flank']],
   mix:{ inf:4, jj:2, arc:4, nb:3, cav:2, ds:1 }, res:{ at:5, mix:{ inf:3, arc:2, cav:2 }, msg:'촉의 군이 산 위에서 일제히 내려왔다!' },
   goalWin:'정군산에서 촉의 유비를 쓰러뜨리기. 산 위의 궁병이 위에서 쏘니 군사부터 끊고 황충의 화살을 피해 돌아 들어가자', duels:['qhc','qwn'] },
 { id:'gsk_wei1', title:'적벽대전 · 촉', year:'208년 (천계)', sideE:'촉', fac:'shu', map:'river', leader:'qyb', heroes:[['qzg','back'],['qgw','flank'],['qjv','front'],['qjw','flank']],
   mix:{ inf:4, jj:2, arc:3, nb:2, cav:3, ds:2 }, res:{ at:5, mix:{ inf:3, arc:2, cav:2 }, msg:'촉의 수군이 강가에 상륙했다!' },
   goalWin:'적벽 강가에서 촉의 유비를 쓰러뜨리기. 제갈량의 방술과 관우의 기병이 한꺼번에 올 수 있으니 도사를 먼저 제압하자', duels:['qgw','qjw'] },
 { id:'gsk_hh2', title:'장안 점대 · 왕망', year:'서기 23년 (천계)', sideE:'신·후한', fac:'wm', map:'changan', leader:'xwmg', heroes:[['xlsu','flank'],['xwy','front'],['xwsh','front']],
   mix:{ jj:3, jjo:4, inf:4, cav:2, arc:3, nb:3, ds:3 }, res:{ at:6, mix:{ inf:3, nb:2, arc:2 }, msg:'신의 마지막 친위대가 궁성 문밖에 도착했다!' },
   goalWin:'장안성 점대에 오른 신의 왕망을 쓰러뜨리기. 도사의 방술이 많으니 군사들을 한 곳에 몰지 말자', duels:['xwy','xwsh'] },
 { id:'gsk_hh1', title:'곤양 전투 · 후한', year:'서기 23년 (천계)', sideE:'후한·신', fac:'hh', map:'field', leader:'xlsu', heroes:[['xdu','back'],['xow','flank'],['xwp','front']],
   mix:{ inf:5, cav:3, pg:2, arc:4, nb:3, ds:1 }, res:{ at:5, fac:'wm', mix:{ inf:3, cav:2, arc:2 }, heroes:['xwy','xwsh'], msg:'왕읍과 왕심이 이끄는 신의 대군이 몰려왔다!' },
   goalWin:'유수를 쓰러뜨리기. 신의 왕읍·왕심 군이 도착하면 양쪽에서 조여오니, 그 전에 승부를 보자', duels:['xow','xwp'] },
 { id:'gsk_han2', title:'막북 전투 · 한 위청', year:'기원전 119년 (천계)', sideE:'한', fac:'han', map:'field', leader:'xwc', heroes:[['xgo','front'],['xsj','flank']], names:{ cj:'무강거' },
   mix:{ cj:4, ac:3, pg:2, cav:2, nb:4, arc:3, inf:3 }, res:{ at:6, mix:{ cj:2, ac:2, pg:2 }, msg:'한군의 후속 부대가 사막 저편에서 달려왔다!' },
   goalWin:'한의 대장군 위청을 쓰러뜨리기. 무강거는 숲과 산을 못 지나니 길을 막고, 쇠뇌에는 바짝 붙어 제압하자', duels:['xgo','xsj'] },
 { id:'gsk_han1', title:'백등산 전투 · 흉노', year:'기원전 200년 (천계)', sideE:'흉노', fac:'xn', map:'pass', leader:'xmd', heroes:[['xzhw','flank'],['xyhw','flank']],
   mix:{ ac:6, cav:4, pg:2, arc:3, inf:3, jjo:3 }, res:{ at:5, mix:{ ac:3, cav:2 }, msg:'흉노의 정예 기마대가 산 뒤에서 몰려나왔다!' },
   goalWin:'흉노의 묵돌선우를 쓰러뜨리기. 궁기병이 사방에서 쏘아대니 산과 숲에 의지하며 한 부대씩 꺾자', duels:['xzhw','xyhw'] }
];
GSK_CFG.forEach((c, i) => {
  c.lv = [42 + i, 50 + i]; c.scale = 0.4;  c.hard = +(0.95 + i * 0.006 - (['gsk_hh1','gsk_wei3','gsk_ohg2'].includes(c.id) ? 0.1 : 0) - ({ gsk_han2: 0.08, gsk_han1: 0, gsk_sui1: 0, gsk_sui2: 0.12, gsk_ohg1: 0, gsk_hh1: 0, gsk_wei2: 0.2 }[c.id] || 0)).toFixed(3);
  c.goalWin = c.goalWin;
  BATTLES[c.id] = gskBattle(c);
});
NATIONS.find(n => n.id === 'gsk').battles.push(...GSK_CFG.map(c => c.id));
