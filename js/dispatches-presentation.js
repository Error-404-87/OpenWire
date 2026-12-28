// Fork-only presentation. This module never changes the original news engine,
// article rules, live requests or routing. It paints public headline links
// while upstream processors finish, and respects saved source preferences.
import { getAllSources, isSourceEnabled, getDisabledSourceKeys, sourceDelivery, allowedGeneralArticle } from './feedRegistry.js';
import { applyStrategyToArticle } from './newsService.js';
import './dispatches-masthead-v3.js';

const sources = [
  ['New York Times','New York Times','https://unwall.app/www.nytimes.com/','nytimes.com'],
  ['USA Today','USA Today','https://unwall.app/eu.usatoday.com/','usatoday.com'],
  ['AP','AP News','https://apnews.com/','apnews.com'],
  ['Reuters','Reuters','https://www.reuters.com/','reuters.com'],
  ['NPR','NPR','https://www.npr.org/','npr.org'],
  ['NBC','NBC News','https://www.nbcnews.com/','nbcnews.com'],
  ['ABC','ABC News','https://abcnews.com/','abcnews.com'],
  ['CBS','CBS News','https://www.cbsnews.com/','cbsnews.com'],
  ['PBS NewsHour','PBS NewsHour','https://www.pbs.org/newshour/','pbs.org'],
  ['The Week','The Week','https://theweek.com/','theweek.com'],
  ['The Guardian','The Guardian','https://www.theguardian.com/international','theguardian.com'],
  ['BBC News','BBC News','https://www.bbc.com/news','bbc.com'],
  ['ProPublica','ProPublica','https://www.propublica.org/','propublica.org'],
  ['RumorGuard','RumorGuard','https://www.rumorguard.org/','rumorguard.org'],
  ['Addison Independent','Addison Independent','https://www.addisonindependent.com/','addisonindependent.com'],
  ['VTDigger','VTDigger','https://vtdigger.org/','vtdigger.org'],
  ['Seven Days','Seven Days','https://www.sevendaysvt.com/','sevendaysvt.com'],
  ['Free Press','Burlington Free Press','https://unwall.app/eu.burlingtonfreepress.com/','burlingtonfreepress.com'],
  ['Vermont Public','Vermont Public','https://www.vermontpublic.org/','vermontpublic.org'],
  ['WCAX','WCAX','https://www.wcax.com/','wcax.com'],
  ['NBC5','NBC5','https://www.mynbc5.com/','mynbc5.com'],
  ['FANGORIA','Fangoria','https://www.fangoria.com/','fangoria.com'],
  ['Rue Morgue','Rue Morgue','https://rue-morgue.com/','rue-morgue.com'],
  ['Bloody Disgusting','Bloody Disgusting','https://bloody-disgusting.com/','bloody-disgusting.com'],
  ['Dread Central','Dread Central','https://www.dreadcentral.com/','dreadcentral.com'],
  ['Shudder','Shudder','https://watch.shudder.com/grid?gridviewconfigid=bf281070-deae-401d-9cfe-b56b0234dc1b','shudder.com'],
  ['Collider','Collider','https://collider.com/','collider.com'],
  ['IndieWire','IndieWire','https://www.indiewire.com/','indiewire.com'],
  ['The Digital Bits','The Digital Bits','https://thedigitalbits.com/','thedigitalbits.com'],
  ['TV Insider','TV Insider','https://www.tvinsider.com/shows/calendar/','tvinsider.com'],
  ['Android Authority','Android Authority','https://www.androidauthority.com/','androidauthority.com'],
  ['Android Police','Android Police','https://www.androidpolice.com/','androidpolice.com'],
  ['The Verge','The Verge','https://www.theverge.com/','theverge.com'],
  ['SammyFans','SammyFans','https://www.sammyfans.com/','sammyfans.com'],
  ['9to5Google','9to5Google','https://9to5google.com/','9to5google.com'],
  ['XDA','XDA','https://www.xda-developers.com/','xda-developers.com'],
  ['Ars Technica','Ars Technica','https://arstechnica.com/','arstechnica.com'],
  ['Hackaday','Hackaday','https://hackaday.com/','hackaday.com'],
  ['The Register','The Register','https://www.theregister.com/','theregister.com'],
  ['ServeTheHome','ServeTheHome','https://www.servethehome.com/','servethehome.com'],
  ['Jeff Geerling','Jeff Geerling','https://www.jeffgeerling.com/','jeffgeerling.com'],
  ['selfh.st','selfh.st','https://selfh.st/','selfh.st'],
  ['Time Extension','Time Extension','https://www.timeextension.com/','timeextension.com'],
  ['Liliputing','Liliputing','https://liliputing.com/','liliputing.com'],
  ['Polygon','Polygon','https://www.polygon.com/','polygon.com'],
  ['GitHub','GitHub Blog','https://github.blog/','github.blog'],
  ['Mental Floss','Mental Floss','https://www.mentalfloss.com/','mentalfloss.com'],
  ['Smithsonian','Smithsonian','https://www.smithsonianmag.com/','smithsonianmag.com'],
  ['Public Domain Review','Public Domain Review','https://publicdomainreview.org/','publicdomainreview.org'],
  ['NASA','NASA','https://www.nasa.gov/','nasa.gov'],
];
const validURL = (input) => {
  try {const u = new URL(input); return ['https:', 'http:'].includes(u.protocol) ? u.href : '';} catch {return '';}
};
function el(tag, cls, txt) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (txt) node.textContent = txt;
  return node;
}
function day(value, full=false) {
  const date = new Date(value);
  if (Number.isNaN(+date)) return '';
  return date.toLocaleDateString('en-US',full ? {weekday:'long',month:'long',day:'numeric',year:'numeric'} : {month:'short',day:'numeric'});
}
function timestamp(value) {
  const date = new Date(value);
  return Number.isNaN(+date) ? '' : date.toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
}
function icon(domain) {
  const img = el('img','dispatches-source-icon');
  img.alt='';img.width=20;img.height=20;img.loading='lazy';img.decoding='async';
  img.src='https://www.google.com/s2/favicons?sz=64&domain='+encodeURIComponent(domain);
  img.addEventListener('error',()=>img.remove(),{once:true});return img;
}
const mastheadDate = document.getElementById('dispatchesDate');
if (mastheadDate) mastheadDate.textContent = day(new Date(),true);
const strip = document.getElementById('dispatchesSources');
if(strip) for(const [label,name,url,domain] of sources){
  const link = el('a','dispatches-source-link');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.title=name;link.dataset.publisher=name;
  const publisherDomain=({'abcnews.com':'abcnews.go.com','bbc.com':'bbc.co.uk'})[domain]||domain;
  const catalog=getAllSources().filter(feed=>feed.domain===publisherDomain && feed.enabled!==false);
  const direct=catalog.some(feed=>sourceDelivery(feed)==='publisher-rss');
  link.dataset.headlineSource=direct?'publisher-rss':catalog.length?'google-news-search':'link-only';
  link.setAttribute('aria-description',direct?'Publisher RSS source configured':catalog.length?'Publisher headlines via Google News search':'Website link only');

  link.append(icon(domain),el('span','',label));strip.append(link);
}
const edition = document.getElementById('dispatchesEdition');
const loading = document.getElementById('loadingState');
const error = document.getElementById('errorState');
const feed = document.getElementById('feedList');
const bar = document.getElementById('topicsBar');
let bundle={topics:{}};
let rendered = '';
const shown = (node) => !!node && !node.hidden && node.style.display!=='none';
function currentTopic(){
  const active=bar?.querySelector('.topic-pill.active')?.getAttribute('data-topic');
  return active || location.hash.slice(1).toUpperCase() || 'TOP';
}
function allowed(story){
  // Catalog entries are preferred; if preferences exclude the feed, omit it.
  if (story.feedUrl) return isSourceEnabled(story.feedUrl);
  const list=getAllSources();const hostname=new URL(story.url).hostname.replace(/^www\./,'');
  const matches=list.filter(s=>s.name?.toLowerCase()===story.source?.toLowerCase()||s.domain===hostname);
  if(matches.length)return matches.some(s=>isSourceEnabled(s));
  return !getDisabledSourceKeys().length;
}
function card(story,index,topic){
  const originalUrl=validURL(story.url); if(!originalUrl) return null;
  const article=applyStrategyToArticle({
    id:`dispatches-${topic}-${index}`,
    title:story.title,
    source:story.source,
    domain:new URL(originalUrl).hostname,
    originalUrl,
  });
  const container=el('article','dispatches-story');
  const a=el('a','dispatches-story-link');a.href=article.targetUrl||originalUrl;a.rel='noopener noreferrer';
  const pic=validURL(story.image);if(pic){
    const img=el('img','dispatches-story-photo');img.src=pic;img.alt='';img.loading=index<3?'eager':'lazy';img.decoding='async';img.referrerPolicy='no-referrer';
    container.classList.add('has-photo');img.addEventListener('error',()=>{img.remove();container.classList.remove('has-photo');},{once:true});a.append(img);
  }
  const inner=el('div','dispatches-story-inner');inner.append(el('span','dispatches-story-kicker',topic),el('h3','dispatches-story-title',story.title));
  const meta=el('div','dispatches-story-meta');const domain=new URL(originalUrl).hostname.replace(/^www\./,'');
  meta.append(icon(domain),el('span','',story.source),el('time','',day(story.date)));inner.append(meta);a.append(inner);
  const badge=el('button',`badge badge-${article.status} badge-action dispatches-story-strategy`,article.badge);
  badge.type='button';
  badge.title=`Change bypass rule for ${article.domain} (auto-saves)`;
  badge.setAttribute('aria-label',`Change bypass rule for ${article.domain}`);
  badge.addEventListener('click',(event)=>{
    event.preventDefault();
    event.stopPropagation();
    document.dispatchEvent(new CustomEvent('openwire:change-bypass-rule',{detail:article}));
  });
  container.append(a,badge);
  return container;
}
function paint(){
  if (!edition) return;
  const topic=currentTopic();
  const shouldShow=shown(loading) || shown(error);
  if(!shouldShow){edition.hidden=true;document.body.classList.remove('dispatches-edition-visible');rendered='';return;}
  let checkedAt=bundle.checkedAtByTopic?.[topic]||bundle.checkedAt;
  let available=bundle.topics?.[topic]||[];
  // The upstream engine already writes a local cache on successful fetch.
  // Read the latest local record without issuing another RSS request.
  try {
    const saved=JSON.parse(localStorage.getItem('openwire_live_cache_'+topic)||'null');
    if (saved?.timestamp>Date.parse(checkedAt||'1970-01-01') && saved.timestamp<=Date.now() && Array.isArray(saved.articles)){
      available=saved.articles.map(a=>({title:a.title,url:a.originalUrl||a.url||a.link,source:a.source||a.domain,date:a.pubDate,image:a.imageUrl,feedUrl:a.feedUrl})).filter(a=>a.title&&validURL(a.url)).slice(0,12);
      checkedAt=new Date(saved.timestamp).toISOString();
    }
  } catch {}
  const items=available.filter(s=>s&&typeof s.title==='string'&&validURL(s.url)&&allowed(s)&&allowedGeneralArticle({originalUrl:s.url,domain:s.domain,feedUrl:s.feedUrl},topic));
  if(!items.length){edition.hidden=true;document.body.classList.remove('dispatches-edition-visible');rendered='';return;}
  const identity=topic+'|'+checkedAt+'|'+items.map(s=>s.url).join('|');
  if (rendered!==identity){
    const head=el('div','dispatches-edition-head');head.append(el('span','dispatches-edition-label','Saved edition'),el('span','dispatches-edition-stamp',timestamp(checkedAt)+(Date.now()-Date.parse(checkedAt)>24*3600000?' · older headlines':'') ));
    const grid=el('div','dispatches-story-grid');
    const label=bar?.querySelector('.topic-pill.active')?.textContent?.trim()||topic;
    for(const [i,s] of items.entries()){const row=card(s,i,label);if(row)grid.append(row);}
    edition.replaceChildren(head,grid);rendered=identity;
  }
  edition.hidden=false;document.body.classList.add('dispatches-edition-visible');
}
if(edition){
  // Never wait for an RSS proxy before showing the previously checked edition.
  // URL is derived from the module itself, so GitHub Pages subpaths work.
  fetch(new URL('../data/dispatches-edition.json',import.meta.url),{cache:'no-cache',signal:AbortSignal.timeout(5000)})
   .then(r=>r.ok?r.json():null).then(d=>{if(d?.topics){bundle=d;paint();}}).catch(()=>{});
  const observer=new MutationObserver(paint);
  for(const node of [loading,error,feed,bar].filter(Boolean))
    observer.observe(node,{attributes:true,attributeFilter:['style','hidden','class'],subtree:node===bar,childList:node===bar});
  window.addEventListener('hashchange',paint);
  window.addEventListener('storage',paint);
  document.addEventListener('openwire:bypass-rules-changed',()=>{rendered='';paint();});
  paint();
}
