// K18.43: standalone XP-only scenario model, no save access.
const zoneLevel=i=>i===17?50:i===34?100:i>17?50+(i-17)*3:1+i*3;
function heroXpNeed(l=s.lv){return 10000*l-4500}
function combatXpMultiplier(l){if(l<=51)return 4-.03*Math.max(0,l-1);if(l<=101)return 2.5-.01*(l-51);return 1+Math.max(0,Math.min(1,(201-l)/100))}
function simulate(bossShare=0,zoneCount=35){
 let level=1,xp=0,kills=0,gold=0,tokens=0,counts={},rows=[];
 while(level<200){
  let z=0;for(let i=0;i<zoneCount;i++)if(zoneLevel(i)<=level)z=i;
  let boss=Math.floor((kills+1)*bossShare)>Math.floor(kills*bossShare),idx=boss?3:kills%3,key=z+':'+idx;
  let count=counts[key]||0,enemyLevel=1+Math.min(boss?199:40,Math.floor(count/(boss?10:100))),factor=(9+enemyLevel)/10,m=combatXpMultiplier(level);
  xp+=Math.round((25+z*15)*factor*m)+(boss?Math.round(100*factor*m):0);
  gold+=Math.round((10+z*8)*factor);tokens+=enemyLevel*.01;counts[key]=count+1;kills++;
  while(level<200&&xp>=heroXpNeed(level)){xp-=heroXpNeed(level);level++;if([10,25,50,100,150,200].includes(level))rows.push({level,kills,gold,expectedTokens:Math.round(tokens)});}
 }
 return rows;
}
for(const share of [0,.1,.25])console.log(JSON.stringify({bossShare:share,rows:simulate(share)}));
