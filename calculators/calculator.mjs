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
const initial=es?'Introduce los valores y selecciona Calcular.':'Enter the values and select Calculate.';
function clear(){if(context){context.hidden=true;context.textContent='';}live.hidden=true;live.replaceChildren();text='';result.textContent=initial;result.classList.remove('value','error');copy.hidden=true;}
form.addEventListener('submit',e=>{e.preventDefault();try{const raw=Object.fromEntries(new FormData(form));let v=calculate(t.id,raw);text=format(v,lang,t.unit)+(units[t.unit][es?1:0]?' '+units[t.unit][es?1:0]:'');result.textContent=text;result.classList.remove('error');result.classList.add('value');copy.hidden=false;if(context){context.textContent=explainResult(v);context.hidden=!context.textContent;}fillScenarios(raw);}catch{clear();result.classList.add('error');result.textContent=es?'Los valores no permiten un cálculo válido. Revisa los límites y las relaciones descritas en la explicación.':'These values do not permit a valid calculation. Check the limits and relationships described in the explanation.';}});
form.addEventListener('input',clear);form.addEventListener('reset',clear);
document.querySelector('#example').addEventListener('click',()=>{for(const [k,v] of Object.entries(example(t)))form.elements[k].value=v;form.requestSubmit();});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);copy.textContent=es?'Copiado':'Copied';}catch{copy.textContent=es?'Selecciona el resultado para copiarlo':'Select the result to copy it';}setTimeout(()=>copy.textContent=es?'Copiar resultado':'Copy result',1500);});

form.querySelector("fieldset").disabled=false;
