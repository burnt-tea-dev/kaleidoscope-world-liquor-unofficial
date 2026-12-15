"""Current drink content and storage contracts reject changed effects, storage or signatures."""
import copy,unittest
class CurrentDrinkContracts(unittest.TestCase):
 def test_actual_current_source_and_registration(self):
  from drink_content_contract import check
  self.assertEqual(check()['source_effect_tables'],'passed')
 def test_changed_effect_storage_or_signature_is_rejected(self):
  from drink_content_contract import check_documents,readjs,ROOT
  content=readjs(ROOT/'runtime/BP/scripts/content.js');payload=readjs(ROOT/'runtime/BP/scripts/payload.js')
  for domain in ['effect','storage','signature']:
   with self.subTest(domain=domain):
    drinks=copy.deepcopy(content);wire=copy.deepcopy(payload)
    if domain=='effect':next(row for row in drinks if row.get('base','').endswith(':maotai'))['effects'][2][1]['duration']+=1
    elif domain=='storage':drinks[0]['maxCount']+=1
    else:next(row for row in wire['shakerInputs'] if row['item'].endswith(':maotai_q4'))['effects'][1]['amplifier']+=1
    with self.assertRaises(AssertionError):check_documents(drinks,wire)
if __name__=='__main__':unittest.main()
