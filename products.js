import { db, firebase, firebaseConfigured } from './firebase.js';
import { escapeHtml, formatCurrency, icon, refreshIcons } from './utils.js';
const img = type => `product-${type}.svg`;
const names = [
  ['LaunchKit SaaS UI','Website Templates','blue',129,'A polished SaaS launch system with conversion-first sections.'],
  ['OpsPilot Admin','Software','green',89,'A calm operations cockpit for small product teams.'],
  ['Nexa Commerce','E-commerce','orange',149,'A premium storefront foundation for digital sellers.'],
  ['FlowForge Automations','AI Tools','purple',79,'Connect intake, routing and follow-up without busywork.'],
  ['Signal Portfolio','Website Templates','teal',69,'A cinematic portfolio system for makers and studios.'],
  ['Atlas CMS Blocks','Software','blue',99,'Modular content blocks for teams who ship weekly.'],
  ['Invoice Orbit','Business Tools','orange',59,'Simple client billing with a better information hierarchy.'],
  ['Support Desk Pro','Software','red',119,'A focused support console with useful triage states.'],
  ['Vision AI Writer','AI Tools','purple',49,'Turn rough briefs into structured first drafts quickly.'],
  ['Mono Studio','Website Templates','teal',89,'A stripped-back creative studio template with teeth.'],
  ['DeployDeck','Software','blue',109,'Release notes, environments and checks in one surface.'],
  ['PromptRail','AI Tools','purple',39,'Reusable prompt workflows for teams and operators.'],
  ['Cartograph Maps','Website Templates','green',79,'A spatial case-study template for complex work.'],
  ['Ledger Lite','Business Tools','orange',55,'A lightweight finance view for service businesses.'],
  ['Pulse CRM','Software','red',139,'A relationship-first CRM for small sales teams.'],
  ['BriefBuilder','AI Tools','purple',45,'Generate usable creative briefs from a few sharp answers.'],
  ['Northstar Agency','Website Templates','teal',99,'A confident agency site with case-study storytelling.'],
  ['Webhook Watch','Software','blue',79,'Monitor integrations with signal, not panic.'],
  ['Review Radar','AI Tools','purple',59,'Cluster customer feedback into decisions your team can use.'],
  ['Afterglow Events','Website Templates','orange',109,'A polished event experience built for conversion.'],
  ['Formlane','Software','green',75,'High-intent forms with routing and clean handoffs.'],
  ['Model Monitor','AI Tools','purple',119,'Track AI output quality before customers do.'],
  ['FrameShift','Website Templates','blue',85,'A visual product landing page with editorial pacing.'],
  ['Access Ledger','Software','red',95,'A clear audit trail for access, roles and approvals.'],
  ['DeskMate AI','AI Tools','purple',35,'A practical assistant for repetitive support work.'],
  ['Pixel Foundry','Website Templates','teal',129,'A flexible digital studio system for bold launches.'],
  ['Release Room','Software','blue',89,'A shared command center for product releases.'],
  ['QueryCraft','AI Tools','purple',65,'A smarter query workspace for operators and analysts.'],
  ['Marketline','Website Templates','orange',119,'A marketplace storefront with room to grow.'],
  ['Policy Pulse','Software','green',69,'Turn internal policies into searchable daily guidance.']
];
export const demoProducts = names.map((x,i)=>({id:`demo-${i+1}`,slug:x[0].toLowerCase().replace(/[^a-z0-9]+/g,'-'),name:x[0],category:x[1],art:x[2],price:x[3],salePrice:i%4===0?Math.round(x[3]*.8):null,currency:'USD',thumbnail:img(x[2]),shortDescription:x[4],description:`${x[4]} Designed for teams that care about the details, with a focused workflow and a clean path from first click to shipped outcome.`,features:['Responsive layout system','Accessible interaction states','Practical content structure','Ready for customization'],requirements:['Modern browser','Basic HTML/CSS/JS knowledge','Firebase optional for the demo'],version:'1.0.0',compatibility:'Modern browsers',license:'Commercial single project',rating:4.7-(i%4)*.1,reviewCount:18+i*7,featured:i<6,popular:i%3===0,status:'published',createdAt:Date.now()-i*86400000,updatedAt:Date.now()}));
let cache=null;
export async function fetchProducts({limitCount=60}={}) { if(cache) return cache; if(firebaseConfigured){ try { const q=firebase.query(firebase.collection(db,'products'),firebase.where('status','==','published'),firebase.orderBy('createdAt','desc'),firebase.limit(limitCount)); const snap=await firebase.getDocs(q); cache=snap.docs.map(d=>({id:d.id,...d.data()})); if(cache.length) return cache; } catch(e){ console.warn('Firestore products unavailable, using demo catalog.',e.message); } } cache=demoProducts; return cache; }
export async function getProductById(id){ const products=await fetchProducts(); return products.find(p=>p.id===id || p.slug===id) || products[0]; }
export function productPrice(product){ return product.salePrice ?? product.price; }
export function renderProductCard(p){ const sale=p.salePrice && p.salePrice<p.price; return `<article class="product-card" data-id="${escapeHtml(p.id)}"><img class="product-art" loading="lazy" src="${escapeHtml(p.thumbnail||img('blue'))}" alt="${escapeHtml(p.name)} product preview"><div class="product-body"><div class="product-top"><div><span class="badge">${escapeHtml(p.category)}</span><h3 class="product-title">${escapeHtml(p.name)}</h3></div><button class="heart-toggle" data-wishlist="${escapeHtml(p.id)}" aria-label="Add ${escapeHtml(p.name)} to wishlist">${icon('heart')}</button></div><p class="product-desc">${escapeHtml(p.shortDescription||'A premium CodeNest digital product.')}</p><div class="rating">${icon('star')} ${Number(p.rating||0).toFixed(1)} <span>(${p.reviewCount||0} reviews)</span></div><div class="price-row"><strong class="price">${formatCurrency(productPrice(p),p.currency||'USD')}</strong>${sale?`<span class="old-price">${formatCurrency(p.price,p.currency||'USD')}</span><span class="badge success">-${Math.round((1-p.salePrice/p.price)*100)}%</span>`:''}</div><div class="product-actions"><a class="btn btn-ghost" href="product.html?id=${encodeURIComponent(p.id)}">Details</a><button class="btn btn-primary" data-add-cart="${escapeHtml(p.id)}">${icon('shopping-bag')} Add</button></div></div></article>`; }
export function clearProductCache(){ cache=null; }
