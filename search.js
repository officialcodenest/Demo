import { debounce, qs } from './utils.js';
export function bindSearch(input, callback){if(!input)return;input.addEventListener('input',debounce(()=>callback(input.value.trim()),280));}
export function initGlobalSearch(){const form=qs('#global-search-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const q=form.querySelector('input').value.trim();location.href=`shop.html${q?`?q=${encodeURIComponent(q)}`:''}`;});}
