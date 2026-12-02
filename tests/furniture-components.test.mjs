import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import test from 'node:test';
import {NS,registerFurniture} from '../runtime/BP/scripts/furniture.js';

test('exported furniture binds tick callbacks only where the block ticks',()=>{
 const registered=new Map();
 registerFurniture({blockComponentRegistry:{
  registerCustomComponent:(id,callbacks)=>registered.set(id,callbacks),
 }});

 const blocks=new URL('../runtime/BP/blocks/',import.meta.url);
 const missingTick=new Set();
 const missingStoolEvents=new Set();
 for(const file of readdirSync(blocks).filter(name=>name.endsWith('.json'))){
  const block=JSON.parse(readFileSync(new URL(file,blocks),'utf8'))['minecraft:block'];
  const id=block.description.identifier;
  const isStool=id.startsWith(NS+':bar_stool_');
  const base=block.components??{};
  for(const components of [base,...(block.permutations??[]).map(p=>({...base,...p.components}))]){
   const callbacks=Object.keys(components).flatMap(name=>Object.keys(registered.get(name)??{}));
   if(callbacks.includes('onTick')&&!('minecraft:tick' in components))missingTick.add(id);
   if(isStool&&(!['beforeOnPlayerPlace','onPlace','onPlayerInteract','onBreak'].every(event=>callbacks.includes(event))
     ||callbacks.includes('onTick')||'minecraft:tick' in components))missingStoolEvents.add(id);
  }
 }
 assert.deepEqual([...missingTick],[],'onTick requires minecraft:tick');
 assert.deepEqual([...missingStoolEvents],[],'bar stools need placement, interaction and break events without ticking');
});
