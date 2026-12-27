// Animações 3D leves: usa CSS como fallback, sem bloquear o conteúdo.
(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const art=document.querySelector('.hero-art'); if(!art||innerWidth<800)return;
  art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const shield=art.querySelector('.hero-shield');if(shield)shield.style.transform=`rotateY(${x*8}deg) rotateX(${-y*6}deg)`;});
  art.addEventListener('pointerleave',()=>{const shield=art.querySelector('.hero-shield');if(shield)shield.style.transform='';});
})();