# K20.01 — simulation foundation
Run with Node.js: `node --input-type=module -e "import {simulate} from './simulation/reward-model.mjs'; console.log(JSON.stringify(simulate(),null,2))"`

This isolated model never accesses localStorage or the live hero. It models rewards only, assuming every encounter is won, a fixed zone and one monster type. It does not model combat, time, drops as equipment, professions or expansions. Results are not a full gameplay balance test. Next: extract actual combat rules and add regression tests.
