/* scripts.js - cart, rendering, helpers */
const CART_KEY = 'volt_cart_v2';

function formatPrice(n){ return n.toLocaleString('en-IN'); }
function loadCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)||'{}'); }catch{ return {}; } }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function addToCart(id,qty=1){
  const cart = loadCart();
  cart[id] = (cart[id]||0)+qty;
  saveCart(cart); updateCartCount(); toast('Added to cart');
}
function removeFromCart(id){
  const cart = loadCart(); if(cart[id]){ delete cart[id]; saveCart(cart); updateCartCount(); renderCart(); toast('Removed item'); }
}
function setCartQty(id,qty){
  const cart = loadCart();
  if(qty<=0) delete cart[id]; else cart[id]=qty;
  saveCart(cart); updateCartCount(); renderCart();
}
function clearCart(){ localStorage.removeItem(CART_KEY); updateCartCount(); renderCart(); }

function cartTotalItems(){ const c = loadCart(); return Object.values(c).reduce((s,v)=>s+v,0); }
function calculateTotals(){ const cart=loadCart(); let subtotal=0; for(const id in cart){ const p=getProductById(id); if(p) subtotal+=p.price*cart[id]; } const tax=Math.round(subtotal*0.05); const total=subtotal+tax; return {subtotal,tax,total}; }

function updateCartCount(){ const el = document.getElementById('cart-count'); if(el) el.textContent = cartTotalItems(); }

/* RENDERING */
function renderProducts(filter='all'){
  const container = document.getElementById('products'); if(!container) return;
  const list = (filter==='all') ? products : products.filter(p=>p.category===filter);
  renderProductsGrid(list,container);
  document.querySelectorAll('.chip').forEach(btn => { btn.onclick = ()=>{ document.querySelectorAll('.chip').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderProducts(btn.getAttribute('data-cat')); }; });
}

function renderProductsGrid(list,container){
  container.innerHTML = ''; if(!list.length){ container.innerHTML='<p class="small">No items found.</p>'; return; }
  list.forEach(p=>{
    const card = document.createElement('article'); card.className='product-card';
    card.innerHTML = `
      <a href="product.html?id=${p.id}" style="display:block"><img class="product-img" src="${p.image}" alt="${p.name}"></a>
      <div class="card-body">
        <a href="product.html?id=${p.id}" style="text-decoration:none"><h3>${p.name}</h3></a>
        <div class="price">₹ ${formatPrice(p.price)}</div>
        <div class="card-actions">
          <button class="btn" onclick="addToCart('${p.id}',1)">Add</button>
          <a class="btn" href="product.html?id=${p.id}">Details</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* CART PAGE RENDER */
function renderCart(){
  const el = document.getElementById('cart-items'); if(!el) return;
  const cart = loadCart(); el.innerHTML=''; const keys = Object.keys(cart);
  if(!keys.length){ el.innerHTML = '<p class="small">Your cart is empty. <a href="index.html">Shop now</a>.</p>';
    if(document.getElementById('subtotal')){ document.getElementById('subtotal').textContent='₹0'; document.getElementById('tax').textContent='₹0'; document.getElementById('total').textContent='₹0'; }
    return;
  }
  keys.forEach(id=>{
    const qty = cart[id]; const p = getProductById(id); if(!p) return;
    const item = document.createElement('div'); item.className='cart-row';
    item.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px">
        <img src="${p.image}" class="cart-thumb" alt="${p.name}">
        <div class="cart-info">
          <a href="product.html?id=${p.id}" style="text-decoration:none;color:inherit"><strong>${p.name}</strong></a>
          <div class="small">₹ ${formatPrice(p.price)} x <input type="number" min="0" value="${qty}" style="width:68px" onchange="setCartQty('${p.id}', parseInt(this.value)||0)"></div>
        </div>
      </div>
      <div class="cart-right">
        <div>₹ ${formatPrice(p.price * qty)}</div>
        <div style="display:flex;gap:8px"><button class="btn" onclick="removeFromCart('${p.id}')">Remove</button></div>
      </div>
    `;
    el.appendChild(item);
  });
  const totals = calculateTotals();
  if(document.getElementById('subtotal')) document.getElementById('subtotal').textContent = `₹${formatPrice(totals.subtotal)}`;
  if(document.getElementById('tax')) document.getElementById('tax').textContent = `₹${formatPrice(totals.tax)}`;
  if(document.getElementById('total')) document.getElementById('total').textContent = `₹${formatPrice(totals.total)}`;
}

/* small toast */
function toast(msg){
  const t = document.createElement('div'); t.textContent = msg;
  Object.assign(t.style,{position:'fixed',right:'20px',bottom:'20px',background:'linear-gradient(90deg,var(--neon-purple),var(--neon-cyan))',color:'#041018',padding:'10px 14px',borderRadius:'10px',boxShadow:'0 10px 30px rgba(7,208,214,0.08)',zIndex:9999,fontWeight:700});
  document.body.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(8px)'; },1400);
  setTimeout(()=>t.remove(),2000);
}

/* init helper for pages */
function initHome(){
  document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());
  renderProducts(); updateCartCount();
}
function initProduct(){
  document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());
  updateCartCount();
  const params = new URLSearchParams(location.search); const id = params.get('id'); const product = getProductById(id);
  if(!product){ document.getElementById('product-detail').innerHTML = '<p style="padding:20px">Product not found — <a href=\"index.html\">home</a></p>'; return; }
  const detailEl = document.getElementById('product-detail');
  detailEl.innerHTML = `
    <div class="product-card-large">
      <img class="product-img-large" src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <h1>${product.name}</h1>
        <p class="price">₹ ${formatPrice(product.price)}</p>
        <p class="desc">${product.description}</p>
        <div class="product-meta small"><strong>Category:</strong> ${product.category}</div>
        <div class="actions"><button class="btn primary" onclick="addToCart('${product.id}',1)">Add to cart</button> <a class="btn" href="index.html">Back</a></div>
      </div>
    </div>
  `;
  const similarList = products.filter(p=>p.category===product.category && p.id!==product.id).slice(0,4);
  renderProductsGrid(similarList, document.getElementById('similar'));
}
