const {chromium}=require('playwright'), fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve('docs'),base='https://dispatches.test/OpenWire/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']});
 try {
  const p=await b.newPage({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  // Freeze wall clock to the latest generated edition; no external feed access.
  const edition=JSON.parse(fs.readFileSync(path.join(root,'data/dispatches-edition.json'),'utf8'));
  await p.clock.setFixedTime(new Date(edition.checkedAt));
  let errors=[],network=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',async route=>{
   const url=route.request().url(); if(!url.startsWith(base)){network.push(url);return route.abort()}
   const rel=decodeURIComponent(url.slice(base.length).split(/[?#]/)[0])||'index.html';const file=path.resolve(root,rel);
   if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
   return route.fulfill({path:file});
  });
  await p.goto(base);await p.waitForFunction(()=>document.querySelectorAll('#dispatchesSources a[data-headline-source]').length===50);
  const counts=await p.evaluate(()=>Object.fromEntries(['publisher-rss','google-news-search','link-only'].map(k=>[k,document.querySelectorAll('#dispatchesSources a[data-headline-source="'+k+'"]').length])));
  assert.equal(counts['link-only'],0);
  const hidden=await p.evaluate(()=>[...document.querySelectorAll('#topicsBar [data-topic]')].map(x=>x.dataset.topic));
  for(const t of ['CANADA','BC','VANCOUVER','SPORTS','BUSINESS','FINANCE'])assert(!hidden.includes(t),'unexpected default '+t);
  for(const topic of ['TOP','US','ADDISON','VERMONT','HORROR','HISTORY']){
   await p.locator('#topicsBar [data-topic="'+topic+'"]').tap();
   await p.waitForFunction(()=>document.querySelector('#feedList')?.children.length>0&&document.querySelector('#loadingState')?.style.display==='none',{},{timeout:15000});
   const text=await p.locator('#feedList').innerText();
   const data=JSON.parse(fs.readFileSync(path.join(root,'data/news_'+topic.toLowerCase()+'.json'),'utf8'));
   assert(text.includes(data[0].title.slice(0,24)),'real snapshot first headline not drawn '+topic);
   assert((await p.locator('#feedUpdateStatus').innerText()).includes('Saved headlines'),'snapshot freshness not labelled');
   console.log(topic,data.length,'headlines',text.slice(0,95).replace(/\n/g,' '));
  }
  // A fresh public visitor sees setup only, never a private default URL.
  await p.locator('#menuToggleBtn').tap();
  await p.getByRole('button',{name:'Set Up Reminders'}).tap();
  assert.equal(await p.locator('#dispatchesPersonalDialog input[name=reminders]').inputValue(),'');
  await p.locator('#dispatchesPersonalDialog input[name=reminders]').fill('https://example.org/private-reminders');
  await p.getByRole('button',{name:'Save shortcuts'}).tap();
  await p.locator('#menuToggleBtn').tap();
  assert.equal(await p.getByRole('link',{name:'Open Reminders'}).getAttribute('href'),'https://example.org/private-reminders');
  assert.equal(await p.getByRole('link',{name:'Add note'}).getAttribute('href'),'https://example.org/private-reminders?add=1');
  assert(await p.evaluate(()=>localStorage.getItem('dispatches_personal_links_v1').includes('example.org/private-reminders')));
  assert.deepEqual(errors,[]);
  assert(!network.some(url=>url.includes('rss2json')||url.includes('feed2json')),'Fresh local snapshots should not use browser RSS services');
  console.log('PASS mobile real built page, 50 masthead links, default hidden topics, six actual snapshot tabs, no RSS proxy calls/errors',counts);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
