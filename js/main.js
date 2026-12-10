(function(){
var names=['一','二','三','四','五'],secs=[].slice.call(document.querySelectorAll('section')),ws=document.getElementById('ws'),ti=document.getElementById('ti');
var reducedMotion=matchMedia('(prefers-reduced-motion:reduce)');
secs.forEach(function(s,i){var b=document.createElement('button');b.textContent=names[i];b.setAttribute('aria-label',s.dataset.t);b.onclick=function(){s.scrollIntoView()};ws.appendChild(b)});
var bs=ws.children;
var io;
function observeWorkspaces(){
  if(io)io.disconnect();
  // Observe the viewport midpoint so even a section taller than the screen can become active.
  var midpoint=Math.floor(document.documentElement.clientHeight/2);
  var bottom=document.documentElement.clientHeight-midpoint-1;
  io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      var index=secs.indexOf(entry.target);
      [].forEach.call(bs,function(button,i){button.classList.toggle('on',i===index)});
      ti.textContent=entry.target.dataset.t;
    });
  },{rootMargin:'-'+midpoint+'px 0px -'+bottom+'px 0px'});
  secs.forEach(function(section){io.observe(section)});
}
observeWorkspaces();
addEventListener('resize',observeWorkspaces);
addEventListener('keydown',function(e){var n=+e.key;if(n>=1&&n<=5&&!e.ctrlKey&&!e.metaKey&&!e.altKey)secs[n-1].scrollIntoView()});
var c=document.getElementById('clk');function tick(){var d=new Date(),p=function(x){return String(x).padStart(2,'0')};c.textContent=p(d.getDate())+'.'+p(d.getMonth()+1)+'.'+d.getFullYear()+' | '+p(d.getHours())+':'+p(d.getMinutes())}tick();setInterval(tick,10000);

/* theme switcher */
var root=document.documentElement,T=['jojo','bleach','night','cyber'],th=document.getElementById('th');
function setT(t){root.dataset.theme=t;[].forEach.call(th.children,function(b){b.classList.toggle('on',b.dataset.t===t)});try{localStorage.setItem('theme',t)}catch(e){}}
var requestedTheme, wallpaperWipe;
async function switchTheme(theme){
  if(theme===requestedTheme)return;
  requestedTheme=theme;
  if(wallpaperWipe)wallpaperWipe.remove();
  wallpaperWipe=null;
  var previousTheme=root.dataset.theme;
  if(theme===previousTheme)return;
  if(reducedMotion.matches||!Element.prototype.animate){setT(theme);return}

  var layer=document.createElement('div');
  layer.className='wallpaper-wipe';
  layer.dataset.theme=theme;
  layer.setAttribute('aria-hidden','true');
  wallpaperWipe=layer;
  document.body.appendChild(layer);

  // Resolve the CSS URL and decode the new wallpaper before revealing it.
  var source=getComputedStyle(layer).backgroundImage.match(/url\("([^"]+)"\)$/);
  if(source){
    var image=new Image();
    image.src=source[1];
    try{await image.decode()}catch(e){}
  }
  if(wallpaperWipe!==layer)return;
  layer.dataset.theme=previousTheme;
  setT(theme);
  if(reducedMotion.matches){layer.remove();wallpaperWipe=null;return}
  layer.style.visibility='visible';
  var wipe=layer.animate(
    [{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],
    {duration:520,easing:'ease-in-out',fill:'forwards'}
  );
  wipe.onfinish=function(){
    layer.remove();
    if(wallpaperWipe===layer)wallpaperWipe=null;
  };
}
T.forEach(function(t){var b=document.createElement('button');b.textContent=t;b.dataset.t=t;b.title={cyber:'Cyberpunk',jojo:'JoJo',night:'Lawson Night',bleach:'Bleach'}[t];b.onclick=function(){switchTheme(t)};th.appendChild(b)});
var sv;try{sv=localStorage.getItem('theme')}catch(e){}
setT(T.indexOf(sv)>-1?sv:root.dataset.theme);
requestedTheme=root.dataset.theme;
addEventListener('keydown',function(e){if(e.key.toLowerCase()==='t'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)switchTheme(T[(T.indexOf(requestedTheme)+1)%T.length])});

/* loader: counter, then a pixel dissolve */
var boot=document.getElementById('boot');
if(reducedMotion.matches){boot.remove();return}
var pct=document.getElementById('pct'),pbi=document.getElementById('pbi'),bl=document.getElementById('bl'),px=document.getElementById('px');
var L=['[ ok ] loading dotfiles','[ ok ] starting nvim','[ ok ] mounting projects','[ ok ] ready'],t0=performance.now(),D=850;
function f(now){var k=Math.min((now-t0)/D,1),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,v=Math.round(e*100);
  var status=L[Math.min(3,Math.floor(k*4))];
  if(pct.textContent!==String(v))pct.textContent=v;
  if(bl.textContent!==status)bl.textContent=status;
  pbi.style.transform='scaleX('+e+')';
  if(k<1)requestAnimationFrame(f);else dissolve()}
requestAnimationFrame(f);
function dissolve(){
  var cols=14,rows=Math.min(20,Math.ceil(innerHeight/(innerWidth/cols)));
  px.style.gridTemplateColumns='repeat('+cols+',1fr)';px.style.gridTemplateRows='repeat('+rows+',1fr)';
  for(var i=0;i<cols*rows;i++)px.appendChild(document.createElement('i'));
  boot.querySelector('.ld').style.opacity=0;boot.style.background='transparent';
  boot.style.pointerEvents='none';
  requestAnimationFrame(function(){requestAnimationFrame(function(){[].forEach.call(px.children,function(c){c.style.transitionDelay=Math.random()*250+'ms';c.style.opacity=0})})});
  setTimeout(function(){boot.remove()},650);
}
})();

const copyDevcheck = document.getElementById('copy-devcheck');
if (copyDevcheck && navigator.clipboard?.writeText) {
  copyDevcheck.hidden = false;
  copyDevcheck.addEventListener('click', async () => {
    const status = document.getElementById('copy-devcheck-status');
    const commands = document.getElementById('devcheck-commands');
    try {
      await navigator.clipboard.writeText(commands.textContent);
      status.textContent = 'Commands copied.';
    } catch {
      status.textContent = 'Select the commands above to copy them manually.';
    }
  });
}
