const search=document.querySelector('#search'),category=document.querySelector('#category'),status=document.querySelector('#search-status'),clear=document.querySelector('#clear-filters'),es=document.documentElement.lang==='es';
const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
function update(){
 const q=normalize(search.value),words=q.split(/\s+/).filter(Boolean);let total=0;
 for(const section of document.querySelectorAll('[data-category]')){
  let visible=0;
  for(const card of section.querySelectorAll('[data-tool-card]')){
   const haystack=normalize(card.textContent||'');
   card.hidden=!( (!category.value||category.value===section.dataset.category)&&words.every(word=>haystack.includes(word)));
   if(!card.hidden)visible++;
  }
  section.hidden=!visible;total+=visible;
  const jump=document.querySelector(`[data-jump="${section.dataset.category}"]`);
  if(jump) jump.hidden=!visible;
 }
 status.textContent=total?(es?`${total} calculadoras encontradas`:`${total} calculators found`):(es?'No hay resultados. Prueba con otro término o limpia los filtros.':'No matches. Try a different term or clear the filters.');
 if(clear) clear.hidden=!(q||category.value);
}
search.addEventListener('input',update);category.addEventListener('change',update);
if(clear)clear.addEventListener('click',()=>{search.value='';category.value='';update();search.focus();});
update();
