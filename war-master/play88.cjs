const fs=require('fs'),v=process.argv[2]||'51',seed=Number(process.argv[3]||1),mode=process.argv[4]||'fast'
;(async()=>{let b=await require('playwright').chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});try{
let p=await b.newPage({viewport:{width:1280,height:1000}});p.setDefaultTimeout(7500);p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Malgal'+v+'.html')).href,{timeout:100000})
await p.waitForSelector('#dlgNext');await p.evaluate(x=>window.route87=+x,process.argv[5])
await p.exposeFunction("snap52",()=>p.screenshot({path:"outputs/Field83.png"}).then(()=>true));let snapped=false;await p.exposeFunction('capture54',async()=>{if(snapped)return;snapped=true;await p.waitForTimeout(2170);await p.screenshot({path:'outputs/Duel'+(process.argv[5]||'61')+'.png'})});for(let round=1;round<=4;round++){if(round===3)await p.screenshot({path:"outputs/Haeng83.png"});if(round===4){await p.waitForTimeout(400);console.log('ally',await p.evaluate(()=>{let g=__g,v=g.S.units.find(v=>v.id==='syg');return [v?.guest87,v?.party,v?.mp,g.GAME.party.syg,g.GAME.cleared]}))}
let result=await p.evaluate(async({seed,mode})=>{
let g=__g,S=g.S,fast=mode==='fast',scenes=[],log=[],last='',step=0
let sleep=ms=>new Promise(r=>setTimeout(r,ms))
window.__rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
let seen=false;let timer=setInterval(()=>{if(!seen&&document.querySelector('#duelfx')){seen=true;window.capture54()}let b=document.querySelector('#dlgNext');if(b.offsetWidth){let tx=document.querySelector('#dlgTx').innerText;if(scenes.at(-1)!==tx)scenes.push(tx);b.click()}
for(let x of document.querySelectorAll('dialog[open] button'))if(x.innerText==='제자리')x.click()},24)
while(S.busy)await sleep(30)
if(g.BATTLE.id==='jm_haeng')console.log(g.MAP.map(r=>r.join('')));window.__fast=fast; if(!fast){let st=window.setTimeout;window.setTimeout=(fn,ms,...args)=>st(fn,ms*.15,...args)}
let live=u=>u.hp>0&&!u.res&&!u.esc&&!u.hid
let dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y)
let turn=0,phase=''
for(;step<450;step++){
if(S.over&&!S.busy&&/승리|패배/.test(document.querySelector('#result')?.innerText))break
if(S.busy||S.phase!=='player'||S.over||document.querySelector('dialog[open]')){await sleep(30);continue}
if(S.turn!==turn){turn=S.turn;log.push([turn,S.units.filter(v=>['jm','oi','mr'].includes(v.id)).map(v=>[v.x,v.y]),S.units.filter(u=>live(u)&&u.team==='e').map(u=>u.id+'@'+u.x+','+u.y).join(' '),[...S.fired],S.units.filter(u=>u.hid).map(u=>u.id)])}
let ps=S.units.filter(x=>x.team==='p'&&live(x)&&!x.done),es=S.units.filter(x=>x.team==='e'&&live(x))
if(!ps.length){g.endPlayerTurn();await sleep(20);continue}
let best=null
for(let a of ps){
for(let [key,cost] of g.reach(a)){if(a.pc&&cost>0)continue;let [x,y]=key.split(',').map(Number),here={x,y},ds=Math.min(...es.map(e=>dist(here,e))),boss=es.find(e=>e.leader),ts=g.targetsFrom(a,x,y)
for(let e of [...ts,null]){
let dm=e?g.damage(a,e,e.x,e.y,x,y):0
let score=e?100+dm+(e.leader?120:0)+(dm>=e.hp?40:0)-cost*.5: -ds*2-dist(here,boss||es[0])-cost*.12
if(g.BATTLE.id==='jm_malgal'&&((S.turn===1&&y<8)||(S.turn===2&&y<7)))continue;if(a.pc||a.leader)score-=es.filter(v=>dist(v,here)<=2).length*6
if(g.BATTLE.id==="jm_malgal"&&S.turn>=2&&!S.fired.has('meet16_0')&&['jm','sso'].includes(a.id)){
let friend=S.units.find(u=>u.id===(a.id==='jm'?'sso':'jm'))
score+=500-120*dist(here,friend)}
if(g.BATTLE.id==='jm_malgal'&&boss&&a.id==='jm'&&turn>=3&&!S.fired.has('trg0'))score=1000-60*dist(here,boss)
if(g.BATTLE.id==='jm_malgal'&&e?.leader&&!S.fired.has('trg0'))continue
if(g.BATTLE.id==='jm_biryu'&&!a.pc){
let gate=window.route87
if(['oi','mr'].includes(a.id)&&a.y>=5){score+=160-35*dist(here,{x:gate,y:4});if(y<7&&Math.abs(x-gate)>2)continue}
if(a.y>=5&&a.id==='jm'&&!e)score-=6*dist(here,{x:gate,y:6});if(a.y<=4&&!e)score-=8*dist(here,{x:7,y:1})
}if(g.BATTLE.id==='jm_haeng'&&g.wall85()&&e?.guard85)score+=550;if(g.BATTLE.id==='jm_haeng'&&a.id==='bbn'&&boss)score+=450-65*dist(here,boss);if(g.BATTLE.id==='jm_haeng'&&a.id==='jm'&&y<5)continue;if(!best||best.score<score)best={a,x,y,e,score}
}}}
if(!best){g.endPlayerTurn();await sleep(40);continue}
let {a,x,y,e}=best
g.onCell(a.x,a.y)
if(S.sel!==a)throw Error('select '+a.id+' '+S.mode)
if(x!==a.x||y!==a.y)g.onCell(x,y)
if(e&&S.targets.includes(e))g.onCell(e.x,e.y);else g.waitSel()
await sleep(fast?3:38)
}
clearInterval(timer)
return {turn,step,over:S.over,phase:S.phase,log,scenes,fired:[...S.fired],last:S.log?.slice(-4),result:document.querySelector('#result')?.innerText}
},{seed,mode})
console.log(result.turn,result.over,result.fired.map(x=>typeof x==="string"?x:x.turn||x.dead),result.scenes.length,result.result?.slice(0,60));fs.writeFileSync('work/run'+process.argv[5]+v+mode+seed+'-'+round+'.json',JSON.stringify(result,null,2))

if(!result.result?.includes('승리'))break
await p.screenshot({path:'outputs/Win88-'+process.argv[5]+'-'+round+'.png'})
console.log(await p.evaluate(()=>{let g=__g,u=g.S.units.find(v=>v.id==='jm');return [g.BATTLE.id,u.lv,u.xp,g.effSt(u),Object.keys(g.GAME.cleared)]}))
if(round===2){console.log('route',process.argv[5],JSON.stringify(result.log.map(v=>v[1])),await p.evaluate(()=>[__g.S.units.find(v=>v.id==='syg').wave87,__g.S.flags86]));if(process.argv[6]==='short')break}
await p.click('#rNext',{timeout:4000});await p.click('#tabs56 button:nth-child(5)')
for(let i=1;i<=4;i++){
await p.click('.list58 button:nth-child('+i+')');let b=p.locator('.vault58 article button').first();if(await b.count()&&await b.innerText()==='장착')await b.click()
}
console.log(await p.evaluate(()=>[__g.BATTLE.id,__g.set59(),__g.GAME.vault58.on.slice(0,4)]))
if(round===4)for(let i=1;i<=4;i++){
await p.click('.list58 button:nth-child('+i+')')
for(let j=0;j<3;j++){let bt=p.locator('.vault58 article button').last();if(!(await bt.innerText()).includes('강화')||await bt.isDisabled())break;await bt.click()}}
await p.mouse.move(0,0);await p.screenshot({path:'outputs/Actual88-'+round+'.png'})
if(round===4){await p.click('#tabs56 button:last-child');await p.screenshot({path:'outputs/Growth83.png'});await p.click('#body56 article:last-child button');await p.click('#skip72');await p.click('#go72');console.log('max',await p.evaluate(()=>[__g.GAME.vault58.lv.slice(0,4),__g.set59()])) ;await p.mouse.move(0,0);await p.screenshot({path:'outputs/King83.png'});await p.click('#save56');await p.reload();await p.waitForSelector('#fort56');console.log('reload',await p.evaluate(()=>__g.GAME.king60));await p.locator(".actor57").first().click();await p.waitForTimeout(400);await p.screenshot({path:'outputs/Camp83.png'});console.log(await p.locator('.pf57 img').evaluate(x=>x.naturalWidth));await p.click('#go56');await p.click('#brGo');console.log(await p.evaluate(()=>{let g=__g,u=g.S.units.find(x=>x.id==='jm');return [g.BATTLE.id,g.clsOf(u).n,u.def,u.mov]}));await p.waitForTimeout(500);console.log(await p.locator('.unit34_jm').count());await p.screenshot({path:'outputs/Next83.png'})}
if(round===2){await p.click('#save56');await p.reload();await p.waitForSelector('#fort56');console.log('save',await p.evaluate(()=>__g.GAME.cleared.jm_biryu))}
if(round<4){await p.click('#go56');await p.click('#brGo');await p.waitForTimeout(200)}
}
}finally{await b.close()}})()


