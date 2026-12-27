const ROOT=require('path').resolve(__dirname,'..');
const fs=require('fs');
const src=fs.readFileSync(ROOT+'/src/data.js','utf8')+fs.readFileSync(ROOT+'/src/gsk_data.js','utf8')+fs.readFileSync(ROOT+'/src/gsk2_data.js','utf8')+fs.readFileSync(ROOT+'/src/bae_data.js','utf8')+fs.readFileSync(ROOT+'/src/bgsk_data.js','utf8')+fs.readFileSync(ROOT+'/src/sil_data.js','utf8')+fs.readFileSync(ROOT+'/src/ssil_data.js','utf8')+fs.readFileSync(ROOT+'/src/tot_data.js','utf8')+fs.readFileSync(ROOT+'/src/jh_data.js','utf8')+fs.readFileSync(ROOT+'/src/ch_data.js','utf8')+fs.readFileSync(ROOT+'/src/qin_data.js','utf8')+fs.readFileSync(ROOT+'/src/zg_data.js','utf8')+fs.readFileSync(ROOT+'/src/cq_data.js','utf8')+fs.readFileSync(ROOT+'/src/old_data.js','utf8')+fs.readFileSync(ROOT+'/src/story.js','utf8')+fs.readFileSync(ROOT+'/src/gsk_story.js','utf8')+fs.readFileSync(ROOT+'/src/gsk2_story.js','utf8')+fs.readFileSync(ROOT+'/src/bae_story.js','utf8')+fs.readFileSync(ROOT+'/src/bgsk_story.js','utf8')+fs.readFileSync(ROOT+'/src/sil_story.js','utf8')+fs.readFileSync(ROOT+'/src/ssil_story.js','utf8')+fs.readFileSync(ROOT+'/src/tot_story.js','utf8')+fs.readFileSync(ROOT+'/src/jh_story.js','utf8')+fs.readFileSync(ROOT+'/src/ch_story.js','utf8')+fs.readFileSync(ROOT+'/src/sam_story.js','utf8')+fs.readFileSync(ROOT+'/src/qin_story.js','utf8')+fs.readFileSync(ROOT+'/src/zg_story.js','utf8')+fs.readFileSync(ROOT+'/src/cq_story.js','utf8')+fs.readFileSync(ROOT+'/src/old_story.js','utf8');
eval(src+';globalThis.X={BATTLES,STORY,H,NATIONS,NATION_STORY}');
const {BATTLES,STORY,H,NATIONS,NATION_STORY}=X;
let bad=0;const chk=(c,m)=>{if(!c){console.log('BAD',m);bad++}};
const FULL=fs.readdirSync(ROOT+'/assets/units').length>100; // 배포판에는 원본 SVG가 없음 → 파일 검사는 원본이 있을 때만
const files=new Set(fs.readdirSync(ROOT+'/assets/units'));
const ports=new Set(fs.readdirSync(ROOT+'/assets/portraits'));
for(const b of Object.values(BATTLES)){
  const st=STORY[b.id];chk(st,'no story '+b.id);
  const ids=new Set(b.units.map(u=>u.id));
  for(const u of b.units){
    const f=`${u.cls==='nav'?'ship':u.cls}-${u.sprite||u.fac}.svg`;chk(!FULL||files.has(f),'sprite '+f+' '+b.id+' '+u.name);
    if(H[u.id])chk(!FULL||ports.has(u.id+'.svg'),'portrait '+u.id);
  }
  const lines=[...(st.pre||[]),...(st.win||[]),...(st.lose||[]),...(st.events||[]).flatMap(e=>e.lines)];
  for(const l of lines){chk(l.t,'empty line '+b.id);if(l.w&&l.w!=='pc')chk(H[l.w],'hero '+l.w+' '+b.id);}
  for(const e of st.events||[]){if(e.dead)chk(ids.has(e.dead),'dead id '+e.dead+' '+b.id);if(e.spawn)chk(b.units.some(u=>u.at===e.spawn),'spawn '+e.spawn+' '+b.id);}
  chk(b.goalWin&&b.goalLose,'goal '+b.id);chk(st.intro&&st.summary&&st.history,'text '+b.id);
  for(const u of b.units)chk(u.x>=0&&u.x<b.map[0].length&&u.y>=0&&u.y<b.map.length,'range '+u.name);
}
for(const n of NATIONS){chk(n.battles.every(id=>BATTLES[id]),'nation '+n.id);chk(!NATION_STORY[n.id].flow||NATION_STORY[n.id].flow.length===2,'flow '+n.id)}
console.log('bad',bad);
