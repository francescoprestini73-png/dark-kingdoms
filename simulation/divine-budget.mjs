// K20.07 dimension first-clear budget only; excludes myth boss rewards and replay.
export function audit(){let rows=[];for(let g=1;g<=10;g++){let relic=6*(10*g)*(10*g+1)/2,ess=100*g*(g+1)/2,asc=500*g*(g+1)/2;rows.push({g,relic,ess,fragments:relic+asc,balance:63000-relic-asc,essBalance:4200-ess})}return rows}
