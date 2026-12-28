import assert from 'node:assert/strict';
import {test, beforeEach} from 'node:test';
import {readFileSync} from 'node:fs';
import {FEED_CATALOG} from '../js/feedCatalog.js';
import {getDisabledSourceKeys, isSourceEnabled, setSourcesEnabled, getFeedsForTopic, resetFeedsToDefault} from '../js/feedRegistry.js';
import {fetchTopHeadlines, saveLiveCache} from '../js/newsService.js';
import {weaveFeeds} from '../js/feedWeaver.js';
const storage=new Map();
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
beforeEach(()=>{storage.clear();resetFeedsToDefault()});
const json=(d,status=200)=>new Response(JSON.stringify(d),{status,headers:{'content-type':'application/json'}});
const feedDomain=d=>({'abcnews.com':'abcnews.go.com','bbc.com':'bbc.co.uk'})[d]||d;
test('every masthead publisher has a configured, enabled, relevant headline feed',()=>{
 const masthead=readFileSync(new URL('../js/dispatches-presentation.js',import.meta.url),'utf8');
 const list=Array.from(masthead.matchAll(/^\s*\['[^']+','[^']+','https?:\/\/[^']+','([^']+)'\],?$/gm),m=>m[1]);
 assert.equal(list.length,50);
 for(const d of list) assert(FEED_CATALOG.some(s=>s.enabled&&s.domain===feedDomain(d)&&s.topics.length&&s.url),'missing '+d);
 for(const f of FEED_CATALOG)if(f.enabled&&f.url.includes('news.google.com/rss/search'))assert(f.delivery==='google-news-search','fallback not labelled '+f.id);
 assert(!getFeedsForTopic('TOP').some(f=>['cnbc.com','cbc.ca','globalnews.ca'].includes(f.domain)));
});
test('one publisher search can be disabled without disabling the other or Google primary',()=>{
 const a=FEED_CATALOG.find(f=>f.id==='dispatch_bloody'),b=FEED_CATALOG.find(f=>f.id==='dispatch_bfp');
 setSourcesEnabled([a],false);
 assert.equal(isSourceEnabled(a),false); assert.equal(isSourceEnabled(b),true); assert.equal(isSourceEnabled('https://news.google.com/rss'),true);
 assert(getDisabledSourceKeys().includes(new URL(a.url).href));
});
test('a stale TOP legacy snapshot must not conceal the newer topic snapshot',async t=>{
 const now=new Date().toISOString(),old=new Date(Date.now()-96*3600000).toISOString();
 t.mock.method(globalThis,'fetch',async input=>{
  if(String(input)==='./news.json')return json([{title:'Older news',originalUrl:'https://news.example/old',fetchedAt:old}]);
  if(String(input)==='./data/news_top.json')return json([{title:'Fresh topic snapshot',originalUrl:'https://news.example/new',fetchedAt:now}]);
  return json({},503)
 });
 const result=await fetchTopHeadlines('TOP');
 assert.equal(result[0].title,'Fresh topic snapshot');
});
test('publisher-level queues share quotas and avoid multiple feeds from dominating',()=>{
 const make=(name,n)=>({id:name+n,title:name+' dispatch item '+n,domain:name+'.example',originalUrl:'https://'+name+'.example/'+n});
 const groups=[{feedConfig:{name:'A edition 1',domain:'alpha.example',maxArticles:2},articles:[make('alpha',1),make('alpha',2)]},{feedConfig:{name:'A edition 2',domain:'alpha.example',maxArticles:2},articles:[make('alpha',3),make('alpha',4)]},{feedConfig:{name:'B',domain:'beta.example',maxArticles:2},articles:[make('beta',1),make('beta',2)]},{feedConfig:{name:'C',domain:'gamma.example',maxArticles:2},articles:[make('gamma',1),make('gamma',2)]}];
 const articles=weaveFeeds([],groups,{leadAnchorCount:0,maxTotalArticles:6,cadenceInterval:1});
 assert.equal(articles.filter(a=>a.domain==='alpha.example').length,2);
 assert.equal(new Set(articles.slice(0,3).map(a=>a.domain)).size,3);
});
