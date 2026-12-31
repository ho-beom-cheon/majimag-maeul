/* 단계0 세이브 스냅샷 대조 (그늘이 직접): 배포 전후 세이브의
   건물 좌표·꾸미기·사냥터 배치·환생/전직·재화가 같은지 수치 대조.
   사용: node tools/snapshot-check.js before.json after.json */
const fs=require('fs');
const [a,b]=process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f,'utf8')));
let bad=0;
function cmp(name,x,y){const sx=JSON.stringify(x),sy=JSON.stringify(y);
 if(sx!==sy){bad++;console.log('DIFF',name,'\n before',sx,'\n after ',sy)}
 else console.log('ok',name)}
cmp('currency',a.currency,b.currency);
cmp('placed',a.placed,b.placed);
cmp('placedDecor',a.placedDecor,b.placedDecor);
cmp('globalDiff',a.globalDiff,b.globalDiff);
const pick=s=>Object.fromEntries(Object.entries(s.residents||{}).map(
 ([k,v])=>[k,{assign:v.assign,rebirth:v.rebirth,stage:v.stage,
  branch:v.branch,branch2:v.branch2,branch3:v.branch3}]));
cmp('residents.assign/rebirth/stage',pick(a),pick(b));
console.log(bad?`FAIL ${bad}건`:'PASS 전부 동일');
process.exit(bad?1:0);
