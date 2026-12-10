const search=document.querySelector('#search'),category=document.querySelector('#category'),status=document.querySelector('#search-status'),es=document.documentElement.lang==='es';
const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
function update(){const q=normalize(search.value);let n=0;for(const s of document.querySelectorAll('[data-category]')){let visible=0;for(const c of s.querySelectorAll('[data-tool-card]')){c.hidden=!( (!category.value||category.value===s.dataset.category)&&normalize(c.textContent).includes(q));if(!c.hidden)visible++;}s.hidden=!visible;n+=visible;}status.textContent=es?`${n} calculadoras encontradas`:`${n} calculators found`;}
search.addEventListener('input',update);category.addEventListener('change',update);update();
