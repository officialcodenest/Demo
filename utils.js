export const qs = (s, root=document) => root.querySelector(s);
export const qsa = (s, root=document) => [...root.querySelectorAll(s)];
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const escapeHtml = (value='') => String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
export const formatCurrency = (value, currency='USD') => new Intl.NumberFormat('en-US',{style:'currency',currency,maximumFractionDigits:0}).format(Number(value||0));
export const debounce = (fn, wait=280) => { let timer; return (...args) => { clearTimeout(timer); timer=setTimeout(()=>fn(...args),wait); }; };
export const getParam = key => new URLSearchParams(location.search).get(key);
export const pageName = () => document.body.dataset.page || 'home';
let toastTimer;
export function toast(message, type='success') { const el=qs('#toast'); if(!el) return; el.querySelector('span').textContent=message; el.querySelector('i').setAttribute('data-lucide',type==='error'?'alert-circle':'check-circle-2'); el.classList.add('show'); if(window.lucide) window.lucide.createIcons(); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),3200); }
export const icon = name => `<i data-lucide="${name}"></i>`;
export function refreshIcons(){ if(window.lucide) window.lucide.createIcons(); }
