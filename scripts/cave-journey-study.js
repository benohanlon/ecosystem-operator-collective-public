/* One painting owns the recessed nav and its descending floor. */
(() => {
 const layer=document.createElement('div');layer.className='cave-journey-study';layer.setAttribute('aria-hidden','true');document.body.prepend(layer);
 const box=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top+scrollY,w:r.width,h:r.height}};
 let pending=false;
 function draw(){
  pending=false;
  const W=document.documentElement.clientWidth,footer=document.querySelector('footer'),H=footer.offsetTop+footer.offsetHeight;
  const mobile=matchMedia('(max-width:58rem)').matches,reading=box(document.querySelector('.profile'));
  const chamber=box(document.querySelector('.profile-kit-recess')),anchor=box(document.querySelector('.cave-anchor'));
  const axis=anchor.x+anchor.w/2,sourceFloor=250;
  // Shared source row joins the responsive nav chamber to a proportional shaft.
  // The chamber is a shallow architectural band; the descent retains its painted proportions.
  const masterW=Math.max(mobile?1100:1400,W*1.3),scale=masterW/1536;
  const masterY=chamber.y,lowerH=(1024-sourceFloor)*scale,masterH=chamber.h+lowerH,topCrop=mobile?70:0;
  const pad=mobile?8:20,wall=mobile?8:Math.min(75,Math.max(12,reading.x*.32));
  const start=chamber.y+chamber.h-16;
  const safe=[...document.querySelectorAll('main > header,.profile > *,main > details,footer')].filter(e=>e.getBoundingClientRect().height>0).map(box);
  const masks=safe.map(r=>`<rect x="${r.x-pad}" y="${r.y-8}" width="${r.w+2*pad}" height="${r.h+16}" rx="18" fill="black" filter="url(#copy-edge-soften)"/>`).join('');
  const pts=[];for(let y=start;y<H+180;y+=140){const t=y-start;pts.push([wall*(.77+.13*Math.sin(t*.0037)+.07*Math.sin(t*.011)),y]);}
  const left=`M0 ${start} L`+pts.map(([x,y])=>[x,y].join(' ')).join(' L')+` L0 ${H+180} Z`;
  const right=`M${W} ${start} L`+pts.map(([x,y])=>[W-x*.91,y].join(' ')).join(' L')+` L${W} ${H+180} Z`;
  layer.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="presentation"><defs>
   <filter id="copy-edge-soften" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="12"/></filter><linearGradient id="edge-tile-fade" x2="0" y2="1"><stop stop-color="black"/><stop offset=".15" stop-color="white"/><stop offset=".85" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
   <mask id="edge-tile-mask"><rect width="190" height="650" fill="url(#edge-tile-fade)"/></mask>
   <pattern id="unified-edge-rock" width="190" height="650" patternUnits="userSpaceOnUse"><g mask="url(#edge-tile-mask)"><svg width="190" height="650" viewBox="0 270 190 650"><image href="./assets/cave-unified-book-descent-v1.png" width="1536" height="1024"/></svg></g></pattern>
   <linearGradient id="master-edge-fade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white"/><stop offset=".15" stop-color="white"/><stop offset=".8" stop-color="black"/><stop offset="1" stop-color="black"/></linearGradient>
   <mask id="master-blend" maskUnits="userSpaceOnUse"><rect x="${axis-(mobile?65:105)}" y="${chamber.y+chamber.h-8}" width="${mobile?130:210}" height="${mobile?100:190}" fill="url(#master-edge-fade)" filter="url(#copy-edge-soften)"/></mask>
   <mask id="foreground-copy"><rect y="${chamber.y}" width="${W}" height="${H-chamber.y}" fill="white"/>${masks}</mask>
   </defs><g mask="url(#foreground-copy)"><g fill="url(#unified-edge-rock)" opacity=".25"><path d="${left}"/><path d="${right}"/></g></g></svg>`;
  document.body.classList.add('unified-cave-ready');
  Object.assign(layer.dataset,{viewport:W,entryX:axis,frameX:W/2,floorY:chamber.y+chamber.h,masterFloorY:chamber.y+chamber.h,mobile,wallWidth:wall,artScale:scale});
 }
 function refresh(){if(!pending){pending=true;requestAnimationFrame(draw)}}
 window.addEventListener('resize',refresh);window.addEventListener('load',refresh);document.fonts?.ready.then(refresh);
 const observer=new ResizeObserver(refresh);for(const e of document.querySelectorAll('main,.profile-global-header,footer'))observer.observe(e);
 document.addEventListener('toggle',refresh,true);draw();
})();
