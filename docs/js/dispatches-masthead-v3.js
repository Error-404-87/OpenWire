// Fork-only masthead. No dependency on upstream feed fetching or article routing.
import {PUBLISHER_ART} from './dispatches-publisher-art.js';
import {installPublisherOrder} from './dispatches-publisher-order.js';
const q=id=>document.getElementById(id);

// Create the fork's new header without replacing any upstream dialog or control.
const critical=document.createElement('style');
critical.textContent='#dispatchesSources,#topicsBar{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;max-width:100%;min-width:0;white-space:nowrap;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;scrollbar-width:none}#dispatchesSources>a,#topicsBar>button{flex:0 0 auto;white-space:nowrap;scroll-snap-align:start}#dispatchesSources::-webkit-scrollbar,#topicsBar::-webkit-scrollbar{display:none}.menu-bmc-container,.bmc-btn-container,#bmc-wbtn{display:none!important}';
document.head.append(critical);
const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=new URL('../css/dispatches-masthead-v6.css',import.meta.url);document.head.append(sheet);
document.querySelector('.brand-logo')?.remove();
const title=document.querySelector('.brand-title');
if(title&&!title.querySelector('.dispatches-period')){const dot=document.createElement('span');dot.className='dispatches-period';dot.textContent='.';dot.setAttribute('aria-hidden','true');title.append(dot);}
const date=q('dispatchesDate');
if(date&&!q('dispatchesUpdated')){
 const meta=document.createElement('div');meta.className='dispatches-mastmeta';
 date.replaceWith(meta);meta.append(date);
 const updated=document.createElement('span');updated.id='dispatchesUpdated';updated.className='dispatches-updated';updated.setAttribute('role','status');updated.setAttribute('aria-live','polite');meta.append(updated);
}
const header=document.querySelector('.app-header .header-container');
const menu=document.querySelector('.header-menu-container');
if(header&&menu&&!q('dispatchesWeather')){
 const button=document.createElement('button');button.id='dispatchesWeather';button.className='dispatches-weather';button.type='button';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','dispatchesWeatherDialog');button.setAttribute('aria-label','Show Addison Vermont weather');
 button.innerHTML='<span id="dispatchesWeatherIcon" class="dispatches-weather-icon" aria-hidden="true">☁️</span><span class="dispatches-weather-copy"><b id="dispatchesWeatherNow">Addison, VT</b><small id="dispatchesWeatherSummary">Loading weather…</small><span id="dispatchesWeatherAlert" class="dispatches-weather-alert" hidden></span></span>';
 header.insertBefore(button,menu);
}
const publisherRail=q('dispatchesSources');
if(publisherRail&&!publisherRail.parentElement.classList.contains('dispatches-publisher-shell')){
 const shell=document.createElement('div');shell.className='dispatches-publisher-shell';publisherRail.replaceWith(shell);shell.append(publisherRail);
 const next=document.createElement('button');next.id='dispatchesMorePublishers';next.className='dispatches-rail-next';next.type='button';next.setAttribute('aria-label','More publishers');next.textContent='›';shell.append(next);
}
if(!q('dispatchesWeatherDialog')){
 const panel=document.createElement('dialog');panel.id='dispatchesWeatherDialog';panel.className='dispatches-weather-dialog';panel.setAttribute('aria-labelledby','dispatchesWeatherHeading');
 panel.innerHTML='<div class="dispatches-dialog-title"><h2 id="dispatchesWeatherHeading">Addison, Vermont</h2><button id="dispatchesWeatherClose" type="button" aria-label="Close weather">×</button></div><p id="dispatchesWeatherUpdated" class="dispatches-weather-updated"></p><div id="dispatchesWeatherDays" class="dispatches-weather-days"></div><p id="dispatchesWeatherNotices" class="dispatches-weather-notices"></p><p class="dispatches-weather-attribution">Forecast: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> · Alerts: <a href="https://www.weather.gov/btv/" target="_blank" rel="noopener noreferrer">National Weather Service</a></p>';
 document.body.append(panel);
}
// The original donation control is not shown on this personal fork.
document.querySelector('.menu-bmc-container')?.remove();
// Live structured metadata follows the site's current public URL after an account rename.
for(const script of document.querySelectorAll('script[type="application/ld+json"]')){
 try{const dat=JSON.parse(script.textContent);const base=new URL('../',import.meta.url).href;for(const node of dat['@graph']||[]){if(node.url)node.url=base;if(node['@id'])node['@id']=base+(node['@id'].split('#')[1]?'#'+node['@id'].split('#')[1]:'');}script.textContent=JSON.stringify(dat);}catch{}
}

const strip=q('dispatchesSources');
function decoratePublishers(){
 if(!strip)return;
 for(const a of strip.querySelectorAll('a')){
  if(a.dataset.decorated)continue;
  a.dataset.decorated='1';
  const name=a.title||a.textContent.trim();
  const key=name==='NBC5'?'WPTZ NBC5':name;
  const wordmark=PUBLISHER_ART[key],favicon=PUBLISHER_ART['favicon:'+key];
  const image=a.querySelector('img');
  if(wordmark||favicon){
   const im=image||document.createElement('img');
   im.src=wordmark||favicon;im.alt='';im.className=wordmark?'dispatches-wordmark':'dispatches-source-icon';
   im.removeAttribute('width');im.removeAttribute('height');im.loading='lazy';
   if(!image)a.prepend(im);
   if(wordmark){
    a.classList.add('dispatches-wordmark-link');
    im.addEventListener('error',()=>{im.remove();a.classList.remove('dispatches-wordmark-link');},{once:true});
   }
  }
  a.setAttribute('aria-label',name);
 }
}
if(strip){new MutationObserver(decoratePublishers).observe(strip,{childList:true});decoratePublishers();
 const setupOrder=new MutationObserver(()=>{if(strip.querySelector('a[data-publisher]')){setupOrder.disconnect();installPublisherOrder(strip);}});
 if(strip.querySelector('a[data-publisher]'))installPublisherOrder(strip);else setupOrder.observe(strip,{childList:true});
}
q('dispatchesMorePublishers')?.addEventListener('click',()=>{
 if(!strip)return;
 const atEnd=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-12;
 strip.scrollTo({left:atEnd?0:strip.scrollLeft+Math.max(160,strip.clientWidth*.77),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
const more=q('dispatchesMorePublishers');
function railPosition(){
 if(!strip||!more)return;
 const atEnd=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-12;
 more.textContent=atEnd?'‹':'›';
 more.setAttribute('aria-label',atEnd?'Return to first publishers':'More publishers');
}
if(strip){strip.addEventListener('scroll',railPosition,{passive:true});new ResizeObserver(railPosition).observe(strip);window.addEventListener('load',railPosition,{once:true});}
const status=q('feedUpdateStatus'),updated=q('dispatchesUpdated');
function reflectUpdate(){
 if(!status||!updated)return;
 const raw=status.textContent||'';
 const m=raw.match(/(Updated|Saved headlines from|Showing saved headlines from)\s+(\d{1,2}\/\d{1,2}\/\d{4},\s+\d{1,2}:\d{2}:\d{2}\s+[AP]M)/i);
 if(m){
  const d=new Date(m[2]);if(Number.isFinite(+d))updated.textContent=(m[1].toLowerCase()==='updated'?'Updated ':'Saved ')+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
 }else if(/checking|loading|unavailable|failed/i.test(raw)&&!updated.textContent)updated.textContent=/unavailable|failed/i.test(raw)?'Refresh unavailable':'Checking headlines…';
}
if(status){new MutationObserver(reflectUpdate).observe(status,{childList:true,characterData:true,subtree:true});reflectUpdate();}

const city={lat:44.08,lon:-73.31}; // public Addison town-area forecast, not a person’s coordinates
const weatherKey='dispatches_weather_addison_v1';
const maxAge=30*60*1000;
const params=new URLSearchParams({latitude:String(city.lat),longitude:String(city.lon),current:'temperature_2m,weather_code,is_day,wind_speed_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_gusts_10m_max,snowfall_sum',temperature_unit:'fahrenheit',wind_speed_unit:'mph',precipitation_unit:'inch',timezone:'America/New_York',forecast_days:'3'});
const forecastUrl='https://api.open-meteo.com/v1/forecast?'+params;
const alertsUrl='https://api.weather.gov/alerts/active?point='+city.lat+','+city.lon;
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const temp=v=>finite(v)?Math.round(v)+'°':'—';
function condition(code,day=true){
 if(code===0)return [day?'☀️':'🌙','Clear'];
 if(code===1||code===2)return[day?'🌤️':'☁️','Partly cloudy'];
 if(code===3)return['☁️','Cloudy'];
 if(code===45||code===48)return['🌫️','Fog'];
 if(code>=95)return['⛈️','Thunderstorms'];
 if(code===56||code===57||code===66||code===67)return['🌨️','Freezing precipitation'];
 if((code>=71&&code<=77)||code===85||code===86)return['❄️','Snow'];
 if((code>=51&&code<=65)||(code>=80&&code<=82))return['🌧️','Rain'];
 return['🌡️','Weather'];
}
function checked(){
 try{const c=JSON.parse(localStorage.getItem(weatherKey)||'null');return c?.forecast?.current&&Array.isArray(c.forecast.daily?.time)?c:null;}catch{return null;}
}
function dateLabel(value){
 const d=new Date(value+'T12:00:00');return Number.isFinite(+d)?d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}):value;
}
function draw(c){
 const f=c.forecast,d=f.daily,now=f.current;
 const [icon,label]=condition(now.weather_code,now.is_day===1),[dayIcon,dayLabel]=condition(d.weather_code[0]);
 q('dispatchesWeatherIcon').textContent=icon;
 q('dispatchesWeatherNow').textContent='Addison · '+temp(now.temperature_2m);
 q('dispatchesWeatherSummary').textContent='H '+temp(d.temperature_2m_max[0])+'  ·  L '+temp(d.temperature_2m_min[0])+'  ·  '+(dayLabel==='Clear'?label:dayLabel);
 const flagged=Array.isArray(c.alerts)&&c.alerts.length?c.alerts.slice(0,2).join(' · '):finite(d.wind_gusts_10m_max[0])&&d.wind_gusts_10m_max[0]>=25?'Wind gusts '+Math.round(d.wind_gusts_10m_max[0])+' mph':finite(d.snowfall_sum[0])&&d.snowfall_sum[0]>=.5?'Snow '+d.snowfall_sum[0].toFixed(1)+'″':'';
 q('dispatchesWeatherAlert').hidden=!flagged;q('dispatchesWeatherAlert').textContent=flagged;
 q('dispatchesWeatherUpdated').textContent='Forecast checked '+new Date(c.updatedAt).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+(Date.now()-c.updatedAt>maxAge?' · saved':'');
 const days=q('dispatchesWeatherDays');days.replaceChildren();
 for(let i=0;i<Math.min(3,d.time.length);i++){
  const [wx,description]=condition(d.weather_code[i]);const row=document.createElement('div');row.className='dispatches-weather-day';
  for(const [cls,text] of [['wx-day-label',dateLabel(d.time[i])],['wx-day-icon',wx],['wx-day-temp',temp(d.temperature_2m_max[i])+' / '+temp(d.temperature_2m_min[i])],['wx-day-detail',description],['wx-day-detail',finite(d.precipitation_probability_max[i])?'Precip. '+Math.round(d.precipitation_probability_max[i])+'%':''],['wx-day-detail',finite(d.wind_gusts_10m_max[i])?'Gusts '+Math.round(d.wind_gusts_10m_max[i])+' mph':'']]){
   if(!text)continue;const span=document.createElement('span');span.className=cls;span.textContent=text;row.append(span);
  }
  days.append(row);
 }
 q('dispatchesWeatherNotices').textContent=c.alerts===null?'NWS alert check unavailable. See the National Weather Service link.':c.alerts.length?c.alerts.join(' · '):'No active NWS alerts at last check.';
}
async function getJSON(url){const r=await fetch(url,{signal:AbortSignal.timeout(8000),cache:'no-store'});if(!r.ok)throw Error(String(r.status));return r.json();}
let request=null;
function refreshWeather(force=false){
 if(request)return request;const prior=checked();
 if(prior){draw(prior);if(!force&&Date.now()-prior.updatedAt<maxAge)return Promise.resolve(prior);}
 request=(async()=>{
  const [forecast,alerts]=await Promise.allSettled([getJSON(forecastUrl),getJSON(alertsUrl)]);
  if(forecast.status==='fulfilled'&&forecast.value.current&&forecast.value.daily?.time?.length){
   const notices=alerts.status==='fulfilled'&&Array.isArray(alerts.value.features)?alerts.value.features.map(x=>x.properties?.event).filter(Boolean):null;
   const c={updatedAt:Date.now(),forecast:forecast.value,alerts:notices};try{localStorage.setItem(weatherKey,JSON.stringify(c));}catch{} draw(c);return c;
  }
  if(prior){draw(prior);return prior;}
  q('dispatchesWeatherSummary').textContent='Forecast unavailable';q('dispatchesWeatherNotices').textContent='Weather provider unavailable. Open the National Weather Service for the forecast.';return null;
 })().finally(()=>request=null);return request;
}
const weather=q('dispatchesWeather'),dialog=q('dispatchesWeatherDialog');
if(weather&&dialog){
 weather.addEventListener('click',()=>{dialog.showModal();weather.setAttribute('aria-expanded','true');refreshWeather();});
 q('dispatchesWeatherClose')?.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>weather.setAttribute('aria-expanded','false'));
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 refreshWeather();
}
