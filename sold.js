(function(){
  const root=document.getElementById('list-root');
  if(!root) return;
  const css=document.createElement('style');
  css.textContent=`
  .product-card.is-sold .card-img img{filter:grayscale(1);opacity:.5}
  .product-card.is-sold .card-badge,.product-card.is-sold .card-actions{display:none}
  .sold-badge{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-12deg);background:#B03A1A;color:#fff;padding:6px 18px;border-radius:6px;font:500 14px/1 'DM Mono',monospace;letter-spacing:2px;z-index:2;pointer-events:none}
  .stock-tag--sold{background:#e6e0d2;color:#6b5a44}`;
  document.head.appendChild(css);
  root.querySelectorAll('.product-card[data-sold="true"]').forEach(card=>{
    card.classList.add('is-sold');
    const box=card.querySelector('.card-img');
    if(box){const b=document.createElement('span');b.className='sold-badge';b.textContent='SOLD';box.appendChild(b);}
    const tag=card.querySelector('.stock-tag');
    if(tag){tag.textContent='Sold';tag.className='stock-tag stock-tag--sold';}
    root.appendChild(card);
  });
  const live=root.querySelectorAll('.product-card:not(.is-sold)').length;
  const link=document.getElementById('items-count-link');
  if(link) link.textContent=live+' items →';
  setTimeout(()=>{const s=document.getElementById('stat-count');if(s) s.textContent=live+'+';},1300);
})();
