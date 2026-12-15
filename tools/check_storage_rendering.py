#!/usr/bin/env python3
"""Static cross-pack cabinet projection; no world, entities or player mocks.

Checks current state only: shipped resources and generators, cabinet rendering
against the Java storage-render source, and retired paths not returning. The
former historical preimage/reverse-delta and reviewed-addition hash ledgers are
retired (2026-12-15), matching the Tavern cleanup.
"""
import hashlib
import importlib.util
import itertools
import json
import subprocess
import sys
import os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
TAV=Path(os.environ.get('TAVERN_ROOT',str(ROOT.parent/'tavern-src')))
sys.path.insert(0,str(TAV/'tools'))
from texture_paths import check as check_texture_paths
NS='kaleidoscope_world_liquor'
KT='kaleidoscope_tavern'
def read(p):return json.loads(p.read_text())
def readjs(p):
 return json.loads(p.read_text().split('=',1)[1].strip().rstrip(';'))
def sha256(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
 from foundation.source_contract import check as check_foundation_sources
 foundation_contract=check_foundation_sources(TAV,ROOT)
 from drink_content_contract import check as check_drink_content
 check_drink_content(ROOT)
 # The display owner is checked through current behavior and the original
 # Java method's numerical output.
 subprocess.run(['node',str(ROOT/'tests/freezer-result-height.test.mjs')],check=True)
 from current_author_art import check as check_current_art
 check_current_art()
 from collision_shapes import check_shapes
 check_shapes()
 from thrown_drink_visual import check as check_thrown_drink
 check_thrown_drink(ROOT,TAV)
 feedback_spec=importlib.util.spec_from_file_location('world_liquor_break_feedback',ROOT/'tools/build_break_feedback.py')
 feedback=importlib.util.module_from_spec(feedback_spec);feedback_spec.loader.exec_module(feedback)
 feedback.build(ROOT,check=True)
 from creative.catalog import apply as check_creative
 check_creative(ROOT)
 # Overlong texture paths stay normalized; the old long names must not return.
 check_texture_paths(ROOT/'runtime/RP')
 from freezer_ingredient_art import check as check_ingredient_art
 current_ingredient_assets=check_ingredient_art()
 # Current-source freezer result and native input resources are shipped.
 for review in ('data/current-freezer-review.json','data/freezer-native-input-review.json'):
  for name in read(ROOT/review)['additions']:
   assert (ROOT/name).is_file(),('Missing current freezer resource',name)
 # The magma interpolation atlas is generated only from the original source texels.
 from freezer_surface_animation import planned as freezer_animation_outputs
 current_freezer_animation=freezer_animation_outputs()
 from entity_material_registry import check as check_entity_material_registry
 check_entity_material_registry(ROOT/'runtime/RP',[TAV/'runtime/RP'])
 assert not (ROOT/'runtime/RP/materials/freezer_surface.material').exists(), 'Unloaded legacy material entry remains'
 for name in ('runtime/RP/materials/entity.material',
              'runtime/RP/textures/repair/freezer_magma_interpolated.png',
              'runtime/RP/textures/repair/freezer_magma_interpolated.texture_set.json'):
  path=ROOT/name
  assert path.read_bytes()==current_freezer_animation[path],('Freezer animation output differs from its generator',name)
 for name in ('runtime/RP/models/entity/kwl_highball_111.geo.json','runtime/RP/textures/kwl/generated/kaleidoscope_world_liquor__block__mixology__highball.png','runtime/RP/textures/kwl/items/highball.png','runtime/BP/items/highball.json','runtime/BP/blocks/cup_highball.json'):
  assert (ROOT/name).is_file(),('Missing highball resource',name)
 # Original Java sprites are shipped byte-for-byte.
 critical=read(ROOT/'data/java-critical-source.json')['texture']
 assert sha256(ROOT/critical['output'])==critical['source_sha256'],('Critical sprite differs from Java source',critical['output'])
 for row in read(ROOT/'data/effect-icon-source.json')['unchanged_pngs']:
  name='runtime/RP/'+row['runtime'];assert sha256(ROOT/name)==row['sha256'],('Effect icon differs from Java source',name)
 items=readjs(ROOT/'runtime/BP/scripts/visual-items.js')
 compact=readjs(ROOT/'runtime/BP/scripts/compact-items.js')
 assert items[KT+':watermelon_juice']==44
 assert compact[-1]==KT+':watermelon_juice'
 assert items[KT+':molotov']==25 and KT+':molotov' in compact
 assert not any(i.startswith(KT+':watermelon_juice_q') for i in items)
 effects=(ROOT/'runtime/BP/scripts/effects.js').read_text()
 assert 'readTavernEffects' in effects and 'setDynamicProperty' not in effects and 'world.getAbsoluteTime' not in effects
 subprocess.run([sys.executable,str(ROOT/'tools/build_drink_colors.py'),'--check'],check=True)
 # Pure exported slot math, not the module which subscribes to engine events.
 node="""
 import {barCabinetVisualPose} from '../tavern-src/runtime/BP/scripts/core/bar-cabinet.js';
 import {cellarCabinetVisualPose} from '../tavern-src/runtime/BP/scripts/core/cellar-cabinet.js';
 const cabinetVisualPose=(f,s,c,single=false)=>{const pose=c?cellarCabinetVisualPose(s,f):barCabinetVisualPose(s?'right':'left',single,f);return {...pose,rotation:{...pose.rotation,x:0}};};
 const cases=[];
 for(let f=0;f<4;f++){
  for(let slot=0;slot<9;slot++)cases.push({family:'cellar_cabinet',slot,facing:f,pose:cabinetVisualPose(f,slot,true)});
  for(const [slot,single] of [[0,false],[1,false],[0,true]])cases.push({family:'bar_cabinet',slot,single,side:slot?'right':'left',facing:f,pose:cabinetVisualPose(f,slot,false,single)});
 }
 console.log(JSON.stringify(cases));
 """
 node=node.replace('../tavern-src/',TAV.as_uri()+'/')
 cases=json.loads(subprocess.check_output(['node','--input-type=module','-e',node],cwd=ROOT,text=True))
 spec=importlib.util.spec_from_file_location('tavern_reference',TAV/'tools/check_storage_rendering.py')
 reference=importlib.util.module_from_spec(spec);spec.loader.exec_module(reference)
 contract=read(TAV/'data/storage-render-source.json')
 geometry={g['description']['identifier']:g for root in (TAV,ROOT) for p in (root/'runtime/RP/models').rglob('*.json') for g in read(p).get('minecraft:geometry',[])}
 animations={name:a for root in (TAV,ROOT) for p in (root/'runtime/RP/animations').glob('*.json') for name,a in read(p).get('animations',{}).items()}
 clients={mode:read(ROOT/f'runtime/RP/entity/cabinet_{mode}.json')['minecraft:client_entity']['description'] for mode in ('bar','cellar')}
 arrays=read(ROOT/'runtime/RP/render_controllers/cabinet.json')['render_controllers']['controller.render.kwl.cabinet']['arrays']
 assert arrays['geometries']['Array.models']==[f'Geometry.kind_{i}' for i in range(45)]
 assert arrays['textures']['Array.textures']==[f'Texture.kind_{i}' for i in range(45)]
 bindings=0
 for mode,client in clients.items():
  assert client['geometry']['kind_25']=='geometry.kt_runtime.storage_molotov'
  assert len(client['geometry'])==len(client['textures'])==45
  for key,gid in client['geometry'].items():
   assert geometry[gid]['bones'][0]['pivot']==[0,0,0],(mode,key)
   bindings+=1
  bp=read(ROOT/f'runtime/BP/entities/cabinet_{mode}.json')['minecraft:entity']['description']
  assert bp['properties'][NS+':kind']['range']==[0,44]
  assert client['scripts']['scale']==('1.0' if mode=='cellar' else '0.9')
 # Assert every shipped wood cabinet routes to these common helpers.
 blocks=list((ROOT/'runtime/BP/blocks').glob('*_cabinet.json'))
 assert len(blocks)==10
 for p in blocks:
  d=read(p)['minecraft:block'];assert NS+':furniture' in d['components']
 furniture=(ROOT/'runtime/BP/scripts/furniture.js').read_text()
 assert 'forwardFurnitureTick' in furniture and 'VISUAL_ITEMS' not in furniture and 'function cabinet(' not in furniture
 assert 'createExtensionFurniture' in (TAV/'runtime/BP/scripts/bedrock/extension-furniture.js').read_text()
 adapter=(TAV/'runtime/BP/scripts/bedrock/extension-furniture.js').read_text()
 maintenance=(TAV/'runtime/BP/scripts/bedrock/storage-visual-maintenance.js').read_text()
 assert "syncStorageVisualPose(entity,NS+':storage_kind',bottle.kind,at,pose.rotation.y)" in adapter
 assert 'entity.setRotation({x:0,y:yaw})' in maintenance,'RP must exclusively own model pitch'
 checks=0;maximum=0
 for case in cases:
  client=clients['cellar' if case['family']=='cellar_cabinet' else 'bar']
  assert case['pose']['rotation']['x']==0,'RP must exclusively own model pitch'
  for model in ('molotov','watermelon_juice'):
   g=geometry[client['geometry']['kind_'+str(items[KT+':'+model])]]
   for lo,hi in contract['models'][model]['boxes']:
    for jv in itertools.product(*zip(lo,hi)):
     bv=[8-jv[0],jv[1],jv[2]-8]
     expected=reference.java_point(list(jv),case,contract)
     actual=reference.bedrock_point(bv,case,client,g,animations)
     delta=max(abs(a-b) for a,b in zip(expected,actual));maximum=max(maximum,delta)
     assert delta<1e-12,(case,model,expected,actual)
     checks+=1
 report={'javaReferenceCommit':contract['upstreamCommit'],'cabinetBlockVariants':len(blocks),'helperFamilies':2,'facings':4,'poseCases':len(cases),'vertexComparisons':checks,'maxCoordinateErrorBlocks':maximum,'modelBindings':bindings,'currentSourceAssets':current_ingredient_assets,'foundation':foundation_contract,'molotovKind':25,'watermelonKind':44,'playerSimulation':False,'bdsTest':'NOT_RUN','clientVisualTest':'NOT_RUN'}
 version='.'.join(map(str,read(ROOT/'runtime/BP/manifest.json')['header']['version']))
 (ROOT/f'docs/STORAGE-VALIDATION-{version}.json').write_text(json.dumps(report,indent=2)+'\n')
 print(json.dumps(report))
if __name__=='__main__':main()
