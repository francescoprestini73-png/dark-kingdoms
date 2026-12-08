// K20.05 eligible victories, ordinary Tier only, no time or combat model.
export function simulate(seed){let x=seed>>>0;const r=()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296};let c=Array(8).fill(0),n=0;while(c.some(v=>v<32)&&n<100000){n++;if(r()<.1){let own=r()<.75;if(!own)own=Math.floor(r()*4)===0;let slot=Math.floor(r()*8);if(own)c[slot]++}}return n}
export const fusionGold=(base,stars=5)=>stars*2**(stars-1)*base;
