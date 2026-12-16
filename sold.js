/* thecontainermarket.ng — new arrivals + sold items
   Loaded at the bottom of index.html with: <script src="sold.js"></script> */
(function(){
  const root=document.getElementById('list-root');
  if(!root) return;

  /* ── 1. EDIT HERE ───────────────────────────────────────── */
  // Categories that are sold out (their cards get the SOLD stamp and move to the bottom)
  const SOLD_CATEGORIES=['stationery'];

  // New products: they appear at the TOP of the list, in this order.
  const NEW_PRODUCTS=[
    {img:'p062.jpg', name:'LED Tree Branch Display Stand',
     note:'Black metal branch frame · 6 wood-look shelves · LED top shelf',
     price:80000, cat:'decor'}
  ];

  /* ── 2. Add the new products at the top ─────────────────── */
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const money=n=>'₦'+Number(n).toLocaleString('en-NG');
  const firstCard=root.querySelector('.product-card');
  const existing=Array.from(root.querySelectorAll('.card-name')).map(e=>e.textContent.trim());

  NEW_PRODUCTS.forEach(p=>{
    if(existing.indexOf(p.name)!==-1) return;
    const li=document.createElement('li');
    li.className='product-card';
    li.setAttribute('data-category',p.cat);
    li.innerHTML=
      '<div class="card-img" onclick="handleCardImgClick(event,this)">'+
        '<img src="'+esc(p.img)+'" alt="'+esc(p.name)+'" loading="lazy"/>'+
        '<span class="card-badge card-badge--new">New</span>'+
        '<button class="card-wishlist" aria-label="Save '+esc(p.name)+' to wishlist">🤍</button>'+
      '</div>'+
      '<div class="card-body">'+
        '<div class="card-name">'+esc(p.name)+'</div>'+
        '<div class="card-origin">'+esc(p.note)+'</div>'+
        '<span class="stock-tag stock-tag--low">Only 1 available</span>'+
        '<div class="card-price-row"><span class="card-price">'+money(p.price)+'</span></div>'+
        '<div class="card-actions">'+
          '<button class="btn-enquire" aria-label="Enquire on WhatsApp">WA Enquire</button>'+
          '<button class="btn-buy" data-product="'+esc(p.name)+'" data-price="'+p.price+'" aria-label="Buy now">Buy Now</button>'+
          '<button class="btn-cart" data-product="'+esc(p.name)+'" data-price="'+p.price+'" aria-label="Add to cart">Add to Cart</button>'+
        '</div>'+
      '</div>';
    root.insertBefore(li,firstCard);
  });

  /* ── 3. Sold items: stamp them and move them to the bottom ─ */
  const css=document.createElement('style');
  css.textContent=
    '.product-card.is-sold .card-img img{filter:grayscale(1);opacity:.5}'+
    '.product-card.is-sold .card-badge,.product-card.is-sold .card-actions{display:none}'+
    ".sold-badge{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-12deg);background:#B03A1A;color:#fff;padding:6px 18px;border-radius:6px;font:500 14px/1 'DM Mono',monospace;letter-spacing:2px;z-index:2;pointer-events:none}"+
    '.stock-tag--sold{background:#e6e0d2;color:#6b5a44}';
  document.head.appendChild(css);

  SOLD_CATEGORIES.forEach(cat=>{
    root.querySelectorAll('.product-card[data-category="'+cat+'"]').forEach(c=>c.setAttribute('data-sold','true'));
  });

  root.querySelectorAll('.product-card[data-sold="true"]').forEach(card=>{
    card.classList.add('is-sold');
    const box=card.querySelector('.card-img');
    if(box && !box.querySelector('.sold-badge')){
      const b=document.createElement('span');
      b.className='sold-badge'; b.textContent='SOLD';
      box.appendChild(b);
    }
    const tag=card.querySelector('.stock-tag');
    if(tag){ tag.textContent='Sold'; tag.className='stock-tag stock-tag--sold'; }
    root.appendChild(card);
  });

  /* ── 4. Counters ────────────────────────────────────────── */
  const live=root.querySelectorAll('.product-card:not(.is-sold)').length;
  const link=document.getElementById('items-count-link');
  if(link) link.textContent=live+' items →';
  setTimeout(function(){
    const s=document.getElementById('stat-count');
    if(s) s.textContent=live+'+';
  },1300);
})();
