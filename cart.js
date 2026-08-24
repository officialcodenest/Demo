import { firebaseConfigured, auth, db, firebase } from './firebase.js';
import { getCurrentUser } from './auth.js';
import { getProductById, fetchProducts, productPrice } from './products.js';
import { qs, qsa, formatCurrency, toast, icon, refreshIcons } from './utils.js';
const KEY='codenest_cart';
const read=()=>JSON.parse(localStorage.getItem(KEY)||'[]'); const write=cart=>{localStorage.setItem(KEY,JSON.stringify(cart)); updateCartCount();};
export function getCart(){ return read(); }
export async function addToCart(id,quantity=1){ const cart=read(); const item=cart.find(x=>x.id===id); if(item) item.quantity+=quantity; else {const p=await getProductById(id); cart.push({id,quantity:1,name:p.name,price:productPrice(p),thumbnail:p.thumbnail});} write(cart); toast('Added to your cart'); return cart; }
export function removeFromCart(id){ write(read().filter(x=>x.id!==id)); }
export function updateQuantity(id,quantity){ const cart=read(); const item=cart.find(x=>x.id===id); if(item) item.quantity=Math.max(1,Number(quantity)||1); write(cart); }
export function clearCart(){write([]);}
export function cartTotals(){ const items=read(); const subtotal=items.reduce((s,i)=>s+i.price*i.quantity,0); return {items,subtotal,discount:0,tax:0,total:subtotal}; }
export function updateCartCount(){const n=read().reduce((s,i)=>s+i.quantity,0);qsa('.cart-count').forEach(el=>el.textContent=n);}
export function initCart(){ updateCartCount(); document.addEventListener('click',e=>{const add=e.target.closest('[data-add-cart]'); if(add){addToCart(add.dataset.addCart);} const remove=e.target.closest('[data-remove-cart]'); if(remove){removeFromCart(remove.dataset.removeCart); renderCartDrawer();} }); renderCartDrawer(); }
function renderCartDrawer(){ const drawer=qs('#cart-drawer'); if(!drawer) return; const {items,subtotal}=cartTotals(); drawer.innerHTML=`<div class="cart-drawer-head"><h2>Your cart</h2><button class="icon-button" data-close-cart aria-label="Close cart">${icon('x')}</button></div>${items.length?`<div class="stack cart-items">${items.map(i=>`<div class="cart-line"><img src="${i.thumbnail}" alt=""><div><strong>${i.name}</strong><small>${i.quantity} × ${formatCurrency(i.price)}</small></div><button class="icon-button" data-remove-cart="${i.id}" aria-label="Remove ${i.name}">${icon('trash-2')}</button></div>`).join('')}</div><div class="cart-total"><span>Subtotal</span><strong>${formatCurrency(subtotal)}</strong></div><a class="btn btn-primary mobile-full" href="checkout.html">Checkout ${icon('arrow-right')}</a>`:`<div class="empty">${icon('shopping-bag')}<h3>Your cart is quiet.</h3><p>Add a product to start building your stack.</p></div>`}`; refreshIcons(); }
export function openCart(){const d=qs('#cart-drawer'); if(d){d.classList.add('open');d.setAttribute('aria-hidden','false');}}
export function closeCart(){const d=qs('#cart-drawer'); if(d){d.classList.remove('open');d.setAttribute('aria-hidden','true');}}
document.addEventListener('click',e=>{if(e.target.closest('[data-open-cart]'))openCart();if(e.target.closest('[data-close-cart]'))closeCart();});
