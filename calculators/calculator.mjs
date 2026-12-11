import {catalog,calculate,example,format,units} from './catalog.mjs';
import {scenarios} from './scenarios.mjs';
const form=document.querySelector('#calculator'), result=document.querySelector('#result'),copy=document.querySelector('#copy'),es=document.documentElement.lang==='es',lang=es?'es':'en';
const context=document.querySelector('#result-context');
const t=catalog.find(x=>x.id===form.dataset.tool);let text='';const live=document.querySelector('#live-scenarios');
function fillScenarios(raw){live.replaceChildren();const rows=scenarios(t,raw);if(!rows.length){live.hidden=true;return;}const h=document.createElement('h3');h.textContent=es?'Compara si cambia un valor':'Compare a one-input change';live.append(h);const note=document.createElement('p');note.className='subtle';note.textContent=es?'Los demás datos permanecen iguales; no son pronósticos.':'All other inputs stay fixed; these are not forecasts.';live.append(note);for(const r of rows){const div=document.createElement('div');div.className='live-row';const f=t.fields.find(x=>x.key===r.key);const label=document.createElement('span');label.textContent=f[lang]+': '+format(r.value,lang,'number');const value=document.createElement('strong');value.textContent=format(r.result,lang,t.unit)+' '+units[t.unit][es?1:0];div.append(label,value);live.append(div);}if(t.id==='salary-raise'){const diff=calculate(t.id,raw)-Number(raw.salary);const p=document.createElement('p');p.textContent=(es?'Aumento bruto anual: ':'Annual gross increase: ')+format(diff,lang,'money')+' · '+(es?'Mensual: ':'Monthly: ')+format(diff/12,lang,'money');live.append(p);}live.hidden=false;}

function explainResult(v){
 const amount=format(Math.abs(v),lang,t.unit);
 if(t.id==='job-offer-comparison'){
   if(v===0) return es?'Las dos ofertas dejan el mismo efectivo después de estos gastos.':'Both offers leave the same cash after these costs.';
   const offer=v>0?'B':'A';
   return es?`La oferta ${offer} deja ${amount} más al año antes de impuestos, después de los gastos indicados.`:`Offer ${offer} leaves ${amount} more per year before taxes, after the costs entered.`;
 }
 if(t.id==='annual-to-paycheck') return es?'Esta es la cifra bruta de cada depósito. No es lo que llega a tu cuenta tras impuestos y deducciones.':'This is the gross amount for each paycheck, before taxes and deductions.';
 if(t.id==='application-response-rate') return es?`Recibiste respuesta en ${amount} de cada 100 postulaciones de este grupo.`:`You received a reply on ${amount} of every 100 applications in this group.`;
 return '';
}
const compareControls=document.querySelector('#compare-controls'),
 keep=document.querySelector('#save-baseline'),remove=document.querySelector('#remove-baseline'),
 comparison=document.querySelector('#own-comparison');
let current=null,baseline=null;
function showComparison(){
 if(!comparison||!keep||!remove||!compareControls)return;
 compareControls.hidden=current===null&&baseline===null;
 keep.hidden=current===null;
 keep.textContent=baseline===null?(es?'Guardar como escenario A':'Keep as scenario A'):(es?'Reemplazar escenario A':'Replace scenario A');
 remove.hidden=baseline===null;
 comparison.hidden=baseline===null;
 if(baseline===null){comparison.textContent='';return;}
 const unit=units[t.unit][es?1:0];
 const full=n=>format(n,lang,t.unit)+(unit?' '+unit:'');
 const start=(es?'Escenario A: ':'Scenario A: ')+full(baseline.value);
 comparison.replaceChildren();
 const line=document.createElement('p');line.textContent=start;comparison.append(line);
 const details=document.createElement('details');
 const summary=document.createElement('summary');
 summary.textContent=es?'Valores del escenario A':'Scenario A inputs';details.append(summary);
 const fields=document.createElement('ul');
 for(const f of t.fields){
  const item=document.createElement('li');
  item.textContent=f[lang]+': '+format(Number(baseline.inputs[f.key]),lang,'number');
  fields.append(item);
 }
 details.append(fields);comparison.append(details);
 const hint=document.createElement('p');
 if(current===null||baseline===current){
  hint.textContent=es?'Cambia los valores y calcula para ver la diferencia.':'Change the inputs and calculate to see the difference.';
 }else{
  const delta=current.value-baseline.value;
  const signed=(delta>0?'+':'')+format(delta,lang,t.unit);
  const diffUnit=t.unit==='percent'?(es?'puntos porcentuales':'percentage points'):unit;
  hint.textContent=(es?'Escenario B: ':'Scenario B: ')+full(current.value)+' · '+(es?'Diferencia (B − A): ':'Difference (B − A): ')+signed+(diffUnit?' '+diffUnit:'');
 }
 comparison.append(hint);
}
keep?.addEventListener('click',()=>{if(current!==null){baseline=current;showComparison();}});
remove?.addEventListener('click',()=>{baseline=null;showComparison();});
const initial=es?'Introduce los valores y selecciona Calcular.':'Enter the values and select Calculate.';
function clear(){current=null;showComparison();if(context){context.hidden=true;context.textContent='';}live.hidden=true;live.replaceChildren();text='';result.textContent=initial;result.classList.remove('value','error');copy.hidden=true;}
form.addEventListener('submit',e=>{e.preventDefault();try{const raw=Object.fromEntries(new FormData(form));let v=calculate(t.id,raw);text=format(v,lang,t.unit)+(units[t.unit][es?1:0]?' '+units[t.unit][es?1:0]:'');result.textContent=text;result.classList.remove('error');result.classList.add('value');copy.hidden=false;current={value:v,inputs:raw};showComparison();if(context){context.textContent=explainResult(v);context.hidden=!context.textContent;}fillScenarios(raw);}catch{clear();result.classList.add('error');result.textContent=es?'Los valores no permiten un cálculo válido. Revisa los límites y las relaciones descritas en la explicación.':'These values do not permit a valid calculation. Check the limits and relationships described in the explanation.';}});
form.addEventListener('input',clear);form.addEventListener('reset',clear);
document.querySelector('#example').addEventListener('click',()=>{for(const [k,v] of Object.entries(example(t)))form.elements[k].value=v;form.requestSubmit();});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);copy.textContent=es?'Copiado':'Copied';}catch{copy.textContent=es?'Selecciona el resultado para copiarlo':'Select the result to copy it';}setTimeout(()=>copy.textContent=es?'Copiar resultado':'Copy result',1500);});

form.querySelector("fieldset").disabled=false;
