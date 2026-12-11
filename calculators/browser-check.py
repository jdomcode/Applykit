"""Optional local Chromium QA of actual generated HTML with inlined assets.
Run after export: python calculators/browser-check.py out
Does not test live HTTP, old Next.js forms or real OS clipboard.
"""
import json, sys, re, subprocess, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];out=Path(sys.argv[1] if len(sys.argv)>1 else 'out').resolve()
rows=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {catalog,toolPath,format,units} from './calculators/catalog.mjs';\nimport {scenarios} from './calculators/scenarios.mjs';\nconst fmt=(v,l,t)=>format(v,l,t.unit)+(units[t.unit][l==='es'?1:0]?' '+units[t.unit][l==='es'?1:0]:'');\nconsole.log(JSON.stringify(catalog.flatMap(t=>['en','es'].map(l=>{const alt=scenarios(t)[0];return {url:toolPath(t,l),expected:fmt(t.expected,l,t),alt:{key:alt.key,value:alt.value,expected:fmt(alt.result,l,t)},lang:l,percentage:t.unit==='percent'}}))));"],cwd=ROOT,text=True))
css=(out/'calculator-assets/style.css').read_text();catalog=(out/'calculator-assets/catalog.mjs').read_text().replace('export ','');scenarios=re.sub(r'^import .*?;\n','',(out/'calculator-assets/scenarios.mjs').read_text(),flags=re.M).replace('export ','');app=re.sub(r'^import .*?;\n','',(out/'calculator-assets/calculator.mjs').read_text(),flags=re.M);search=(out/'calculator-assets/search.mjs').read_text()
def html(route):
 h=(out/route.strip('/')/'index.html').read_text().replace('<link rel="stylesheet" href="/calculator-assets/style.css">','<style>'+css+'</style>')
 h=h.replace('<script type="module" src="/calculator-assets/calculator.mjs"></script>','<script>(()=>{'+catalog+'\n'+scenarios+'\n'+app+'\n})();</script>').replace('<script type="module" src="/calculator-assets/search.mjs"></script>','<script>(()=>{'+search+'\n})();</script>')
 return re.sub(r'<link rel="icon"[^>]+>','',h)
quality_routes=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {qualityPairs} from './calculators/editorial/quality.mjs'; console.log(JSON.stringify(qualityPairs.flat()));"],cwd=ROOT,text=True))
errors=[];functional=0;layout=0;search_ok=0;editorial_ok=0
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=browser.new_page(viewport={'width':375,'height':812});runtime=[];page.on('pageerror',lambda e:runtime.append(str(e)))
 for i,row in enumerate(rows):
  try:
   runtime.clear();page.set_content(html(row['url']),wait_until='domcontentloaded',timeout=10000)
   result=page.evaluate("()=>{document.querySelector('#example').click();return document.querySelector('#result').textContent;}")
   assert result==row['expected'],(result,row['expected']);assert page.locator('#copy').get_attribute('hidden') is None
   assert page.locator('#live-scenarios .live-row').count()==2
   assert page.locator('[data-editorial-scenarios] .scenario').count()==2
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'mobile result overflow'
   copied=page.evaluate("async()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.__copied=t}}});document.querySelector('#copy').click();await Promise.resolve();return window.__copied;}");assert copied==result
   comparison=page.evaluate("""(alt)=>{document.querySelector('#save-baseline').click();const field=document.getElementById(alt.key);field.value=alt.value;field.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#calculator').requestSubmit();return {result:document.querySelector('#result').textContent,text:document.querySelector('#own-comparison').textContent,hidden:document.querySelector('#own-comparison').hidden};}""",row['alt'])
   assert comparison['result']==row['alt']['expected'] and not comparison['hidden'],comparison
   assert ('Diferencia (B − A)' if row['lang']=='es' else 'Difference (B − A)') in comparison['text'],comparison
   if row['percentage']:assert ('puntos porcentuales' if row['lang']=='es' else 'percentage points') in comparison['text']
   page.evaluate("document.querySelector('#remove-baseline').click()");assert page.locator('#own-comparison').get_attribute('hidden') is not None
   page.evaluate("document.querySelector('button[type=reset]').click()");assert page.locator('#copy').get_attribute('hidden') is not None;assert page.locator('#live-scenarios').get_attribute('hidden') is not None
   assert not runtime,runtime;functional+=1
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'mobile overflow';layout+=1
   page.set_viewport_size({'width':1440,'height':900});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'desktop overflow';layout+=1
  except Exception as e:errors.append(f"{row['url']}: {str(e)[:400]}")
  page.set_viewport_size({'width':375,'height':812})
  if (i+1)%46==0:print(f'{i+1}/{len(rows)} forms: {functional} passed, {len(errors)} errors',flush=True)
 for route,term in [('/en/calculators/','salary'),('/es/calculadoras/','salario')]:
  try:
   runtime.clear();page.set_content(html(route),wait_until='domcontentloaded');assert page.locator('[data-tool-card]:visible').count()==292;page.locator('#search').fill(term);assert 0<page.locator('[data-tool-card]:visible').count()<292;page.locator('#search').fill('zzzzzzzz');assert page.locator('[data-tool-card]:visible').count()==0;page.locator('#search').fill('');page.locator('#category').select_option('pay');assert page.locator('[data-tool-card]:visible').count()==36;assert not runtime;search_ok+=1
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');layout+=1;page.set_viewport_size({'width':1440,'height':900});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');layout+=1
  except Exception as e:errors.append(f'{route}: {e}')
  page.set_viewport_size({'width':375,'height':812})
 for route in quality_routes:
  try:
   runtime.clear();page.set_content(html(route),wait_until='domcontentloaded');assert page.locator('h1').count()==1;assert not runtime,runtime
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'mobile editorial overflow';layout+=1
   page.set_viewport_size({'width':1440,'height':900});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'desktop editorial overflow';layout+=1;editorial_ok+=1
  except Exception as e:errors.append(f'{route}: {e}')
  page.set_viewport_size({'width':375,'height':812})
 browser.close()
print(json.dumps({'forms_pass':functional,'forms_total':len(rows),'viewport_checks_pass':layout,'viewport_checks_total':len(rows)*2+4+len(quality_routes)*2,'search_pass':search_ok,'editorial_pass':editorial_ok,'editorial_total':len(quality_routes),'errors':errors},ensure_ascii=False,indent=2));sys.exit(bool(errors))
