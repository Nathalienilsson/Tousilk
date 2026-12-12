const config=window.TOUSILK_CONFIG;const products=config.products;const key='tousilk-cart-v1';
const money=n=>new Intl.NumberFormat('sv-SE',{style:'currency',currency:'SEK',maximumFractionDigits:0}).format(n);
const $=s=>document.querySelector(s);let cart={};try{cart=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{cart={}}
function showCartStatus(message = '', tone = '') {
  const status = $('#cart-status');
  status.dataset.tone = tone;
  status.textContent = message;
}
const save=()=>{localStorage.setItem(key,JSON.stringify(cart));renderCart();showCartStatus()};
function renderProductImage(product) {
  const primary = `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
  if (!product.secondaryImage) return primary;
  return `<button type="button" class="product-gallery-trigger" data-gallery="${product.id}" aria-label="Visa bilder på ${product.name}" aria-haspopup="dialog">
    ${primary}
    <img class="product-image-secondary" src="${product.secondaryImage}" alt="" loading="lazy">
  </button>`;
}
function renderProducts(){ $('#product-grid').innerHTML=products.map(p=>`<article class="product-card"><div class="product-image"><span class="product-badge">${p.badge}</span>${renderProductImage(p)}<button class="quick-add" data-add="${p.id}" ${p.stock<1?'disabled':''}>${p.stock<1?'Sold out':'Add to bag +'}</button></div><div class="product-details"><div><h3>${p.name}</h3><p>${p.subtitle}</p><small>${p.material} · ${p.size}</small></div><strong>${money(p.price)}</strong></div></article>`).join('');document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{const p=products.find(x=>x.id===b.dataset.add);const quantity = cart[p.id] || 0;
  openCart();
  if (quantity >= p.stock) {
    showCartStatus('Du har redan lagt till alla tillgängliga exemplar.', 'warning');
    return;
  }
  cart[p.id] = quantity + 1;
  save();
  showCartStatus(`${p.name} har lagts till i varukorgen.`, 'success');}))}
function renderCart(){let count=0,total=0;$('#cart-items').innerHTML=products.filter(p=>cart[p.id]>0).map(p=>{let q=Math.min(cart[p.id],p.stock);cart[p.id]=q;count+=q;total+=q*p.price;return `<div class="cart-item"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty"><button data-qty="${p.id}" data-delta="-1" aria-label="Minska antal">−</button><span>${q}</span><button data-qty="${p.id}" data-delta="1" aria-label="Öka antal">+</button></div></div><button class="remove" data-remove="${p.id}" aria-label="Ta bort">×</button></div>`}).join('')||'<p class="empty">Your bag is waiting for something lovely.</p>';$('#cart-count').textContent=`(${count})`;$('#drawer-count').textContent=`(${count})`;$('#cart-total').textContent=money(total);$('#checkout').disabled=count===0;$('#checkout-note').textContent=count===0?'Lägg till en sjal för att fortsätta.':'Betalning kräver konfigurerade Stripe Payment Links. För flera olika produkter: köp en i taget.';document.querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{const p=products.find(x=>x.id===b.dataset.qty);cart[p.id]=Math.max(0,Math.min(p.stock,(cart[p.id]||0)+Number(b.dataset.delta)));save()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{delete cart[b.dataset.remove];save()})}
function openCart(){$('#cart-backdrop').hidden=false;$('#cart-drawer').classList.add('open');$('#cart-drawer').setAttribute('aria-hidden','false');document.body.classList.add('no-scroll')}
function closeCart(){showCartStatus();$('#cart-backdrop').hidden=true;$('#cart-drawer').classList.remove('open');$('#cart-drawer').setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll')}
$('#cart-toggle').onclick=openCart;$('#cart-close').onclick=closeCart;$('#cart-backdrop').onclick=closeCart;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});
$('#checkout').onclick=()=>{const selected=products.filter(p=>cart[p.id]>0);if(!selected.length)return;const p=selected[0];if(!p.paymentLink){showCartStatus('Kassan är inte tillgänglig just nu.', 'error');return}if(selected.length>1||cart[p.id]>1){alert('Den här startversionen använder Stripe Payment Links: varje sjal köps separat. För en gemensam kassa behöver vi koppla på Shopify eller en Stripe-serverintegration.')}window.open(p.paymentLink,'_blank','noopener,noreferrer')};
$('#instagram-link').href=config.instagram;$('#instagram-footer').href=config.instagram;$('#year').textContent=new Date().getFullYear();renderProducts();renderCart();
const gallery = $('#product-gallery');
const galleryImage = $('#gallery-image');
let galleryProduct;
let galleryIndex = 0;
let touchStart;

function showGalleryImage(index) {
  galleryIndex = (index + 2) % 2;
  const isFlat = galleryIndex === 1;
  galleryImage.src = isFlat ? galleryProduct.secondaryImage : galleryProduct.image;
  galleryImage.alt = `${galleryProduct.name}, ${isFlat ? 'utbredd' : 'knuten'}`;
  $('#gallery-position').textContent = `${galleryIndex + 1} / 2`;
}

$('#product-grid').addEventListener('click', event => {
  const trigger = event.target.closest('[data-gallery]');
  if (!trigger) return;
  galleryProduct = products.find(product => product.id === trigger.dataset.gallery);
  $('#gallery-title').textContent = galleryProduct.name;
  showGalleryImage(0);
  gallery.showModal();
});

$('#gallery-prev').onclick = () => showGalleryImage(galleryIndex - 1);
$('#gallery-next').onclick = () => showGalleryImage(galleryIndex + 1);
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
  if (event.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
});

galleryImage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
}, {passive: true});
galleryImage.addEventListener('touchend', event => {
  if (!touchStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touchStart.clientX;
  const dy = end.clientY - touchStart.clientY;
  touchStart = undefined;
  if (!event.touches.length && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    showGalleryImage(galleryIndex + (dx < 0 ? 1 : -1));
  }
}, {passive: true});
galleryImage.addEventListener('touchcancel', () => { touchStart = undefined; });
