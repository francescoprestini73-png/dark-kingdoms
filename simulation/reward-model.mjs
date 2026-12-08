// K20.01 — isolated reward-model harness, not the live combat engine.
export const xpNeed=l=>Math.round((10000*l-4500)*(l<10?.35:l<25?.5:l<50?.65:l<100?.8:l<200?.9:1));
export const xpMultiplier=l=>l<=51?8-.08*Math.max(0,l-1):l<=101?4-.04*(l-51):1+Math.max(0,Math.min(1,(201-l)/100));
export function rng(seed=1){let x=seed>>>0;return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}}
export function simulate({seed=1,target=10,zone=0,enemyLevel=1,maxKills=1000000}={}){
if(!Number.isInteger(target)||target<2||target>200||!Number.isInteger(zone)||zone<0||zone>99||!Number.isInteger(enemyLevel)||enemyLevel<1||!Number.isSafeInteger(maxKills)||maxKills<1)throw Error('Invalid scenario');
const random=rng(seed),s={level:1,xp:0,gold:0,tokens:0,kills:0,lootRolls:0},milestones=[];
while(s.level<target&&s.kills<maxKills){const l=s.level,f=1+Math.min(5,Math.floor(s.kills/100)*.1);s.kills++;s.gold+=Math.round((10+zone*8)*f);if(random()<(l<10?.05:l<25?.03:l<50?.02:.01))s.tokens+=enemyLevel;if(random()<.25)s.lootRolls++;s.xp+=Math.round((25+zone*15)*f*xpMultiplier(l));while(s.level<target&&s.xp>=xpNeed(s.level)){s.xp-=xpNeed(s.level);s.level++;milestones.push({...s})}}
return {model:'reward-only; one monster type; every attempt wins; no combat, equipment or time',seed,target,zone,enemyLevel,reached:s.level===target,...s,milestones}}
