const one=s=>document.querySelector(s),menu=one('nav'),toggle=one('.mobile');
const show=o=>{menu.classList.toggle('open',o);toggle.setAttribute('aria-expanded',String(o));toggle.setAttribute('aria-label',o?'Close menu':'Open menu')};
toggle.addEventListener('click',()=>show(!menu.classList.contains('open')));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){show(false);toggle.focus()}});
one('#copy').addEventListener('click',async()=>{const m='info@trellisgate.co.uk';let t;try{await navigator.clipboard.writeText(m);t='Email address copied'}catch{t='Select and copy '+m}one('#copy').textContent=one('#copy-status').textContent=t;setTimeout(()=>one('#copy').textContent='Copy email address',4000)});
// Services carousel: moves only when someone asks it to
const track=one('#track');if(track){const bays=[...track.children],prev=one('#prev'),next=one('#next'),tabs=[...document.querySelectorAll('.tabs button')],pad=()=>parseFloat(getComputedStyle(track).scrollPaddingInlineStart)||0,go=i=>track.scrollTo({left:bays[Math.max(0,Math.min(i,bays.length-1))].offsetLeft-track.offsetLeft-pad(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const see=()=>{const L=track.getBoundingClientRect(),v=bays.map((b,i)=>{const r=b.getBoundingClientRect();return r.left>=L.left-8&&r.right<=L.right+8?i:-1}).filter(i=>i>=0);return v.length?v:[Math.round(track.scrollLeft/(bays[1].offsetLeft-bays[0].offsetLeft))]};
let want=null;const upd=()=>{const v=see(),a=v[0],z=v[v.length-1];one('#where').textContent=a===z?`${a+1} of ${bays.length}`:`${a+1} to ${z+1} of ${bays.length}`;prev.disabled=track.scrollLeft<8;next.disabled=track.scrollLeft+track.clientWidth>track.scrollWidth-8;const g=want??bays[a].dataset.g;tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.g===g)))};
const step=()=>innerWidth<900?1:2;prev.onclick=()=>{want=null;go(see()[0]-step())};next.onclick=()=>{want=null;go(see()[0]+step())};tabs.forEach(t=>t.onclick=()=>{want=t.dataset.g;go(bays.findIndex(b=>b.dataset.g===want));upd()});
let q;track.addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(upd,90)},{passive:true});track.addEventListener('pointerdown',()=>want=null);track.addEventListener('wheel',()=>want=null,{passive:true});addEventListener('resize',upd);
track.addEventListener('keydown',e=>{if(e.target!==track)return;if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});upd()}
// Prices come from prices.json. The figures built into each page are the fallback.
if(one('[data-price]'))fetch('prices.json',{cache:'no-cache'}).then(r=>r.json()).then(p=>document.querySelectorAll('[data-price]').forEach(e=>{const v=p[e.dataset.price];if(typeof v==='number'&&v>=0)e.textContent='£'+v.toLocaleString('en-GB')})).catch(()=>{});
