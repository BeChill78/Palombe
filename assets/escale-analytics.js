(() => {
'use strict';
const id='G-SPWLSZRKDF', key='ep_analytics_consent_v1', maxAge=180*864e5;
const en=document.documentElement.lang==='en', t=(fr,english)=>en?english:fr;
let active=false, loaded=false;
function read(){try{const p=JSON.parse(localStorage.getItem(key));return p&&Date.now()-p.at<maxAge?p.choice:null;}catch{return null;}}
function write(choice){try{localStorage.setItem(key,JSON.stringify({choice,at:Date.now()}));}catch{}}
function start(){if(loaded)return;loaded=true;active=true;window['ga-disable-'+id]=false;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
 window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 window.gtag('js',new Date());
 let ref='';try{const r=new URL(document.referrer);ref=r.origin+r.pathname;}catch{}
 window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:ref});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(script);}
function stop(){active=false;window['ga-disable-'+id]=true;
 if(window.gtag)window.gtag('consent','update',{analytics_storage:'denied'});
 for(const cookie of document.cookie.split(';')){const name=cookie.split('=')[0].trim();if(/^_ga(?:_|$)/.test(name)){for(const domain of ['',location.hostname,'.'+location.hostname])document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax'+(domain?'; Domain='+domain:'');}}}
function track(method){if(active&&window.gtag)window.gtag('event','booking_intent',{booking_method:method,transport_type:'beacon'});}
document.addEventListener('submit',e=>{if(e.target.matches('form[data-ep-booking]'))track('availability_form');});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href);if(u.hostname==='beds24.com'&&u.pathname==='/booking.php')track('calendar_link');}catch{}});
const style=document.createElement('style');style.textContent='.ep-consent{position:fixed;z-index:10000;bottom:1rem;left:1rem;right:1rem;max-width:560px;margin:0 auto;background:#fff;color:#202720;border:1px solid #d5dad4;border-radius:12px;padding:18px;font:15px/1.5 system-ui,sans-serif;box-shadow:0 6px 30px #0005}.ep-consent[hidden]{display:none}.ep-consent p{margin:0 0 12px}.ep-consent a{color:#263d30;text-decoration:underline}.ep-consent-actions{display:flex;flex-wrap:wrap;gap:8px}.ep-consent-actions button{flex:1;min-width:120px;background:#fff;color:#243b2b;border:1px solid #243b2b;padding:10px 12px;border-radius:6px;cursor:pointer;font:inherit}.ep-consent-actions button:focus-visible,.ep-consent-settings:focus-visible{outline:2px solid #c29432;outline-offset:3px}.ep-consent-settings{display:block;margin:12px auto;color:inherit;text-decoration:underline;background:transparent;border:0;padding:10px;cursor:pointer;font:14px system-ui}';document.head.append(style);
const panel=document.createElement('section');panel.className='ep-consent';panel.hidden=true;panel.setAttribute('aria-label',t('Préférences de confidentialité','Privacy preferences'));
const p=document.createElement('p');p.textContent=t('Nous utilisons Google Analytics uniquement avec votre accord pour mesurer les visites et les accès à la réservation. Refuser ne change rien à votre réservation. Votre choix est mémorisé pendant six mois. ','With your permission, we use Google Analytics to measure visits and booking-page clicks. Declining does not affect your booking. Your choice is saved for six months. ');
const info=document.createElement('a');info.href='https://policies.google.com/technologies/partner-sites?hl='+ (en?'en':'fr');info.target='_blank';info.rel='noopener noreferrer';info.textContent=t('Utilisation des données par Google','How Google uses data');p.append(info);
const actions=document.createElement('div');actions.className='ep-consent-actions';
function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;}
actions.append(button(t('Tout refuser','Decline all'),()=>{const was=loaded;write('denied');stop();panel.hidden=true;if(was)location.reload();}),button(t('Accepter les statistiques','Accept analytics'),()=>{write('granted');start();panel.hidden=true;}));
panel.append(p,actions);document.body.append(panel);
const settings=button(t('Préférences de confidentialité','Privacy preferences'),()=>{panel.hidden=false;actions.querySelector('button').focus();});settings.className='ep-consent-settings';(document.querySelector('footer')||document.body).append(settings);
const choice=read();if(choice==='granted')start();else if(choice!=='denied')panel.hidden=false;
})();