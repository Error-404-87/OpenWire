// Local-only publisher ordering. Destinations and feeds remain unchanged.
const key='dispatches_publisher_order_v1';
export function reconcileOrder(defaults,saved){
 const valid=new Set(defaults);
 const result=[];
 for(const id of Array.isArray(saved)?saved:[])if(valid.has(id)&&!result.includes(id))result.push(id);
 for(const id of defaults)if(!result.includes(id))result.push(id);
 return result;
}
export function movePublisher(order,from,to){
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=order.length||to>=order.length)return [...order];
 const next=[...order];next.splice(to,0,next.splice(from,1)[0]);return next;
}
export function installPublisherOrder(strip){
 if(!strip||document.getElementById('dispatchesPublisherOrder'))return;
 const entries=[...strip.querySelectorAll('a[data-publisher]')];
 if(!entries.length)return;
 const links=new Map(entries.map(a=>[a.dataset.publisher,a]));
 const defaults=[...links.keys()];
 let saved;
 try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
 let current=reconcileOrder(defaults,saved),draft=[...current];
 function apply(){for(const name of current)strip.append(links.get(name));}
 apply();
 const menu=document.getElementById('headerMenuDropdown'),menuToggle=document.getElementById('menuToggleBtn');
 if(!menu||!menuToggle)return;
 const button=document.createElement('button');button.type='button';button.id='dispatchesPublisherOrder';button.className='menu-item-btn';button.setAttribute('aria-label','Reorder publisher logos');button.setAttribute('aria-haspopup','dialog');button.title='Reorder publisher logos';
 button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M14 7h6m-3-3 3 3-3 3M10 17H4m3-3-3 3 3 3"/></svg><span>Reorder Publisher Logos</span>';
 const topics=document.getElementById('openTopicsBtn');if(topics?.parentElement===menu)topics.after(button);else menu.append(button);
 const dialog=document.createElement('dialog');dialog.id='dispatchesPublisherOrderDialog';dialog.className='dispatches-order-dialog';dialog.setAttribute('aria-labelledby','dispatchesOrderTitle');
 dialog.innerHTML='<div class="dispatches-dialog-title"><h2 id="dispatchesOrderTitle">Publisher order</h2><button type="button" data-action="cancel" aria-label="Close publisher order">×</button></div><p>Use ↑ and ↓ to rearrange logos, or move one to first.</p><ol class="dispatches-order-list"></ol><p class="dispatches-order-status" role="status" aria-live="polite"></p><div class="dispatches-order-actions"><button type="button" data-action="reset">Reset order</button><button type="button" data-action="save">Save order</button></div>';
 document.body.append(dialog);
 const list=dialog.querySelector('ol'),status=dialog.querySelector('[role=status]');
 function render(focusName,focusAction){
  list.replaceChildren();
  for(const [i,name] of draft.entries()){
   const row=document.createElement('li');
   const text=document.createElement('span');text.textContent=(i+1)+'. '+name;row.append(text);
   for(const [action,label,description,disabled] of [['first','⇈','Move '+name+' to first',i===0],['up','↑','Move '+name+' up',i===0],['down','↓','Move '+name+' down',i===draft.length-1]]){
    const control=document.createElement('button');control.type='button';control.dataset.action=action;control.dataset.name=name;control.textContent=label;control.setAttribute('aria-label',description);control.disabled=disabled;row.append(control);
   }
   list.append(row);
  }
  if(focusName){const controls=[...list.querySelectorAll('button')];(controls.find(b=>b.dataset.name===focusName&&b.dataset.action===focusAction&&!b.disabled)||controls.find(b=>b.dataset.name===focusName&&!b.disabled))?.focus({preventScroll:true});}
 }
 button.addEventListener('click',()=>{if(menuToggle.getAttribute('aria-expanded')==='true')menuToggle.click();draft=[...current];status.textContent='';render();dialog.showModal();});
 dialog.addEventListener('click',e=>{
  const action=e.target.closest('button')?.dataset.action;
  if(action==='cancel'){dialog.close();return;}
  if(action==='reset'){draft=[...defaults];render();status.textContent='Default order restored. Save to apply.';return;}
  if(action==='save'){current=[...draft];apply();try{localStorage.setItem(key,JSON.stringify(current))}catch{}strip.scrollLeft=0;dialog.close();return;}
  const name=e.target.closest('button')?.dataset.name;
  const from=draft.indexOf(name);
  if(from<0||!['first','up','down'].includes(action))return;
  const to=action==='first'?0:action==='up'?from-1:from+1;
  draft=movePublisher(draft,from,to);render(name,action);status.textContent=name+' is now number '+(draft.indexOf(name)+1)+'.';
 });
 dialog.addEventListener('close',()=>menuToggle.focus({preventScroll:true}));
}
