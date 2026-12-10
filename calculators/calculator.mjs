import {catalog,calculate,example,format,units} from './catalog.mjs';
const form=document.querySelector('#calculator'), result=document.querySelector('#result'),copy=document.querySelector('#copy'),es=document.documentElement.lang==='es',lang=es?'es':'en';
const t=catalog.find(x=>x.id===form.dataset.tool);let text='';
const initial=es?'Introduce los valores y selecciona Calcular.':'Enter the values and select Calculate.';
function clear(){text='';result.textContent=initial;result.classList.remove('value','error');copy.hidden=true;}
form.addEventListener('submit',e=>{e.preventDefault();try{let v=calculate(t.id,Object.fromEntries(new FormData(form)));text=format(v,lang,t.unit)+(units[t.unit][es?1:0]?' '+units[t.unit][es?1:0]:'');result.textContent=text;result.classList.remove('error');result.classList.add('value');copy.hidden=false;}catch{clear();result.classList.add('error');result.textContent=es?'Los valores no permiten un cálculo válido. Revisa los límites y las relaciones descritas en la explicación.':'These values do not permit a valid calculation. Check the limits and relationships described in the explanation.';}});
form.addEventListener('input',clear);form.addEventListener('reset',clear);
document.querySelector('#example').addEventListener('click',()=>{for(const [k,v] of Object.entries(example(t)))form.elements[k].value=v;form.requestSubmit();});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);copy.textContent=es?'Copiado':'Copied';}catch{copy.textContent=es?'Selecciona el resultado para copiarlo':'Select the result to copy it';}setTimeout(()=>copy.textContent=es?'Copiar resultado':'Copy result',1500);});

form.querySelector("fieldset").disabled=false;
