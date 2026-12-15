// Unshipped development/elbow numeric core (elbow knockback, velocity control, player charge).
// Runtime does not import development/elbow, so this file is NOT part of PR checks; it runs only
// on manual workflow_dispatch or locally with `node --test tests/elbow-development.test.mjs`.
// Put it back on the PR test line once elbow is wired into runtime.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {elbowModifier,attackAttribute,attackKnockbackPlan,livingKnockback,attackerAfterKnockback,meleeKnockbackSequence} from '../development/elbow/source.js';
import {replaceQueuedVelocity} from '../development/elbow/native-motion.js';
import {currentAttackStrengthDelay,playerAttackStrengthScale,playerChargeTick,playerChargeAttack} from '../development/elbow/player-charge.js';

// Elbow knockback source expressions.
const elbowRows=fs.readFileSync(new URL('./fixtures/java-elbow.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse);
test('360 current-source numeric cases agree with independently evaluated Java float/LUT/ground/resistance rules',()=>{
 assert.equal(elbowRows.length,360);
 for(const row of elbowRows){
  const value=attackAttribute({base:0,addValues:[elbowModifier(row.amplifier)]});assert.equal(value,row.attribute);
  const plan=attackKnockbackPlan({actorKind:row.actor,yaw:Math.fround(row.yaw),knockbackAfterEnchantments:Math.fround(value),successfulAttack:true});
  assert.equal(plan.strength,Math.fround(row.strength));assert.deepEqual(plan.direction,row.direction);
  const result=livingKnockback({velocity:{x:.2,y:.3,z:-.4},ground:row.ground,resistance:row.resistance,strength:plan.strength,direction:plan.direction});
  for(const axis of ['x','y','z'])assert.ok(Math.abs(result.velocity[axis]-row.velocity[axis])<1e-14,row.actor+'/'+row.amplifier+'/'+row.yaw+'/'+axis);
 }
});
test('source attribute operation order, cap, sprint threshold and zero-force actor settlement are explicit',()=>{
 assert.equal(attackAttribute({base:1,addValues:[2],addMultipliedBase:[.5],addMultipliedTotal:[-.5]}),2.25);
 const base={actorKind:'player',yaw:0,knockbackAfterEnchantments:1,successfulAttack:true,sprinting:true};
 assert.equal(attackKnockbackPlan({...base,attackStrengthScale:.9}).strength,.5);
 assert.equal(attackKnockbackPlan({...base,attackStrengthScale:1}).strength,1);
 assert.equal(attackKnockbackPlan({...base,actorKind:'mob'}).strength,.5);
 assert.equal(attackKnockbackPlan({...base,successfulAttack:false}),undefined);
 assert.deepEqual(attackerAfterKnockback({x:1,y:-2,z:3}),{x:.6,y:-2,z:1.7999999999999998});
 assert.deepEqual(livingKnockback({velocity:{x:1,y:2,z:3},ground:true,resistance:1,strength:1,direction:{x:0,z:-1}}),{velocity:{x:1,y:2,z:3},applied:false});
});

// Elbow velocity control.
const evidence=JSON.parse(fs.readFileSync(new URL('../data/java-parity/neoforge-1.1.11/elbow-velocity-control.json',import.meta.url)));
test('source hurt float constant is widened, then extra attack performs its own halving and grounded cap',()=>{
 const input={velocity:{x:.2,y:0,z:-.4},ground:true,resistance:.5,baseHurtApplied:true,baseDirection:{x:0,z:-1},attackPlan:{strength:.5,direction:{x:0,z:-1},clearSprint:true}};
 const row=meleeKnockbackSequence(input);assert.equal(row.velocity.x,.05);assert.equal(row.velocity.y,.3500000014901161);assert.equal(row.velocity.z,.25000000149011614);assert.equal(row.clearSprint,true);
 const stronger=meleeKnockbackSequence({...input,baseHurtApplied:false});assert.equal(stronger.velocity.x,.1);assert.equal(stronger.velocity.z,.04999999999999999);
});
test('source full resistance preserves target momentum but still settles a positive attack branch',()=>{
 const velocity={x:.2,y:.3,z:-.4};const row=meleeKnockbackSequence({velocity,ground:false,resistance:1,baseHurtApplied:true,baseDirection:{x:0,z:-1},attackPlan:{strength:.5,direction:{x:0,z:-1},clearSprint:true}});
 assert.deepEqual(row.velocity,velocity);assert.equal(row.baseApplied,false);assert.equal(row.extraApplied,false);assert.equal(row.settleAttacker,true);assert.equal(row.clearSprint,true);assert.deepEqual(attackerAfterKnockback(velocity),{x:.12,y:.3,z:-.24});
 assert.throws(()=>meleeKnockbackSequence({velocity,ground:false,resistance:0,baseHurtApplied:undefined}),/SOURCE_HURT_BRANCH_REQUIRED/);
});
test('queued-motion writer supplies final source velocity and never samples the uncommitted native kick',()=>{
 const calls=[],entity={getVelocity(){throw Error('uncommitted Native getter must not be used');},clearVelocity(){calls.push('clear');},applyImpulse(value){calls.push(value);}};
 replaceQueuedVelocity(entity,{x:.1,y:.3,z:.7});assert.deepEqual(calls,['clear',{x:.1,y:.3,z:.7}]);assert.throws(()=>replaceQueuedVelocity(entity,{x:NaN,y:0,z:0}),/SOURCE_VELOCITY_REQUIRED/);assert.equal(calls.length,2);
});
test('real AI buffered-operation evidence retains all controls and six actual ground/resistance source outcomes',()=>{
 assert.equal(evidence.controls.length,10);assert.equal(evidence.source_sequence.length,6);assert.equal(evidence.production_adapter_installed,false);assert.equal(evidence.runtime_changed,false);assert.equal(evidence.real_players,0);assert.equal(evidence.client,false);
 for(const row of evidence.source_sequence){assert.equal(row.before_hurt,1);assert.equal(row.accepted_hurt,1);assert.equal(row.melee_hit,1);assert.ok(row.maximum_absolute_error<.00002);assert.equal(row.ground_before,row.case.includes('/ground/'));}
 for(const row of evidence.controls.filter(r=>r.case.endsWith('/clear')))assert.deepEqual(row.next_tick_velocity,{x:0,y:0,z:0});
 for(const row of evidence.controls.filter(r=>r.case.endsWith('/clear_impulse'))){assert.ok(Math.abs(row.next_tick_velocity.x-.2)<1e-6);assert.ok(Math.abs(row.next_tick_velocity.y-.05)<2e-5);assert.ok(Math.abs(row.next_tick_velocity.z-.7)<1e-6);}
 const text=JSON.stringify(evidence);for(const forbidden of ['/root/','/var/lib/','engine_inputs','source_inputs','bedrock_server'])assert.equal(text.includes(forbidden),false);
});

// Player attack charge.
const chargeRows=fs.readFileSync(new URL('./fixtures/java-player-charge.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse);
test('80 JVM-evaluated delay/float/clamp/strict sprint-threshold cases preserve actual source operator order',()=>{
 assert.equal(chargeRows.length,80);
 for(const row of chargeRows){assert.equal(currentAttackStrengthDelay(row.speed),row.delay==='Infinity'?Infinity:Math.fround(row.delay));assert.equal(playerAttackStrengthScale({attackTicker:row.ticker,attackSpeed:row.speed}),Math.fround(row.scale));assert.equal(playerChargeAttack({attackTicker:row.ticker,attackSpeed:row.speed,sprinting:true}).sprintBonus,row.sprintBonus);}
});
test('source tick increments then checks Item identity; component-only changes do not reset and int ticker wraps',()=>{
 assert.deepEqual(playerChargeTick({attackTicker:5,previousMainHandType:'minecraft:iron_sword',currentMainHandType:'minecraft:iron_sword'}),{attackTicker:6,previousMainHandType:'minecraft:iron_sword'});
 assert.equal(playerChargeTick({attackTicker:5,previousMainHandType:'minecraft:iron_sword',currentMainHandType:'minecraft:diamond_sword'}).attackTicker,0);
 assert.equal(playerChargeTick({attackTicker:2147483647,previousMainHandType:'minecraft:air',currentMainHandType:'minecraft:air'}).attackTicker,-2147483648);
});
test('accepted-source attack eligibility resets the ticker and does not invent unreadable attack speed or sprint state',()=>{
 assert.deepEqual(playerChargeAttack({attackTicker:4,attackSpeed:4,sprinting:true}),{attackStrengthScale:Math.fround(.9),sprintBonus:false,nextAttackTicker:0});
 assert.equal(playerChargeAttack({attackTicker:5,attackSpeed:4,sprinting:false}).sprintBonus,false);
 assert.throws(()=>currentAttackStrengthDelay(undefined),/SOURCE_ATTACK_SPEED_REQUIRED/);assert.throws(()=>playerChargeAttack({attackTicker:5,attackSpeed:4}),/SOURCE_SPRINT_STATE_REQUIRED/);
});
