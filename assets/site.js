(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)');
// menu
const menu=$('#menu');$('.menu-btn').onclick=()=>{menu.showModal();document.documentElement.style.overflow='hidden'};
menu.addEventListener('close',()=>document.documentElement.style.overflow='');$('.menu-close').onclick=()=>menu.close();
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close()});
// top bar turns solid once the page moves, so it never sits on the text
const top=$('.top'),stick=()=>top.classList.toggle('stuck',scrollY>12);addEventListener('scroll',stick,{passive:true});stick();
// hero film
const v=$('#hv'),vp=$('[data-vp]');if(v){const set=()=>{vp.classList.toggle('off',v.paused);vp.setAttribute('aria-label',v.paused?'Play video':'Pause video')};
v.onplay=v.onpause=set;vp.onclick=()=>v.paused?v.play():v.pause();if(!still.matches)v.play().catch(set);set()}
// hero film framing: each scene keeps one face inside the band of the symbol.
// [start, zoom, target x, target y, [time, face x, face y]...], face in 0-1 of the frame, target in 0-1 of the box.
// Where a shifted frame no longer reaches an edge, its mirror image fills the gap.
if(v){const cut=[
[0],[3.22,.88,.485,.485,[3.4,.41,.25],[4.1,.43,.24],[4.8,.44,.25]],
[4.82,1,.865,.15,[4.9,.395,.135],[5.4,.385,.135],[5.9,.375,.13],[6.8,.4,.13]],[6.85],
[9.22,.88,.485,.485,[9.4,.43,.21],[11,.43,.21]],
[11.05,.95,.485,.485,[11.3,.47,.2]],
[11.485,.88,.485,.485,[12.8,.52,.2],[14.1,.52,.2]],
[14.12,.8,.485,.49,[14.3,.51,.22],[16.3,.51,.22]],
[16.32,1,.485,.485,[16.5,.54,.3],[17.4,.535,.29]],
[18.285,.86,.865,.16,[18.4,.6,.2],[19.2,.56,.2],[19.9,.55,.2]],
[19.92,.88,.485,.485,[20.1,.72,.29],[20.9,.73,.3],[21.7,.73,.29]],[21.75]];
const c=document.createElement('canvas'),x=c.getContext('2d');c.className='hv-c';v.after(c);
const at=(k,t)=>{let i=0;while(i<k.length-2&&t>k[i+1][0])i++;const a=k[i],b=k[i+1]||a,m=b===a?0:Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));return[a[1]+(b[1]-a[1])*m,a[2]+(b[2]-a[2])*m]};
const draw=t=>{if(v.readyState<2)return;const d=Math.min(devicePixelRatio||1,2),W=Math.round(v.clientWidth*d),H=Math.round(v.clientHeight*d);if(!W)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H}
const s=cut.findLast(q=>t>=q[0])||cut[0],r=v.videoWidth/v.videoHeight,h=H*(s[1]||1),w=h*r;let X=(W-w)/2,Y=0;
if(s[1]){const[fx,fy]=at(s.slice(4),t);X=s[2]*W-fx*w;Y=s[3]*H-fy*h}
for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=X+i*w,u=Y+j*h;if(l>=W||l+w<=0||u>=H||u+h<=0)continue;x.setTransform(i?-1:1,0,0,j?-1:1,i?l+w:l,j?u+h:u);x.drawImage(v,0,0,w,h)}};
if(v.requestVideoFrameCallback){const n=(_,m)=>{draw(m.mediaTime);v.requestVideoFrameCallback(n)};v.requestVideoFrameCallback(n)}else{const n=()=>{draw(v.currentTime);requestAnimationFrame(n)};n()}
const now=()=>draw(v.currentTime);v.addEventListener('loadeddata',now);v.addEventListener('seeked',now);addEventListener('resize',now);now()}
// films
$$('[data-play]').forEach(b=>b.onclick=()=>{const f=b.previousElementSibling;f.paused?f.play():f.pause()});
$$('.player video').forEach(f=>{const b=f.nextElementSibling;f.onclick=()=>b.click();f.onplay=()=>{b.style.opacity=0;b.setAttribute('aria-label','Pause video')};f.onpause=()=>{b.style.opacity=1;b.setAttribute('aria-label','Play video')}});
$$('[data-yt],[data-vm]').forEach(a=>a.onclick=e=>{if(e.metaKey||e.ctrlKey||location.protocol==='file:')return;e.preventDefault();const f=document.createElement('iframe');f.src=a.dataset.vm?`https://player.vimeo.com/video/${a.dataset.vm}&autoplay=1&dnt=1`:`https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=a.innerText.trim();a.replaceWith(f);f.focus()});
// biographies
const bio=id=>{const d=document.getElementById(id);if(d&&d.matches('.bio')&&!d.open){d.showModal();d.scrollTop=0}};
$$('[data-bio]').forEach(b=>b.onclick=()=>bio(b.dataset.bio));
$$('.bio').forEach(d=>{$('.x',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});if(/^#b\d+$/.test(location.hash))bio(location.hash.slice(1));
// blog filter
const fl=$$('[data-f]');if(fl.length){const go=c=>{if(!fl.some(b=>b.dataset.f===c))c='';fl.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===c));$$('.pg li').forEach(l=>l.hidden=!!c&&!l.dataset.c.split(' ').includes(c))};
fl.forEach(b=>b.onclick=()=>{go(b.dataset.f);history.replaceState(null,'',b.dataset.f?'#'+b.dataset.f:location.pathname)});const h=()=>go(location.hash.slice(1));addEventListener('hashchange',h);h()}
// article index
const ls=$$('aside a');if(ls.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ls.forEach(l=>l.classList.toggle('cur',l.hash==='#'+e.target.id))}),{rootMargin:'-15% 0px -70%'});$$('.prose h2[id]').forEach(h=>io.observe(h))}
// forms: set data-endpoint="https://…" on the form to start receiving submissions
$$('[data-form]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();let bad;$$('input,textarea',f).forEach(i=>{const ok=i.checkValidity();i.toggleAttribute('aria-invalid',false);if(!ok){i.setAttribute('aria-invalid','true');bad=bad||i}});if(bad){bad.focus();bad.reportValidity();return}
const m=$('.msg',f),k=$('.ok',f),s=$('[type=submit]',f);m.hidden=k.hidden=true;if(f.dataset.endpoint){s.disabled=true;try{const r=await fetch(f.dataset.endpoint,{method:'POST',body:new FormData(f)});if(r.ok){f.reset();k.hidden=false;return}}catch{}finally{s.disabled=false}}m.hidden=false});
})();
