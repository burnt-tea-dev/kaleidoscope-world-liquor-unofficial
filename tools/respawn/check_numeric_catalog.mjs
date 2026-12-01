/** Necessary catalog/key and source-counterexample checks; no runtime/client claim. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadRespawnCatalog,javaBlockView,UnknownRespawnFact} from '../../runtime/BP/scripts/respawn-blocks.js';
const source=JSON.parse(fs.readFileSync(new URL('../../data/java-parity/minecraft-1.21.1/vanilla-shape-catalog.json',import.meta.url),'utf8'));
const {flag_bits:flags,shapes,fluids}=source;
await loadRespawnCatalog();
let checked=0;
for(const [blockId,block] of Object.entries(source.blocks)){
 const names=Object.keys(block.properties).sort(),category=block.dynamic_shape?source.dynamic_states:source.static_states;
 let count=0;
 function enumerate(at,properties){
  if(at===names.length){const suffix=names.map(name=>name+'='+properties[name]).join(',');
   const key=suffix?blockId+'['+suffix+']':blockId,row=category[key];assert(row,'missing '+key);assert.equal(!!(row[1]&flags.dynamic_shape),block.dynamic_shape);assert(row[0]>=0&&row[0]<shapes.length);assert(row[2]>=0&&row[2]<fluids.length);
   const view=javaBlockView({location:{x:0,y:0,z:0}},{id:blockId,properties});
   for(const name of names)assert.equal(view.property(name),properties[name],key+' '+name);
   for(const [name,bit] of Object.entries(flags))assert.equal(view.flag(name),!!(row[1]&bit),key+' '+name);
   assert.equal(view.nonemptyFluid(),!fluids[row[2]].empty,key);
   if(!block.dynamic_shape||blockId==='minecraft:scaffolding')assert.deepEqual(view.collisionBoxes(),shapes[row[0]],key);
   else if(blockId==='minecraft:powder_snow')assert.deepEqual(view.collisionBoxes(),[],key);
   else assert.throws(()=>view.collisionBoxes(),UnknownRespawnFact,key);
   count++;return;}
  const name=names[at];for(const value of block.properties[name])enumerate(at+1,{...properties,[name]:value});
 }
 enumerate(0,{});assert.equal(count,block.state_count);assert(category[block.default_key]);checked+=count;
}
assert.equal(checked,source.scope.states);
assert.equal(Object.keys(source.static_states).length+Object.keys(source.dynamic_states).length,checked);
assert.equal(source.errors.length,0);
console.log(JSON.stringify({blocks:Object.keys(source.blocks).length,runtimeStatesCompared:checked}));
