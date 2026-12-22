(() => {
'use strict';
const localDate=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const nextDay=s=>{const [y,m,d]=s.split('-').map(Number);return localDate(new Date(y,m-1,d+1));};
for(const form of document.querySelectorAll('[data-ep-booking]')){
 const a=form.elements.checkin,b=form.elements.checkout,h=form.querySelector('[data-ep-nights]'),en=document.documentElement.lang==='en';
 const today=localDate(new Date());a.min=today;a.value=today;b.min=nextDay(today);b.value=b.min;
 function sync(){if(!a.value){h.textContent='';return;}b.min=nextDay(a.value);if(!b.value||b.value<a.value||b.value===a.value)b.value=b.min;
 const n=Math.round((Date.parse(b.value)-Date.parse(a.value))/86400000);h.textContent=Number.isFinite(n)&&n>0?(en?n+' night'+(n>1?'s':'')+' requested':n+' nuit'+(n>1?'s':'')+' demandée'+(n>1?'s':'')):'';}
 a.addEventListener('change',sync);b.addEventListener('change',sync);sync();
 form.addEventListener('submit',()=>{if(typeof window.va==='function')window.va('event',{name:'booking_search'});});
}
for(const card of document.querySelectorAll('.photo-card[role="button"]')){card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});}
for(const anchor of document.querySelectorAll('a[href*="wa.me"]')){if(!anchor.getAttribute('aria-label'))anchor.setAttribute('aria-label',document.documentElement.lang==='en'?'Contact via WhatsApp':'Contacter via WhatsApp');}
for(const el of document.querySelectorAll('[data-ep-action]')){
 const action=el.dataset.epAction;
 if(action.startsWith('language-'))el.addEventListener('click',()=>{try{localStorage.setItem('language_preference',action.split('-')[1]);}catch{}if(action.endsWith('-reload'))location.reload();});
 if(action==='local'||action==='home')el.addEventListener('click',()=>{location.href=action==='local'?'local.html':'index.html';});
}
})();
