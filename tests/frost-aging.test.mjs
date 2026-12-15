import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {FROST,FrostAgingScheduler,frostBlock,frostDelay,queueFrostedIce,setFrostAgingScheduler} from '../runtime/BP/scripts/frost-aging.js';
import {freezeWater} from '../runtime/BP/scripts/frost-water.js';
const loc=(x=0,y=80,z=0)=>({x,y,z});
function fixture(){
 const cells=new Map(),properties=new Map(),queries=[],writes=[];let loaded=true;
 const id=p=>`${p.x},${p.y},${p.z}`;
 function block(p){const k=id(p);if(!cells.has(k))cells.set(k,{typeId:'minecraft:air',age:0,light:15});const row=cells.get(k);return {get typeId(){return row.typeId;},permutation:{getState:()=>row.age,withState:(name,value)=>({age:value})},getLightLevel(){queries.push('light');return row.light;},setType(v){row.typeId=v;},setPermutation(v){row.age=v.age;}};}
 const dimension={id:'minecraft:overworld',getBlock(p){if(!loaded)throw Error('unloaded');queries.push(id(p));return block(p);}};
 const world={getDynamicProperty:k=>properties.get(k),getDynamicPropertyIds:()=>[...properties.keys()],setDynamicProperty(k,v){writes.push(k);if(v===undefined)properties.delete(k);else properties.set(k,v);},getDimension:()=>dimension};
 const ice=(p,age=0,light=15)=>cells.set(id(p),{typeId:FROST,age,light});
 return {world,dimension,cells,properties,queries,writes,block,ice,setLoaded:v=>{loaded=v;}};
}
test('source nextInt delay endpoints',()=>{
 assert.equal(frostDelay(()=>0,60,120),60);assert.equal(frostDelay(()=>1-Number.EPSILON,60,120),120);
 assert.equal(frostDelay(()=>0,20,40),20);assert.equal(frostDelay(()=>1-Number.EPSILON,20,40),40);
});
test('original first queue wins, then three ages and melt at real source delays',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc());s.place(f.dimension,loc());s.schedule(f.dimension.id,loc(),1);s.flush();
 for(let i=0;i<59;i++)s.tick();assert.equal(f.block(loc()).permutation.getState('age'),0);
 s.tick();assert.equal(f.block(loc()).permutation.getState('age'),1);
 for(let i=0;i<20;i++)s.tick();assert.equal(f.block(loc()).permutation.getState('age'),2);
 for(let i=0;i<20;i++)s.tick();assert.equal(f.block(loc()).permutation.getState('age'),3);
 for(let i=0;i<20;i++)s.tick();assert.equal(f.block(loc()).typeId,'minecraft:water');assert.equal(s.rows.size,0);
 assert.equal(f.properties.size,2);
});
test('production Frost Walker scans once after ice melts while the player stands still',()=>{
 const f=fixture(),ice=loc(1),getBlock=f.dimension.getBlock;
 f.ice(ice,3);
 f.dimension.getBlock=p=>{
  const block=getBlock(p);
  if(block.typeId==='minecraft:air')return {...block,isAir:true};
  if(block.typeId==='minecraft:water')return {...block,permutation:{getState:()=>0}};
  return block;
 };
 const actor={id:'stationary',typeId:'minecraft:player',location:{x:.5,y:81,z:.5},dimension:f.dimension,isOnGround:true};
 const scans=[],signal={subscribe(){}};
 const afterEvents=new Proxy({}, {get:()=>signal});
 const system={currentTick:0,afterEvents,runInterval(){}};
 const source=fs.readFileSync(new URL('../runtime/BP/scripts/effects.js',import.meta.url),'utf8')
  .replace(/^import .*;\n/gm,'').replaceAll('export ','');
 const context=vm.createContext({
  world:{...f.world,beforeEvents:{entityHurt:signal},afterEvents},system,
  FrostAgingScheduler:class extends FrostAgingScheduler {
   constructor(world,options){super(world,{...options,random:()=>0});}
  },
  setFrostAgingScheduler,JavaKillCredit:class{prune(){}},AcceptedHurtFeedback:class{},CriticalFeedback:class{},
  installJavaRespawn(){},createBeheading(){},installDeathDrops(){},
  getTavernEffectEntities:()=>[actor],readTavernEffects:()=>({frost_walker:{amplifier:0}}),
  freezeWater(player,amplifier){scans.push(system.currentTick);return freezeWater(player,amplifier);}
 });
 vm.runInContext(source,context);
 vm.runInContext('installEffects()',context);
 const tick=vm.runInContext('tick',context);
 try{
  queueFrostedIce(f.dimension,ice);
  for(let i=1;i<=60;i++){system.currentTick=i;tick();}
  assert.equal(f.block(ice).typeId,'minecraft:water');
  assert.deepEqual(scans,[1]);
  system.currentTick=61;tick();
  assert.equal(f.block(ice).typeId,FROST);
  system.currentTick=62;tick();
  assert.deepEqual(scans,[1,61]);
 }finally{setFrostAgingScheduler(undefined);}
});
test('darkness reschedules and only queue changes or the heartbeat checkpoint the clock',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});
 f.ice(loc(),0,4);s.place(f.dimension,loc());s.flush();
 for(let i=0;i<59;i++)s.tick();
 assert.equal(f.writes.filter(key=>key==='kwl:frost_clock').length,0);
 s.tick();
 assert.equal(f.properties.get('kwl:frost_clock'),60);
 for(let i=0;i<19;i++)s.tick();
 const restored=new FrostAgingScheduler(f.world,{random:()=>0});
 assert.equal(restored.clock,60);
 assert.equal(f.block(loc()).permutation.getState('age'),0);
 assert.equal(restored.rows.size,1);

 const paused=fixture(),scheduler=new FrostAgingScheduler(paused.world,{random:()=>0});
 paused.ice(loc());scheduler.place(paused.dimension,loc());scheduler.flush();paused.setLoaded(false);
 for(let i=0;i<100;i++)scheduler.tick();
 assert.equal(paused.properties.get('kwl:frost_clock'),1);
 scheduler.tick();
 assert.equal(paused.properties.get('kwl:frost_clock'),101);
});
test('unloaded work preserves remaining delay rather than aging or being forgotten',()=>{
 const f=fixture();f.ice(loc());let s=new FrostAgingScheduler(f.world,{random:()=>0});s.place(f.dimension,loc());s.flush();for(let i=0;i<30;i++)s.tick();f.setLoaded(false);for(let i=0;i<200;i++)s.tick();s=new FrostAgingScheduler(f.world,{random:()=>0});f.setLoaded(true);s.tick();for(let i=0;i<29;i++)s.tick();assert.equal(f.block(loc()).permutation.getState('age'),0);s.tick();assert.equal(f.block(loc()).permutation.getState('age'),1);
});
test('removing tracked ice notifies adjacent ice and refuses to replace a foreign solid block',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});for(let x=0;x<3;x++)f.ice(loc(x));for(let x=0;x<3;x++)s.place(f.dimension,loc(x));f.block(loc(1)).setType('minecraft:stone');s.removed(f.dimension,loc(1));assert.equal(f.block(loc()).typeId,'minecraft:water');assert.equal(f.block(loc(2)).typeId,'minecraft:water');assert.equal(f.block(loc(1)).typeId,'minecraft:stone');assert.equal(s.rows.size,0);
});
test('foreign adjacent vanilla ice is watched without owning or scheduling it until the original branch mutates it',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc());f.ice(loc(1));s.place(f.dimension,loc());assert.equal(s.rows.size,1);assert.equal(s.watched.size,1);f.block(loc(1)).setType('minecraft:air');s.tick();assert.equal(f.block(loc()).typeId,'minecraft:water');
});
test('source short circuit skips brightness and aging when chance and neighbors both reject',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>.9});f.ice(loc());for(const p of [loc(1),loc(-1),loc(0,79),loc(0,81)])f.ice(p);s.place(f.dimension,loc());f.queries.length=0;for(let i=0;i<114;i++)s.tick();assert.ok(!f.queries.includes('light'));assert.equal(f.block(loc()).permutation.getState('age'),0);
});
test('production source-water placement enrolls exactly one queue per converted cell',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const p=loc(x,80,z);f.cells.set(`${p.x},${p.y},${p.z}`,{typeId:'minecraft:water',age:0,light:15});}
 const get=f.dimension.getBlock;f.dimension.getBlock=p=>{const b=get(p);return {get typeId(){return b.typeId;},get isAir(){return b.typeId==='minecraft:air';},permutation:{getState:()=>0},setType:v=>b.setType(v)};};setFrostAgingScheduler(s);
 try{assert.equal(freezeWater({dimension:f.dimension,isOnGround:true,location:{x:.5,y:81,z:.5}},0),29);assert.equal(s.rows.size,29);assert.ok(f.properties.size>0);}finally{setFrostAgingScheduler(undefined);}
});

test('orphan foreign watchers retire after the last managed neighbor is gone',()=>{const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc());f.ice(loc(1));s.place(f.dimension,loc());f.block(loc()).setType('minecraft:stone');s.tick();assert.equal(s.rows.size,0);assert.equal(s.watched.size,0);});
test('equal-time source order survives section serialization and negative coordinates',()=>{
 const f=fixture();let s=new FrostAgingScheduler(f.world,{random:()=>0});
 const points=[loc(8),loc(-8),loc(2)];for(const p of points){f.ice(p);s.place(f.dimension,p);}s.flush();
 s=new FrostAgingScheduler(f.world,{random:()=>0});const order=[];s.scheduled=(row)=>order.push(row.p.x);
 for(let i=0;i<60;i++)s.tick();assert.deepEqual(order,[8,-8,2]);
});
test('an unavailable melt follow-up keeps the central ice and its pending request',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc(),3);s.place(f.dimension,loc());s.flush();const original=f.dimension.getBlock;
 f.dimension.getBlock=p=>p.x===1?undefined:original(p);for(let i=0;i<60;i++)s.tick();assert.equal(f.block(loc()).typeId,FROST);assert.equal(s.rows.size,1);
 f.dimension.getBlock=original;s.tick();assert.equal(f.block(loc()).typeId,'minecraft:water');
});
test('source air above the native height boundary permits valid top-level water without querying outside',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.dimension.heightRange={min:-64,max:320};const original=f.dimension.getBlock;
 for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)f.cells.set(`${x},319,${z}`,{typeId:'minecraft:water',age:0,light:15});
 f.dimension.getBlock=p=>{assert.ok(p.y<320);const b=original(p);return {get typeId(){return b.typeId;},get isAir(){return b.typeId==='minecraft:air';},permutation:{getState:()=>0},setType:v=>b.setType(v)};};setFrostAgingScheduler(s);
 try{assert.equal(freezeWater({dimension:f.dimension,isOnGround:true,location:{x:.5,y:320,z:.5}},0),29);}finally{setFrostAgingScheduler(undefined);}
});

// Java 1.21.1 FrostedIceBlock behaviour (data/java-frost-aging-source.json):
// age when (nextInt(3)==0 || fewerNeighboursThan(4)) && brightness > 11-age-lightBlock(1);
// neighborChanged melts when fewerNeighboursThan(2); Direction order DOWN,UP,NORTH,SOUTH,WEST,EAST.
const sequence=(...values)=>{const queue=[...values];return ()=>queue.length?queue.shift():0;};
const ageAfterFirstDue=(f,s)=>{for(let i=0;i<60;i++)s.tick();return f.block(loc()).permutation.getState('age');};
test('neighbour lookup follows the source direction order and real offsets',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world);const p={x:4,y:70,z:-9};
 const all=[{x:4,y:69,z:-9},{x:4,y:71,z:-9},{x:4,y:70,z:-10},{x:4,y:70,z:-8},{x:3,y:70,z:-9},{x:5,y:70,z:-9}];
 for(const q of all)f.ice(q);
 assert.deepEqual(s.neighbors({dimension:f.dimension.id,p}).map(row=>row.p),all);
 f.cells.clear();f.ice({x:4,y:69,z:-9});
 assert.deepEqual(s.neighbors({dimension:f.dimension.id,p}).map(row=>row.p),[{x:4,y:69,z:-9}]);
});
test('a failed one-in-three draw still ages with fewer than four frosted neighbours, not with four',()=>{
 for(const [count,expected] of [[3,1],[4,0]]){
  const f=fixture(),s=new FrostAgingScheduler(f.world,{random:sequence(0,.5)});f.ice(loc());
  for(const p of [loc(1),loc(-1),loc(0,80,1),loc(0,80,-1)].slice(0,count))f.ice(p);
  s.place(f.dimension,loc());assert.equal(ageAfterFirstDue(f,s),expected,count+' neighbours');
 }
});
test('a successful one-in-three draw ages even with four or more frosted neighbours',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc());
 for(const p of [loc(1),loc(-1),loc(0,80,1),loc(0,80,-1)])f.ice(p);
 s.place(f.dimension,loc());assert.equal(ageAfterFirstDue(f,s),1);
});
test('brightness must exceed 11 minus age minus the frosted-ice light block',()=>{
 for(const [age,light,expected] of [[0,10,0],[0,11,1],[2,8,2],[2,9,3]]){
  const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc(),age,light);
  s.place(f.dimension,loc());assert.equal(ageAfterFirstDue(f,s),expected,`age ${age} light ${light}`);
 }
});
test('only the final age needs every follow-up neighbour to be available',()=>{
 const young=fixture(),s=new FrostAgingScheduler(young.world,{random:()=>0});young.ice(loc());const original=young.dimension.getBlock;
 young.dimension.getBlock=p=>p.x===1?undefined:original(p);s.place(young.dimension,loc());
 assert.equal(ageAfterFirstDue(young,s),1);assert.equal(s.rows.size,1);
 const dark=fixture(),d=new FrostAgingScheduler(dark.world,{random:()=>0});dark.ice(loc(),3,0);const get=dark.dimension.getBlock;
 dark.dimension.getBlock=p=>p.x===1?undefined:get(p);d.place(dark.dimension,loc());
 for(let i=0;i<60;i++)d.tick();
 assert.equal(dark.block(loc()).permutation.getState('age'),3);assert.equal([...d.rows.values()][0].due,d.clock+20);
});
test('neighbour updates melt frosted ice with fewer than two frosted neighbours only',()=>{
 for(const [others,expected] of [[[loc(2),loc(1,81)],FROST],[[loc(2)],'minecraft:water']]){
  const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc());f.ice(loc(1));for(const p of others)f.ice(p);
  s.place(f.dimension,loc());f.block(loc()).setType('minecraft:stone');s.removed(f.dimension,loc());
  assert.equal(f.block(loc(1)).typeId,expected,others.length+' remaining neighbours');
 }
});
test('a final melt ages surviving neighbours and gives them their own follow-up tick',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(loc(),3);f.ice(loc(1));f.ice(loc(2));f.ice(loc(1,81));
 s.place(f.dimension,loc());for(let i=0;i<60;i++)s.tick();
 assert.equal(f.block(loc()).typeId,'minecraft:water');assert.equal(f.block(loc(1)).typeId,FROST);assert.equal(f.block(loc(1)).permutation.getState('age'),1);
 assert.deepEqual([...s.rows.values()].map(row=>[row.p,row.due]),[[loc(1),s.clock+20]]);
});
test('positions outside the native height range read as air without touching the dimension',()=>{
 const f=fixture();f.dimension.heightRange={min:-64,max:320};
 for(const [y,inside] of [[-65,false],[-64,true],[319,true],[320,false]]){
  f.queries.length=0;const block=frostBlock(f.dimension,loc(0,y));
  assert.equal(f.queries.length,inside?1:0,'y '+y);
  if(!inside){assert.equal(block.typeId,'minecraft:air');assert.equal(block.isAir,true);}
 }
});
test('paused work in a confirmed unloaded chunk skips block reads inside the height range and resumes with its remaining delay',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});let chunkLoaded=true,reads=0;const get=f.dimension.getBlock;
 f.dimension.getBlock=p=>{reads++;return get(p);};f.dimension.isChunkLoaded=()=>chunkLoaded;
 f.ice(loc());s.place(f.dimension,loc());for(let i=0;i<30;i++)s.tick();
 f.setLoaded(false);chunkLoaded=false;s.tick();assert.equal([...s.rows.values()][0].paused,30);
 for(const range of [undefined,{min:80,max:320}]){f.dimension.heightRange=range;reads=0;for(let i=0;i<50;i++)s.tick();assert.equal(reads,0);}
 f.dimension.heightRange={min:-64,max:80};s.tick();assert.equal(s.rows.size,0,'a row above the height range is no longer frosted ice');
 const g=fixture(),t=new FrostAgingScheduler(g.world,{random:()=>0});let loaded=true;g.dimension.isChunkLoaded=()=>loaded;
 g.ice(loc());t.place(g.dimension,loc());for(let i=0;i<30;i++)t.tick();g.setLoaded(false);loaded=false;for(let i=0;i<200;i++)t.tick();
 g.setLoaded(true);loaded=true;t.tick();for(let i=0;i<29;i++)t.tick();assert.equal(g.block(loc()).permutation.getState('age'),0);t.tick();assert.equal(g.block(loc()).permutation.getState('age'),1);
});
test('queue shards use the saved key and payload format and decode back to the same rows',()=>{
 const f=fixture(),p={x:-177,y:226,z:-163};let s=new FrostAgingScheduler(f.world,{random:()=>0});f.ice(p);s.place(f.dimension,p);s.flush();
 // index=(x&15)|(z&15)<<4|(y&15)<<8=15|208|512=735, page 1; chunk floor(p/16).
 assert.equal(f.properties.get('kwl:frost_ticks/minecraft%3Aoverworld/-12/14/-11/1'),'{"schema":1,"rows":[[735,60,null,0]]}');
 assert.equal(f.properties.get('kwl:frost_order'),1);
 s=new FrostAgingScheduler(f.world,{random:()=>0});
 assert.deepEqual([...s.rows.values()],[{dimension:'minecraft:overworld',p,due:60,paused:null,order:0}]);assert.equal(s.order,1);
});
test('saved shard rows are written in ascending cell index order',()=>{
 const f=fixture(),s=new FrostAgingScheduler(f.world,{random:()=>0});for(const x of [9,5,1]){f.ice(loc(x));s.place(f.dimension,loc(x));}s.flush();
 assert.deepEqual(JSON.parse(f.properties.get('kwl:frost_ticks/minecraft%3Aoverworld/0/5/0/0')).rows.map(row=>row[0]),[1,5,9]);
});
