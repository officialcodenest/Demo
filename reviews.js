import { qs, toast, refreshIcons } from './utils.js';
export function initReviews(){const form=qs('#review-form');if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();toast('Review saved locally for this demo. Firebase moderation will connect in Phase 7.');form.reset();});refreshIcons();}
