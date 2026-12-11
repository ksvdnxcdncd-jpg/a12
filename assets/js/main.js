(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var L={fg:['Full grain','The natural surface of the hide. Toughest, most breathable and ages into a rich patina.',[95,60,45,100],'#C9925A',8],tg:['Top grain','Lightly sanded and finished for an even, polished face that resists stains.',[80,70,75,55],'#B5651D',3],pb:['Pebbled','Embossed grain that hides scratches and keeps its shape on busy days.',[85,75,90,45],'#7E5A3C',2],su:['Suede','The velvety inner side of the hide, soft and rich but sensitive to rain.',[45,95,25,40],'#9C7B5B',3],vt:['Vegetable tanned','Firm, plant tanned leather that darkens dramatically and softens with use.',[90,50,40,100],'#D4A26A',10],nb:['Nubuck','Buffed outer grain with a soft, fine nap and a matte, luxurious look.',[60,90,30,55],'#A07E5E',4]};
var A=0,B=1,C=0;function pick(){var s={fg:0,tg:0,pb:0,su:0,vt:0,nb:0};Object.keys(s).forEach(function(k){var v=L[k][2];s[k]=v[A]*2+(B===2?v[0]+v[2]:B===0?v[1]:v[0]);});if(C===0){s.fg+=40;s.vt+=50;s.nb+=10;}if(C===1){s.tg+=60;s.fg+=10;}if(C===2){s.pb+=60;s.su+=25;s.nb+=20;}return Object.keys(s).sort(function(x,y){return s[y]-s[x];})[0];}
function shade(hex,amt){var n=parseInt(hex.slice(1),16),r=(n>>16)-amt,g=((n>>8)&255)-amt*1.15,b=(n&255)-amt*1.3;return 'rgb('+Math.max(30,r|0)+','+Math.max(20,g|0)+','+Math.max(10,b|0)+')';}
function lt(){var k=pick(),d=L[k],y=+$('lt-y').value;$('lt-n').textContent=d[0];$('lt-t').textContent=d[1];var dark=y*d[4]*1.2;
 $('lt-sw').style.background='radial-gradient(circle at 30% 25%,rgba(255,255,255,.18),transparent 50%),'+(k==='pb'?'radial-gradient(circle,'+shade(d[3],dark)+' 2px,'+shade(d[3],dark+16)+' 3px) 0 0/9px 9px':k==='su'||k==='nb'?'repeating-linear-gradient(45deg,'+shade(d[3],dark)+' 0 2px,'+shade(d[3],dark+10)+' 2px 4px)':shade(d[3],dark));
 $('lt-age').textContent=y===0?'New':'Year '+y;var lab=['Durability','Softness','Low care','Ageing'];$('lt-m').innerHTML=d[2].map(function(v,i){return '<div><span>'+lab[i]+'</span><i><b style="width:'+v+'%"></b></i></div>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('lt-n')){grp('lt-a',function(v){A=+v;},lt);grp('lt-b',function(v){B=+v;},lt);grp('lt-c',function(v){C=+v;},lt);$('lt-y').addEventListener('input',lt);lt();}
var LC='#8B5A2B',TC='#F7F0E6',HC='#D9B26A';function esc(s){return s.replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,3);}
function mn(){var ini=esc($('mn-i').value);var g='<path d="M50 120c0-50 220-50 220 0" stroke="'+HC+'" stroke-width="6" fill="none"/><path d="M40 120h240v100a50 50 0 0 1-50 50H90a50 50 0 0 1-50-50z" fill="'+LC+'"/><path d="M48 128h224v90a42 42 0 0 1-42 42H90a42 42 0 0 1-42-42z" fill="none" stroke="'+TC+'" stroke-width="2.4" stroke-dasharray="6 5"/>';
 g+='<path d="M40 120h240v40c0 30-40 50-120 50S40 190 40 160z" fill="'+LC+'" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M50 128h220v30c0 24-36 42-110 42S50 182 50 158z" fill="none" stroke="'+TC+'" stroke-width="2.4" stroke-dasharray="6 5"/>';
 g+='<rect x="146" y="196" width="28" height="36" rx="6" fill="'+HC+'"/><rect x="153" y="204" width="14" height="18" rx="3" fill="'+LC+'"/><circle cx="50" cy="120" r="9" fill="'+HC+'"/><circle cx="270" cy="120" r="9" fill="'+HC+'"/>';
 if(ini)g+='<text x="160" y="182" text-anchor="middle" font-family="Luxurious Roman, serif" font-size="30" letter-spacing="6" fill="'+HC+'" stroke="rgba(0,0,0,.2)" stroke-width=".6">'+ini+'</text>';$('mn-svg').innerHTML=g;
 var contrast=(TC==='#F7F0E6'||TC==='#D9B26A')&&LC!=='#B5651D'?'High contrast stitching makes the craft a feature.':TC===LC?'Tonal stitching gives a quiet, minimal look.':'A subtle stitch that lets the leather lead.';$('mn-x').textContent=contrast+(ini?' Initials are hot foil stamped on the flap.':'');}
if($('mn-svg')){grp('mn-a',function(v){LC=v;},mn);grp('mn-b',function(v){TC=v;},mn);grp('mn-c',function(v){HC=v;},mn);$('mn-i').addEventListener('input',mn);mn();}
})();
