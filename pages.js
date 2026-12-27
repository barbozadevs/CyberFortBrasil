(() => {
 const search=document.querySelector('#blog-search'),category=document.querySelector('#blog-category'),cards=[...document.querySelectorAll('.article-card')],empty=document.querySelector('#blog-empty');
 const filter=()=>{let n=0;cards.forEach(c=>{const ok=(c.textContent.toLowerCase().includes((search?.value||'').toLowerCase()))&&((category?.value||'all')==='all'||c.dataset.category===category.value);c.hidden=!ok;if(ok)n++;});if(empty)empty.hidden=n>0;};
 search?.addEventListener('input',filter);category?.addEventListener('change',filter);
 const faq=document.querySelector('#faq-search');faq?.addEventListener('input',()=>document.querySelectorAll('.faq-list details').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(faq.value.toLowerCase())));
})();