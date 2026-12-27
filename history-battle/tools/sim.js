const {JSDOM}=require('jsdom');
const fs=require('fs');
const html=fs.readFileSync(require('path').resolve(__dirname,'../index.html'),'utf8');
const errs=[];
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){w.__fast=true;w.__noGround=!!process.env.NOGROUND;w.ImageData=class{constructor(a,b,c){if(typeof a==='number'){this.width=a;this.height=b;this.data=new Uint8ClampedArray(a*b*4);}else{this.data=a;this.width=b;this.height=c;}}};const mkctx=()=>new Proxy({},{get:(t,k)=>k==='createImageData'?((a,b)=>new w.ImageData(a,b)):k==='canvas'?{}:()=>mkctx(),set:()=>true});w.HTMLCanvasElement.prototype.getContext=function(){return this._c||(this._c=mkctx());};w.HTMLCanvasElement.prototype.toDataURL=()=>'';w.scrollTo=()=>{};w.addEventListener('error',e=>errs.push(e.message));}});
const w=dom.window,g=w.__g;
const tick=()=>new Promise(r=>setTimeout(r,1));
const mk=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
function distMap(cls,srcs){
  const dm=new Map();const q=[];
  for(const s of srcs){dm.set(s.x+','+s.y,0);q.push([s.x,s.y,0]);}
  while(q.length){q.sort((a,b)=>a[2]-b[2]);const [x,y,c]=q.shift();if(c>dm.get(x+','+y))continue;
    for(const [dx,dy] of D4){const nx=x+dx,ny=y+dy;if(ny<0||nx<0||ny>=g.MAP.length||nx>=g.MAP[0].length)continue;
      const cost=g.TERR[g.MAP[ny][nx]].cost[cls];if(cost>=99)continue;const nc=c+cost,k=nx+','+ny;if(dm.has(k)&&dm.get(k)<=nc)continue;dm.set(k,nc);q.push([nx,ny,nc]);}}
  return dm;
}
const alive=v=>v.hp>0&&!v.res;
async function playGame(id,seed,strategy){
  w.__rand=mk(seed);
  g.loadBattle(id);
  if(process.env.AVGLV){g.GAME.pc.lv=+process.env.AVGLV;if(process.env.PARTY)for(const h of process.env.PARTY.split(','))g.GAME.party[h]={lv:+process.env.AVGLV,xp:0};g.loadBattle(id);}
  const B=g.BATTLE;
  let guard=0,casts=0;
  while(!g.S.over && guard++<4000){
    const S=g.S;
    if(process.env.TRACE&&S.phase==='player'&&!S.busy&&S._t!==S.turn){S._t=S.turn;const sw=S.units.find(x=>x.id==='sw');const k=S.units.find(x=>x.id==='kmr');console.log('T',S.turn,'sw',sw.res?'res':sw.x+','+sw.y+' hp'+sw.hp,'kmr',k.res?'res':k.x+','+k.y+' hp'+k.hp,'p',S.units.filter(x=>x.team==='p'&&alive(x)).length,'e',S.units.filter(x=>x.team==='e'&&alive(x)).length,'hid',S.units.filter(x=>x.hid).map(x=>x.name+x.x+','+x.y).join('|'));}
    if(S.phase==='enemy'||S.busy){await tick();continue;}
    if(S.turn>40) break;
    const ps=S.units.filter(u=>u.team==='p'&&alive(u)&&!u.done);
    if(!ps.length){await tick();continue;}
    ps.sort((a,b)=>(a.cls==='sag')-(b.cls==='sag')||(strategy==='defend'?0:a.y-b.y));
    const u=ps[0];
    const es=S.units.filter(e=>e.team==='e'&&alive(e));
    g.onCell(u.x,u.y);
    if(S.mode!=='selected') throw new Error('select failed '+u.name);
    if(u.cls==='sag'){
      let bestS=null;
      g.openSpell();
      if(S.mode!=='spell') throw new Error('openSpell failed');
      for(const sp of g.SPELLS){
        if(u.mp<sp.mp)continue;
        for(const t of g.spellTargets(u,sp)){
          let sc;
          if(sp.kind==='heal') sc=(t.maxHp-t.hp>=15?(t.maxHp-t.hp):0)+(t.leader?8:0)-5;
          else sc=Math.round(u.int*sp.pw*g.spellBonus(sp,t)-t.def*.4)+(t.leader?6:0)+(Math.round(u.int*sp.pw)>=t.hp?20:0);
          if(!bestS||sc>bestS.sc)bestS={sp,t,sc};
        }
      }
      if(bestS&&bestS.sc>8){g.pickSpell(bestS.sp.id);g.onCell(bestS.t.x,bestS.t.y);casts++;if(S.over)break;await tick();continue;}
      g.cancel();
      if(S.mode!=='selected') throw new Error('spell cancel failed '+S.mode);
    }
    if(u.pc&&process.env.PCPASS){g.waitSel();await tick();continue;}
    if(u.hid||u.pc){let any=false;for(const k of S.moveTiles.keys()){const [x,y]=k.split(',').map(Number);if(g.targetsFrom(u,x,y).length){any=true;break;}}
      if(!any){g.waitSel();await tick();continue;}}
    const myD=es.length?distMap(u.cls,es):new Map();
    let bestT=null;
    for(const k of S.moveTiles.keys()){
      const [x,y]=k.split(',').map(Number);
      const tg=g.targetsFrom(u,x,y);
      let atk=0;
      for(const t of tg){
        const dm=g.damage(u,t,t.x,t.y,x,y);
        const kill=dm>=t.hp;
        let counter=0;const pc=g.CLS[t.cls];const d=Math.abs(x-t.x)+Math.abs(y-t.y);
        if(!kill&&d>=pc.min&&d<=pc.max)counter=g.damage(t,u,x,y,t.x,t.y);
        const s=dm+(kill?25:0)+(t.leader?10:0)-counter*.7;
        if(s>atk)atk=s;
      }
      const tdef=g.TERR[g.MAP[y][x]].def;
      let adv=-(myD.get(k)??99);
      if(strategy==='defend') adv=-(Math.abs(x-u.x)+Math.abs(y-u.y))*.15;
      if(strategy==='cautious'&&S.turn<4) adv=-Math.abs(y-u.y)*.05;
      let sc=atk*3+adv+tdef*.8;
      if(u.leader&&es.length){const dmin=Math.min(...es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));sc=atk*.5+Math.min(dmin,5)*2.5+tdef*.8;}
      if(u.cls==='sag'&&es.length){const dmin=Math.min(...es.map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)));sc=adv*(dmin<=3?-1:1)+tdef;}
      if(!bestT||sc>bestT.sc)bestT={x,y,sc};
    }
    if(!bestT){g.waitSel();continue;}
    if(bestT.x!==u.x||bestT.y!==u.y){g.onCell(bestT.x,bestT.y);
      if(S.mode!=='acting'&&!S.over) throw new Error('move failed to '+bestT.x+','+bestT.y+' mode '+S.mode);}
    if(S.over)break;
    if(S.mode==='acting'||S.mode==='selected'){
      const tg=g.targetsFrom(u,u.x,u.y);
      let t=null,bs=-1e9;
      for(const e of tg){const dm=g.damage(u,e);const sc=dm+(dm>=e.hp?25:0)+(e.leader?10:0);if(sc>bs){bs=sc;t=e;}}
      if(t) g.onCell(t.x,t.y); else g.waitSel();
    }
    const occ=new Set();
    for(const v of S.units.filter(alive)){
      const k=v.x+','+v.y;if(occ.has(k))throw new Error('overlap '+k+' '+v.name);occ.add(k);
      const ch=g.MAP[v.y][v.x];
      if('WX'.includes(ch))throw new Error('unit on '+ch+' '+v.name);
      if(v.cls==='nav'&&!'wB'.includes(ch))throw new Error('ship on land '+v.name+' '+ch);
      if(v.hp>v.maxHp)throw new Error('hp>max');
    }
    await tick();
  }
  for(let i=0;i<5;i++)await tick();
  const S=g.S;
  const rb=w.document.getElementById('rBig').textContent;
  if(process.env.MSG)console.log('MSG',S.turn,w.document.getElementById('rMsg').textContent);if(process.env.TRG)console.log('FIRED',id,strategy,[...S.fired].filter(k=>typeof k==='string').join(',')||'-');
  return {win:S.over&&rb==='승리',lose:S.over&&rb==='패배',over:S.over,turn:S.turn,
    msg:w.document.getElementById('rMsg').textContent,pAlive:S.units.filter(u=>u.team==='p'&&alive(u)).length,eAlive:S.units.filter(u=>u.team==='e'&&alive(u)).length,esc:S.escaped,casts};
}
(async()=>{
  const N=+process.argv[2]||12;
  const ids=process.argv[3]?process.argv[3].split(','):Object.keys(g.BATTLES);
  for(const id of ids){
    const b=g.BATTLES[id];
    const strats=process.env.STRATS?process.env.STRATS.split(','):((b.mode==='survive')?['defend','cautious']:['greedy','cautious']);
    let line=id.padEnd(16);
    for(const st of strats){
      const res=[];
      for(let i=0;i<N;i++){try{res.push(await playGame(id,100+i,st));}catch(e){console.log('ERR',id,st,i,e.message);throw e;}}
      const wins=res.filter(r=>r.win).length;
      const av=k=>(res.reduce((a,r)=>a+r[k],0)/res.length).toFixed(1);
      line+=` | ${st} ${wins}/${N} 턴${av('turn')} 아${av('pAlive')} 적${av('eAlive')}${b.mode==='rout'?' 퇴'+av('esc'):''} 미종료${res.filter(r=>!r.over).length}`;
      if(process.env.MSG){const m={};res.filter(r=>r.lose).forEach(r=>{const k=r.msg.slice(0,28);m[k]=(m[k]||0)+1});line+=' '+JSON.stringify(m);}
    }
    console.log(line);
  }
  console.log('errors',errs);
  process.exit(0);
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
