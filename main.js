// ============================================================
// BLOOMING SPARROW — Data + App Logic (with localStorage wishlist)
// BLOOMING SPARROW — Data + App Logic
// ============================================================

const PRODUCTS = [
  // ROGAN ART
  { id:'r1', title:'Peacock Rogan Canvas', category:'rogan-art', categoryLabel:'Rogan Art', price:'₹4,500', image:'images/rogan_1.png', description:'A breathtaking hand-painted masterpiece using the ancient Rogan art technique from Kutch, Gujarat. Each stroke is applied with castor-oil based paint on a stylus, never letting the tool touch the cloth. The peacock motif symbolises grace and beauty.', material:'Castor oil paint on black cloth', dimensions:'24" × 36"', origin:'Kutch, Gujarat', artisan:'Khatri Family Workshop' },
  { id:'r2', title:'Tree of Life Wall Hanging', category:'rogan-art', categoryLabel:'Rogan Art', price:'₹3,800', image:'images/rogan_2.png', description:'The Tree of Life depicted with meticulous detail — birds perch on flowering branches while intricate paisley borders frame the composition. A museum-quality piece for any home.', material:'Castor oil paint on dark cotton', dimensions:'18" × 28"', origin:'Nirona Village, Kutch', artisan:'Abdul Gafur Khatri' },
  { id:'r3', title:'Folk Dance Rogan Panel', category:'rogan-art', categoryLabel:'Rogan Art', price:'₹5,200', image:'images/rogan_3.png', description:'Vibrant dancing figures celebrate Gujarati folk tradition in this bold Rogan composition. The rhythmic repetition of human forms framed with floral borders reflects centuries of storytelling through craft.', material:'Castor oil paint on black velvet', dimensions:'30" × 20"', origin:'Kutch, Gujarat', artisan:'Khatri Master Artisans' },

  // LACQUERER ART
  { id:'l1', title:'Lacquered Jewellery Box', category:'lacquerer-art', categoryLabel:'Lacquerer Art', price:'₹2,200', image:'images/lacquer_1.png', description:'Hand-carved from lightweight wood and finished with layers of vibrant lacquer. Intricate floral motifs cover every surface, crafted by artisans who have inherited this technique across generations in Rajasthan.', material:'Lacquer on turned wood', dimensions:'20cm × 12cm × 8cm', origin:'Jaipur, Rajasthan', artisan:'Laad Bazaar Workshop' },
  { id:'l2', title:'Floral Lacquered Bowl', category:'lacquerer-art', categoryLabel:'Lacquerer Art', price:'₹1,800', image:'images/lacquer_2.png', description:'A stunning decorative bowl turned on a lathe and hand-coated with turquoise and gold lacquer. The delicate floral engravings are hand-carved after each layer dries, revealing gorgeous contrasting colours beneath.', material:'Lacquer on sheesham wood', dimensions:'22cm dia × 10cm height', origin:'Sawai Madhopur, Rajasthan', artisan:'Meena Craft Collective' },
  { id:'l3', title:'Lacquered Bangle Set', category:'lacquerer-art', categoryLabel:'Lacquerer Art', price:'₹950', image:'images/lacquer_3.png', description:'Traditional Rajasthani lac bangles, each coated in brilliant enamel colours with tiny embedded mirror and stone work. Worn as a symbol of auspiciousness, these are a staple of Indian bridal jewellery.', material:'Lac resin with mirror inlay', dimensions:'Set of 8, Size 2.6', origin:'Jaipur, Rajasthan', artisan:'Laad Market Artisans' },

  // BELL ART
  { id:'b1', title:'Brass Temple Bell', category:'bell-art', categoryLabel:'Bell Art', price:'₹1,500', image:'images/bell_1.png', description:'Cast using the lost-wax method, this solid brass temple bell carries a resonant pure tone. Adorned with deity relief carvings and floral engravings, it is as beautiful as it is sacred.', material:'Solid cast brass', dimensions:'18cm height, 12cm dia', origin:'Varanasi, UP', artisan:'Thathera Craft Community' },
  { id:'b2', title:'Copper Wind Chime Set', category:'bell-art', categoryLabel:'Bell Art', price:'₹2,800', image:'images/bell_2.png', description:'Seven hand-hammered copper bells suspended on twisted rope create the most melodious wind chime. Each bell is individually tuned and engraved with a different floral motif.', material:'Hand-hammered copper', dimensions:'65cm drop length', origin:'Moradabad, UP', artisan:'Peetal Nagar Artisans' },

  // LEATHER TOYS
  { id:'t1', title:'Painted Leather Elephant', category:'leather-toys', categoryLabel:'Leather Toys', price:'₹1,200', image:'images/leather_toy_1.png', description:'A joyful hand-painted leather elephant crafted by Rajasthani artisans. Flowers, paisleys and geometric designs cover its body, applied by hand with natural pigments. A perfect decorative toy.', material:'Hand-painted natural leather', dimensions:'20cm × 15cm', origin:'Barmer, Rajasthan', artisan:'Mochi Community Crafts' },
  { id:'t2', title:'Leather Puppet Horse', category:'leather-toys', categoryLabel:'Leather Toys', price:'₹950', image:'images/leather_toy_2.png', description:'A spirited leather puppet horse adorned with vivid folk patterns. The articulated limbs allow posing, making it as fun as it is beautiful — a testament to Rajasthani leather artistry.', material:'Hand-painted vegetable-tanned leather', dimensions:'25cm × 18cm', origin:'Jodhpur, Rajasthan', artisan:'Rangila Leather Workshop' },

  // SHOLA ART
  { id:'s1', title:'Shola Lotus Centrepiece', category:'shola-art', categoryLabel:'Shola Art', price:'₹3,200', image:'images/shola_1.png', description:'Crafted entirely from shola — a lightweight white sponge-wood — this elaborate lotus centrepiece demonstrates extraordinary Bengali Shola artisan skill. Every petal is individually cut and assembled.', material:'Shola (Indian cork wood)', dimensions:'35cm diameter', origin:'West Bengal', artisan:'Malakari Shilpa Sangha' },
  { id:'s2', title:'Shola Bird Figures', category:'shola-art', categoryLabel:'Shola Art', price:'₹1,800', image:'images/shola_2.png', description:'A flock of delicately crafted shola-wood birds, each with intricately textured wings and tail feathers. Pure white figurines that bring an ethereal serenity to any space.', material:'Shola pith wood', dimensions:'Set of 5, 8–14cm each', origin:'Bishnupur, West Bengal', artisan:'Pata Painters Cooperative' },

  // BIRD MAKING
  { id:'bm1', title:'Kingfisher Clay Sculpture', category:'bird-making', categoryLabel:'Bird Making', price:'₹2,500', image:'images/bird_1.png', description:'A stunningly lifelike kingfisher sculpted from terracotta clay and hand-painted with turquoise and russet plumage. Wire legs and hand-set glass eyes bring it to vivid life. Each piece is unique and signed.', material:'Terracotta clay, wire, glass eyes', dimensions:'22cm height', origin:'Kolkata, West Bengal', artisan:'Krishnanagar Clay Artists' },
  { id:'bm2', title:'Wire Peacock Sculpture', category:'bird-making', categoryLabel:'Bird Making', price:'₹3,400', image:'images/bird_2.png', description:'An awe-inspiring peacock crafted from twisted wire and natural iridescent feathers. The tail fans out in a spectacular display, each feather individually attached. A heirloom-quality piece.', material:'Galvanised wire, natural peacock feathers', dimensions:'45cm height, 60cm tail span', origin:'Rajasthan', artisan:'Vishwakarma Wire Craft Guild' },

  // LEATHER BAG
  { id:'lb1', title:'Hand-Tooled Tote Bag', category:'leather-bag', categoryLabel:'Leather Bag', price:'₹5,800', image:'images/bag_1.png', description:'A spacious hand-tooled leather tote from full-grain vegetable-tanned leather. Intricate floral and vine patterns are carved and stamped by hand — a process taking over 12 hours per bag. Sturdy brass hardware and hand-stitched seams ensure a lifetime of use.', material:'Full-grain vegetable-tanned leather, brass hardware', dimensions:'38cm × 28cm × 12cm', origin:'Kanpur, UP', artisan:'Chamar Artisan Collective' },
  { id:'lb2', title:'Embossed Ethnic Sling Bag', category:'leather-bag', categoryLabel:'Leather Bag', price:'₹4,200', image:'images/bag_2.png', description:'A handsome cross-body sling bag in rich chocolate-brown leather, embossed with geometric ethnic patterns inspired by Warli folk art. Adjustable strap, interior pockets and antique brass zip.', material:'Embossed cowhide leather, antique brass fittings', dimensions:'26cm × 18cm × 6cm', origin:'Dharavi, Mumbai', artisan:'Kohinoor Leather Craft' },
];

// ── Helpers ──────────────────────────────────────────────
function getParam(name){ return new URLSearchParams(window.location.search).get(name); }
function goToProduct(id){ window.location.href=`product.html?id=${id}`; }

// ── GALLERY GRID ─────────────────────────────────────────
function initGallery(){
  const grid=document.getElementById('masonry-grid'); if(!grid) return;
  const pills=document.querySelectorAll('.pill');
  const searchInput=document.getElementById('search-input');
  let activeCat='all', query='';

  function render(){
    const list=PRODUCTS.filter(p=>{
      const mc=activeCat==='all'||p.category===activeCat;
      const ms=query===''||p.title.toLowerCase().includes(query)||p.categoryLabel.toLowerCase().includes(query);
      return mc&&ms;
    });
    grid.innerHTML='';
    if(!list.length){ grid.innerHTML='<p class="empty-state">No pieces found</p>'; return; }

    const saved=JSON.parse(localStorage.getItem('bs_wishlist')||'[]');

    list.forEach((p,i)=>{
      const isWL=saved.includes(p.id);
      const c=document.createElement('div');
      c.className='art-card'; c.setAttribute('role','button'); c.setAttribute('tabindex','0');
      c.setAttribute('aria-label',`${p.title} — ${p.price}`);
      c.style.animationDelay=`${i*.04}s`;
      c.innerHTML=`
        <div class="card-img-wrap">
          <img class="card-img" src="${p.image}" alt="${p.title}" loading="lazy">
          <div class="card-overlay"><span class="card-overlay-btn">View Piece</span></div>
          <button class="card-wl-btn ${isWL?'card-wl-btn--active':''}"
            data-id="${p.id}" aria-label="${isWL?'Remove from wishlist':'Add to wishlist'}"
            title="${isWL?'Remove from Wishlist':'Add to Wishlist'}">
            ${isWL?'♥':'♡'}
          </button>
        </div>
        <div class="card-info">
          <div class="card-cat">${p.categoryLabel}</div>
          <div class="card-title">${p.title}</div>
          <div class="card-price">${p.price}</div>
        </div>`;

      // Navigate to product on card click
      c.addEventListener('click',()=>goToProduct(p.id));
      c.addEventListener('keypress',e=>{ if(e.key==='Enter') goToProduct(p.id); });

      // Wishlist button — stop propagation so card click doesn't fire
      const wlBtn=c.querySelector('.card-wl-btn');
      wlBtn.addEventListener('click',e=>{
        e.stopPropagation();
        const list=JSON.parse(localStorage.getItem('bs_wishlist')||'[]');
        const inList=list.includes(p.id);
        const updated=inList?list.filter(x=>x!==p.id):[...list,p.id];
        localStorage.setItem('bs_wishlist',JSON.stringify(updated));
        wlBtn.textContent=inList?'♡':'♥';
        wlBtn.classList.toggle('card-wl-btn--active',!inList);
        wlBtn.setAttribute('aria-label',inList?'Add to wishlist':'Remove from wishlist');
        wlBtn.setAttribute('title',inList?'Add to Wishlist':'Remove from Wishlist');
        // Bounce animation
        wlBtn.classList.add('card-wl-btn--bounce');
        setTimeout(()=>wlBtn.classList.remove('card-wl-btn--bounce'),400);
      });

      grid.appendChild(c);
    });
  }

  pills.forEach(pill=>{
    pill.addEventListener('click',()=>{
      pills.forEach(p=>p.classList.remove('active'));
      pill.classList.add('active');
      activeCat=pill.dataset.cat; render();
    });
  });

  if(searchInput){
    searchInput.addEventListener('input',()=>{ query=searchInput.value.toLowerCase().trim(); render(); });
  }

  render();
}

// ── PRODUCT PAGE ─────────────────────────────────────────
function initProductPage(){
  const container=document.getElementById('product-content'); if(!container) return;
  const id=getParam('id');
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p){
    container.innerHTML=`<div class="empty-state">Product not found. <br><a href="index.html" style="color:var(--accent)">← Back to Gallery</a></div>`;
    return;
  }
  document.title=`${p.title} — Blooming Sparrow`;
  const related=PRODUCTS.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,4);
  container.innerHTML=`
    <div class="product-layout">
      <div class="product-img-wrap"><img src="${p.image}" alt="${p.title}"></div>
      <div class="product-details">
        <div class="product-breadcrumb"><a href="index.html">Home</a> &nbsp;/&nbsp; ${p.categoryLabel}</div>
        <h1 class="product-title">${p.title}</h1>
        <div class="product-price">${p.price}</div>
        <div class="divider"></div>
        <p class="product-desc">${p.description}</p>
        <div class="product-meta">
          <div class="meta-item"><div class="meta-label">Material</div><div class="meta-value">${p.material}</div></div>
          <div class="meta-item"><div class="meta-label">Dimensions</div><div class="meta-value">${p.dimensions}</div></div>
          <div class="meta-item"><div class="meta-label">Origin</div><div class="meta-value">${p.origin}</div></div>
          <div class="meta-item"><div class="meta-label">Artisan</div><div class="meta-value">${p.artisan}</div></div>
        </div>
        <div class="product-actions">
          <button class="btn-primary" id="btn-enquire" onclick="openModal('${p.title}')">Enquire Now</button>
          <button class="btn-secondary" id="btn-wishlist">♡ Wishlist</button>
        </div>
      </div>
    </div>
    ${related.length?`
    <div class="related-section">
      <h2 class="section-title">More ${p.categoryLabel}</h2>
      <div class="related-grid">
        ${related.map(r=>`
          <div class="related-card" onclick="goToProduct('${r.id}')" role="button" tabindex="0" aria-label="${r.title}">
            <img src="${r.image}" alt="${r.title}">
            <div class="related-card-info">
              <div class="related-card-title">${r.title}</div>
              <div class="related-card-price">${r.price}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>`:''}`;

  const wb=document.getElementById('btn-wishlist');
  if(wb){
    const saved=JSON.parse(localStorage.getItem('bs_wishlist')||'[]');
    let wl=saved.includes(p.id);
    wb.textContent=wl?'♥ Wishlisted':'♡ Wishlist';
    wb.style.color=wl?'#e05252':'';
    wb.style.borderColor=wl?'#e05252':'';
    wb.addEventListener('click',()=>{
      wl=!wl;
      const list=JSON.parse(localStorage.getItem('bs_wishlist')||'[]');
      const updated=wl?[...new Set([...list,p.id])]:list.filter(x=>x!==p.id);
      localStorage.setItem('bs_wishlist',JSON.stringify(updated));
      wb.textContent=wl?'♥ Wishlisted':'♡ Wishlist';
      wb.style.color=wl?'#e05252':'';
      wb.style.borderColor=wl?'#e05252':'';
    });
  }
}

// ── MODAL ────────────────────────────────────────────────
function openModal(title){
  const bd=document.getElementById('enquiry-modal'); if(!bd) return;
  const s=document.getElementById('modal-subject'); if(s) s.value=`Enquiry: ${title}`;
  bd.classList.add('open'); document.body.style.overflow='hidden';
}
function closeModal(){
  const bd=document.getElementById('enquiry-modal'); if(!bd) return;
  bd.classList.remove('open'); document.body.style.overflow='';
}

// ── INIT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  const bd=document.getElementById('enquiry-modal');
  if(bd){ bd.addEventListener('click',e=>{ if(e.target===bd) closeModal(); }); }
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

  const form=document.getElementById('enquiry-form');
  if(form){ form.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=form.querySelector('.modal-submit');
    btn.textContent='Sent ✓'; btn.style.background='#4CAF50';
    setTimeout(()=>{ closeModal(); btn.textContent='Send Enquiry'; btn.style.background=''; form.reset(); },1800);
  }); }

  // Product page search redirects to gallery
  const si=document.getElementById('search-input');
  if(si && document.getElementById('product-content')){
    si.addEventListener('keypress',e=>{
      if(e.key==='Enter'&&si.value.trim())
        window.location.href=`index.html?q=${encodeURIComponent(si.value.trim())}`;
    });
  }

  initGallery();
  initProductPage();
});
