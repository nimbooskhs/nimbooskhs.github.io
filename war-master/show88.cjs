;(async()=>{let b=await require('playwright').chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});try{let p=await b.newPage({viewport:{width:1120,height:900}});p.on('pageerror',e=>console.log(e.message));await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Malgal88.html')).href);let snap=n=>p.screenshot({path:'outputs/'+n+'88.png'})

let run=f=>p.evaluate(f)
console.log(await run(()=>{let g=__g;g.loadBattle('jm_biryu');window.get=id=>g.S.units.find(v=>v.id===id)
let a=get('syg'),t=get('oi');t.x=2;t.y=6;get('mr').x=2;get('mr').y=5;g.render();return [a.mp,a.int,g.spellTargets(a,g.riverShot87).map(v=>v.id),g.S.units.filter(v=>v.fac==='bir').map(v=>v.cls)]}))
await p.waitForTimeout(490);await snap("Field");await p.setViewportSize({width:430,height:932});await p.waitForTimeout(400);await snap("Risk")
await run(()=>{let g=__g;g.wave87(get('syg'),get('oi'))});await p.waitForTimeout(390);await snap("Wave")
await p.setViewportSize({width:430,height:932});await p.waitForTimeout(1600);await snap("Mobile")
await run(()=>{__g.draw87(get('syg'),get('oi'),false,true)});await p.waitForTimeout(720);await snap('Crit');await p.waitForTimeout(2000)
console.log(await run(()=>{let g=__g,a=get('syg'),v=get('oi'),hp=v.hp;g.applySpell(a,g.riverShot87,v);let test=[hp-v.hp,g.spellTargets(a,g.riverShot87).length];g.GAME.cleared.jm_biryu=true;g.loadBattle('jm_okjeo');let ally=get('syg');g.select(ally);document.getElementById("gear88").click();return [test,ally.name,ally.team,ally.party,ally.mp,g.spellsOf(ally).map(v=>v.n),g.S.units.filter(v=>v.x===ally.x&&v.y===ally.y).length]}))
await p.waitForTimeout(530);await snap('Ally')
await require('sharp')('outputs/Field88.png').resize(620).toFile('work/Field88.png')
}finally{await b.close()}})()

