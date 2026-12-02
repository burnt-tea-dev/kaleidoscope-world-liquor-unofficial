import {FrostAgingScheduler,setFrostAgingScheduler} from './frost-aging.js';
import {readTavernEffects,getTavernEffectEntities} from './sdk/tavern-effects.js';
import {isVanillaCrit,doubleDamageChance,javaFloatRoll,javaDamageProduct,tequilaDamageCap,isMeleeSource} from './combat-source.js';
import {JavaKillCredit,damageCreditMutation,isLivingCombatEntity} from './kill-credit.js';
import {boatingVelocity,reverseGravityImpulse,multiJumpStep,sourceJumpVelocity,sourceMultiJumpVelocity,nativeJumpImpulse} from './motion-source.js';
import {lavaContact,eyesUnderWater} from './liquid-contact.js';
import {applyCaptainWaterStep} from './captain-gift.js';
import {CriticalFeedback} from './critical-feedback.js';
import {AcceptedHurtFeedback} from './accepted-hurt-feedback.js';
import {freezeWater} from './frost-water.js';
import {createBeheading} from './beheading.js';
import {installDeathDrops} from './treasure-drops.js';
import {addTreasureBlockDrops} from './treasure-block.js';
import {selectCrazyEffects} from './crazy-source.js';
import {applyJavaRespawn,installJavaRespawn} from './respawn-adapter.js';
/** World Liquor effect rules for the maintained Java gameplay reference.
 * Tavern owns persistent online time; this module supplies effect behaviour only.
 */
import {world,system,EffectTypes,ItemStack,ItemTypes,MolangVariableMap} from '@minecraft/server';
export const NS='kaleidoscope_world_liquor';
const jumps=new Map(),frostPositions=new Map();
let frostAging,frostMelted=false,deathDrops,beheading;
const killCredit=new JavaKillCredit({now:()=>system.currentTick,resolve:id=>{try{return world.getEntity(id);}catch{return undefined;}}});
const acceptedFeedback=new AcceptedHurtFeedback(system);
const criticalFeedback=new CriticalFeedback(system,{delivery:acceptedFeedback,variables:()=>new MolangVariableMap()});
const read=p=>readTavernEffects(p,NS);
const active=(p,name)=>read(p)[name];
function play(p,s,options={volume:1,pitch:1}){try{p.dimension.playSound(s,p.location,options);}catch{}}
function combatSound(event,p,id,options){
 const dimension=p.dimension,at={...p.location};
 // Before-event mutations are deferred, but use the original source position.
 acceptedFeedback.queue(event,accepted=>{if(accepted)dimension.playSound(id,at,options);});
}
export function applyEffect(p,effect,duration,amplifier=0){
 const name=effect.split(':')[1];if(!Number.isFinite(duration)||duration<0||duration>1e6||!Number.isInteger(amplifier)||amplifier<0||amplifier>255)return;
 switch(name){
 case 'explosion':p.dimension.createExplosion(p.location,5+amplifier,{breaksBlocks:world.gameRules.tntExplodes!==false,causesFire:false,source:p});return;
 case 'level_boost':if(p.typeId==='minecraft:player')p.addLevels(3+amplifier*3);return;
 case 'respawn':if(p.typeId==='minecraft:player')return applyJavaRespawn(p,world,NS+'.java.respawn');return;
 case 'crazy':for(const {type} of selectCrazyEffects(EffectTypes.getAll()).effects)try{p.addEffect(type,200,{amplifier,showParticles:false});}catch{}play(p,NS+'.java.crazy',{volume:1,pitch:1.5});return;
 }
 system.sendScriptEvent('kaleidoscope_tavern:effect_apply',JSON.stringify({entity:p.id,effect,duration,amplifier}));
}
function hurt(e){const target=e.hurtEntity,attacker=e.damageSource.damagingEntity,melee=isMeleeSource(e.damageSource);
 if(e.cancel===true||!isLivingCombatEntity(target))return;
 // Incoming beheading and the elbow sound check the direct LivingEntity;
 // only ground crit additionally rejects the source's explosion/melee tags.
 const directLiving=attacker&&!e.damageSource.damagingProjectile&&e.damageSource.cause!=='projectile'&&isLivingCombatEntity(attacker);
 // Java reverse gravity's calculateFallDamage injection is Player-only;
 // MultiJumpFallDamageMixin applies to every LivingEntity.
 if(e.damageSource.cause==='fall'&&(target.typeId==='minecraft:player'&&active(target,'reverse_gravity')||active(target,'multi_jump'))){e.cancel=true;return;}
 const credited=killCredit.previous(target.id),double=credited&&active(credited,'double_damage');
 if(double&&javaFloatRoll(Math.random())<doubleDamageChance(double.amplifier)){e.damage=javaDamageProduct(e.damage,2);combatSound(e,credited,NS+'.java.critical',{volume:1,pitch:1.5});if(credited.typeId==='minecraft:player')criticalFeedback.queue(e,credited);}
 if(attacker){
  const crit=active(attacker,'ground_crit');if(melee&&attacker.typeId==='minecraft:player'&&crit&&!isVanillaCrit(attacker)&&Math.random()<.2+.1*crit.amplifier){e.damage=javaDamageProduct(e.damage,1.5);criticalFeedback.queue(e,attacker);}
  const behead=active(attacker,'beheading');if(directLiving&&behead)beheading.incoming(e,attacker,target,behead);
  if(directLiving&&active(attacker,'elbow_strike'))combatSound(e,attacker,NS+'.ice_tea_eat',{volume:.6,pitch:1});
 }
 const tequila=active(target,'tequila');if(tequila)e.damage=Math.min(e.damage,tequilaDamageCap(target.getComponent('minecraft:health')?.effectiveMax??20,tequila.amplifier));
 const pending=killCredit.begin(target.id,e,damageCreditMutation(e.damageSource));
 if(pending)system.run(()=>killCredit.complete(pending));
}
function motion(p,state){
 if(!state.multi_jump&&!state.reverse_gravity&&!state.boating_master)return 0;
 const v=p.getVelocity(),lava=(state.reverse_gravity||state.multi_jump)?lavaContact(p):false;
 let jumped=false,pendingImpulseY=0;
 if(state.multi_jump){const row=multiJumpStep(jumps.get(p.id),{effect:true,amplifier:state.multi_jump.amplifier,ground:p.isOnGround,climbing:p.isClimbing,elytra:wearingUsableElytra(p),gliding:p.isGliding,riding:!!p.getComponent('minecraft:riding')?.entityRidingOn,water:p.isInWater,levitation:!!p.getEffect('levitation'),reverse:!!state.reverse_gravity,velocityY:v.y,pressed:p.inputInfo.getButtonState('Jump')==='Pressed',flying:p.isFlying});jumps.set(p.id,row);if(row.jump){pendingImpulseY+=jump(p,!!state.reverse_gravity,lava,true);jumped=true;}}
 if(state.reverse_gravity&&!jumped){const impulse=reverseGravityImpulse({velocityY:v.y,flying:p.isFlying,water:p.isInWater,lava,levitation:p.getEffect('levitation')?.amplifier,slowFalling:!!p.getEffect('slow_falling')});if(impulse!==undefined){p.applyImpulse({x:0,y:impulse,z:0});pendingImpulseY+=impulse;}}
 if(state.boating_master){const boat=p.getComponent('minecraft:riding')?.entityRidingOn,ride=boat?.getComponent('minecraft:rideable');if(boat?.getComponent('minecraft:type_family')?.hasTypeFamily('boat')&&ride?.getRiders()[ride.controllingSeat]?.id===p.id){const velocity=boat.getVelocity(),next=boatingVelocity(velocity,state.boating_master.amplifier,p.inputInfo.getMovementVector().y>0);boat.applyImpulse({x:next.x-velocity.x,y:0,z:next.z-velocity.z});}}
 return pendingImpulseY;
}
function jump(p,reverse,lava=lavaContact(p),air=false){
 const at={x:Math.floor(p.location.x),y:Math.floor(p.location.y),z:Math.floor(p.location.z)},factor=b=>b?.typeId==='minecraft:honey_block'?.5:1,foot=factor(p.dimension.getBlock(at)),other=factor(p.dimension.getBlock({...at,y:reverse?at.y+1:Math.floor(p.location.y-.2)}));
 const target=air?sourceMultiJumpVelocity({reverse,jumpBoost:p.getEffect('jump_boost')?.amplifier}):sourceJumpVelocity({reverse,jumpFactor:foot===1?other:foot,jumpBoost:p.getEffect('jump_boost')?.amplifier,sprinting:p.isSprinting,yaw:p.getRotation().y}),velocity=p.getVelocity();const impulse=nativeJumpImpulse(velocity,target,{slowFalling:!!p.getEffect('slow_falling'),lava});p.applyImpulse(impulse);return impulse.y;
}
function freezeFromGroundedPosition(player,amplifier){
 if(!player.isOnGround)return;
 const {x,y,z}=player.location;
 const position=`${player.dimension.id}/${Math.floor(x)},${Math.floor(y)},${Math.floor(z)}`;
 if(frostPositions.get(player.id)===position)return;
 freezeWater(player,amplifier);
 frostPositions.set(player.id,position);
}
export function tick(){
 if(frostMelted){
  frostPositions.clear();
  frostMelted=false;
 }
 frostAging?.tick();if(system.currentTick%20===0)killCredit.prune();
 // Fresh host snapshots already identify every player/mob this pack can affect.
 // Retire movement state when the recipient expires, without polling idle players.
 const entities=getTavernEffectEntities(world,NS);
 if(jumps.size||frostPositions.size){
  const current=new Set(entities.map(p=>p.id));
  for(const id of jumps.keys())if(!current.has(id))jumps.delete(id);
  for(const id of frostPositions.keys())if(!current.has(id))frostPositions.delete(id);
 }
 for(const p of entities)try{
 const state=read(p);if(!state.multi_jump)jumps.delete(p.id);
 if(!state.frost_walker)frostPositions.delete(p.id);
 if(!Object.keys(state).length)continue;
 const heal=state.continuous_heal;if(heal){const h=p.getComponent('minecraft:health');if(h&&h.currentValue>0&&h.currentValue<h.effectiveMax)h.setCurrentValue(Math.min(h.effectiveMax,Math.fround(Math.fround(h.currentValue)+Math.fround(heal.amplifier+1))));}
 const pendingImpulseY=p.typeId==='minecraft:player'?motion(p,state):0;
 if(state.captain_gift)applyCaptainWaterStep(p,{underWater:eyesUnderWater(p),pendingImpulseY});
 if(p.typeId==='minecraft:player'&&state.frost_walker)freezeFromGroundedPosition(p,state.frost_walker.amplifier);
 }catch(e){console.warn('[World Liquor effect behaviour] '+e);}
}
function wearingUsableElytra(p){
 const chest=p.getComponent('minecraft:equippable')?.getEquipment('Chest');
 if(chest?.typeId!=='minecraft:elytra')return false;
 const durability=chest.getComponent('minecraft:durability');
 return !durability||durability.damage<durability.maxDurability-1;
}
export function installEffects(){
 frostAging=new FrostAgingScheduler(world,{onMelt:()=>{frostMelted=true;}});setFrostAgingScheduler(frostAging);
 installJavaRespawn(world,system);
 beheading=createBeheading(system,{random:()=>Math.random()});
 deathDrops=installDeathDrops(world,system,{read,killCredit,createStack:(id,amount)=>new ItemStack(id,amount),lookup:id=>ItemTypes.get(id),random:()=>Math.random()});
 system.afterEvents.scriptEventReceive.subscribe(async e=>{if(e.sourceType!=='Server'||e.id!==NS+':apply_effect')return;try{const row=JSON.parse(e.message),p=world.getEntity(row.entity);if(isLivingCombatEntity(p)&&[NS+':explosion',NS+':level_boost',NS+':respawn',NS+':crazy'].includes(row.effect))await applyEffect(p,row.effect,row.duration,row.amplifier);}catch(e){console.warn('[World Liquor effects] '+e);}},{namespaces:[NS]});
 world.beforeEvents.entityHurt.subscribe(hurt);
 world.afterEvents.entityHurt.subscribe(e=>{killCredit.applied(e);acceptedFeedback.applied(e);});
 world.afterEvents.entityRemove.subscribe(e=>killCredit.forget(e.removedEntityId));
 world.afterEvents.playerSpawn.subscribe(({player})=>{jumps.delete(player.id);frostPositions.delete(player.id);killCredit.forget(player.id);});
 world.afterEvents.playerLeave.subscribe(e=>{jumps.delete(e.playerId);frostPositions.delete(e.playerId);killCredit.forget(e.playerId);});
 world.afterEvents.playerButtonInput.subscribe(e=>{if(e.button==='Jump'&&e.newButtonState==='Pressed'&&active(e.player,'reverse_gravity')&&e.player.isOnGround)jump(e.player,true);});
 world.afterEvents.entityDie.subscribe(e=>deathDrops.death(e));
 world.afterEvents.playerBreakBlock.subscribe(e=>{if(e.brokenBlockPermutation.type.id==='minecraft:frosted_ice')frostAging.removed(e.dimension,e.block.location);const row=active(e.player,'treasure_guide');if(!row)return;try{addTreasureBlockDrops(e,row.amplifier,world.getLootTableManager());}catch(error){console.warn('[World Liquor treasure block] '+error);}});
 system.runInterval(tick,1);
}
