const one=s=>document.querySelector(s),menu=one('nav'),toggle=one('.mobile');
const show=o=>{menu.classList.toggle('open',o);toggle.setAttribute('aria-expanded',String(o));toggle.setAttribute('aria-label',o?'Close menu':'Open menu')};
toggle.addEventListener('click',()=>show(!menu.classList.contains('open')));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){show(false);toggle.focus()}});
one('#copy').addEventListener('click',async()=>{const m='info@trellisgate.co.uk';let t;try{await navigator.clipboard.writeText(m);t='Email address copied'}catch{t='Select and copy '+m}one('#copy').textContent=one('#copy-status').textContent=t;setTimeout(()=>one('#copy').textContent='Copy email address',4000)});
// Prices come from prices.json. The figures built into each page are the fallback.
if(one('[data-price]'))fetch('prices.json',{cache:'no-cache'}).then(r=>r.json()).then(p=>document.querySelectorAll('[data-price]').forEach(e=>{const v=p[e.dataset.price];if(typeof v==='number'&&v>=0)e.textContent='£'+v.toLocaleString('en-GB')})).catch(()=>{});
