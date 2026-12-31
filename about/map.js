'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const english=()=>document.documentElement.lang==='en', t=(z,e)=>english()?e:z, tr=a=>t(...a);
const svg=n=>glyphs[n]||'', escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pointList=$('#points');
let current=Math.max(0,areas.findIndex(x=>x.id===location.hash.slice(1))), field=0, activeId='',hoverId;
function preparedCanvas(c,w,h){
 let d=Math.min(3,window.devicePixelRatio||1);c.width=Math.round(w*d);c.height=Math.round(h*d);
 let ctx=c.getContext('2d');ctx.scale(d,d);return ctx
}
function draw(){
 const stage=$('.stage'),w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const ctx=preparedCanvas($('#orbits'),w,h),c=preparedCanvas($('#lines'),w,h);
 const a=w/2,b=h*.47,r=w*.345;
 function line(x,y,u,v){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
 function dot(x,y,R,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.fill()}
 ctx.lineWidth=.8;ctx.strokeStyle='#d5e6e7';
 for(let i of [1,1.065,.79]){ctx.setLineDash(i===1?[]:[2,6]);ctx.beginPath();ctx.arc(a,b,r*i,0,Math.PI*2);ctx.stroke()}
 ctx.setLineDash([]);ctx.strokeStyle='#c6dfe1';
 for(let k=0;k<120;k++){let theta=k*Math.PI/60,X=Math.cos(theta),Y=Math.sin(theta),d=k%10===0?8:3;line(a+X*(r+1),b+Y*(r+1),a+X*(r+d),b+Y*(r+d))}
 for(let k of [6,21,53,67,77,99,108]){let theta=k*Math.PI/60;dot(a+r*Math.cos(theta),b+r*Math.sin(theta),k===53||k===99?3:2,k===53||k===99?'#c39a5f':'#7cacb3')}
 const iw=h*2/3;
 areas.forEach((area,i)=>{
  const [u,v]=area.point,[px,py]=area.label,x=a+(u/100-.5)*iw,y=h*v/100;
  const pin=$('#pin'+i),tag=$('#tag'+i);pin.style.left=x+'px';pin.style.top=y+'px';
  let tx=Math.max(tag.offsetWidth/2+2,Math.min(w-tag.offsetWidth/2-2,w*px/100)),ty=h*py/100;
  tag.style.left=tx+'px';tag.style.top=ty+'px';
  c.beginPath();c.moveTo(x,y);const l=px<50?-1:1;
  const elbow=tx-l*(tag.offsetWidth/2+Math.min(22,w*.032));
  c.lineTo(x+(elbow-x)*.48,y);c.lineTo(elbow,ty);c.lineTo(tx,ty);
  c.lineWidth=current===i?1.6:1;c.strokeStyle=current===i?'#be873c':'#84aeb3';c.stroke();
 })
}
function choose(i,explicit=false){
 if(i!==current){current=i;activeId='';render()}
 if(explicit){
  try{history.replaceState(null,'','#'+areas[i].id)}catch{}
  if(matchMedia('(max-width:800px)').matches&&$('#detail').getBoundingClientRect().top>innerHeight*.59)$('#detail').scrollIntoView({block:'start'})
 }
}
function buttons(){
 pointList.innerHTML=areas.map((a,i)=>'<button type="button" id="tag'+i+'" class="tag '+(a.label[0]<50?'left':'right')+'" aria-controls="detail">'+svg(a.icon)+'<b>'+tr(a.name)+'</b><span class="say">'+tr(a.lead)+'<small>'+t('完整介紹在右邊 →','Full story on the right →')+'</small></span></button><button tabindex="-1" id="pin'+i+'" class="pin" aria-label="'+tr(a.title)+'" aria-controls="detail"><i></i></button>').join('');
 areas.forEach((a,i)=>['tag','pin'].forEach(k=>{
  const el=$('#'+k+i);
  el.onpointerenter=e=>{if(e.pointerType==='mouse'){clearTimeout(hoverId);hoverId=setTimeout(()=>choose(i),105)}};
  el.onpointerleave=()=>clearTimeout(hoverId);el.onclick=()=>{clearTimeout(hoverId);choose(i,true)};
  el.onkeydown=e=>{if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();let j=(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+areas.length)%areas.length;choose(j,true);$('#tag'+j).focus({preventScroll:true})}}
 }));
 $('#pointer').innerHTML=svg('MousePointerClick');
 $('#prev').innerHTML=svg('ChevronLeft');$('#next').innerHTML=svg('ChevronRight');
 render()
}
function articles(refs){
 if(!refs.length)return '';
 return '<div class="list">'+refs.map(i=>{let item=readings[i];return '<a class="row" href="https://jekyllchung.github.io/articles/'+item.key+'/?lang='+document.documentElement.lang+'">'+svg('BookOpen')+'<span>'+tr(item.title)+'</span><time>'+item.date+'</time></a>'}).join('')+'</div>'}
function world(box){
 box.innerHTML='<canvas aria-hidden="true"></canvas>';const c=box.firstElementChild,ctx=preparedCanvas(c,600,248);
 for(let i=0;i<9300;i++)if(land.charCodeAt(i>>3)&(128>>(i%8))){ctx.beginPath();ctx.fillStyle='#78aab2';ctx.arc(2+i%150*4,2+Math.floor(i/150)*4,1.43,0,Math.PI*2);ctx.fill()}
 const dots=places.flatMap(g=>g.points.map(p=>[g.id,...p])).sort((x,y)=>Number(x[0]===activeId)-Number(y[0]===activeId));
 dots.forEach(([id,lat,lon,name])=>{
  const m=document.createElement('i');m.title=tr(name);m.style.left=(lon+180)/3.6+'%';m.style.top=(85-lat)/1.45+'%';
  m.className=!activeId?'':id===activeId?'chosen':'dim';box.append(m)
 })
}
let shown=-1;
function render(){
 showTimeline();
 const a=areas[current];areas.forEach((_,i)=>{$('#tag'+i).setAttribute('aria-pressed',String(i===current));$('#pin'+i).classList.toggle('active',i===current)});
 $('#prev').ariaLabel=t('上一項','Previous')+' · '+tr(areas[(current+6)%7].title);$('#next').ariaLabel=t('下一項','Next')+' · '+tr(areas[(current+1)%7].title);
 $('#current').textContent=tr(a.title);$('#emblem').innerHTML=svg(a.icon);
 let s='<p class="lead">'+tr(a.lead)+'</p><p>'+tr(a.body)+'</p>';
 if(a.links)s+='<ul class="links">'+a.links.map(([from,to])=>'<li><span>'+tr(from)+'</span><i aria-hidden="true">→</i><b>'+tr(to)+'</b></li>').join('')+'</ul>';
 if(a.facts)s+='<dl class="facts">'+a.facts.map(([n,label])=>'<div><dt>'+tr(label)+'</dt><dd>'+n+'</dd></div>').join('')+'</dl><p class="helper">'+tr(a.factNote)+'</p>';
 let refs=a.refs||[];
 if(a.id==='mind'){
  const f=fields[field];refs=f.refs;
  s+='<div class="network">'+fields.map((x,i)=>'<button data-field="'+i+'" aria-pressed="'+(field===i)+'"><i>'+svg(x.icon)+'</i>'+tr(x.name)+'</button>').join('')+'</div><p>'+tr(f.note)+'</p>';
 }
 if(a.id==='world')s+='<div class="world" id="map"></div><div class="places">'+places.map(p=>'<button data-place="'+p.id+'" aria-pressed="'+(p.id===activeId)+'"><b>'+tr(p.title)+'</b><strong>'+tr(p.where)+'</strong><span>'+tr(p.note)+'</span></button>').join('')+'</div>';
 const list=articles(refs);
 if(list)s+='<h3 class="more">'+t('延伸閱讀','Read more')+'</h3>'+list;
 $('#story').innerHTML=s;
 if(a.id==='world'){
  world($('#map'));
  all('[data-place]').forEach(b=>b.onclick=()=>{const id=b.dataset.place;activeId=activeId===id?'':id;render();$('[data-place="'+id+'"]').focus({preventScroll:true})});
 }
 all('[data-field]').forEach((b,i)=>b.onclick=()=>{field=i;render();$('[data-field="'+i+'"]').focus({preventScroll:true})});
 if(shown!==current){
  const box=$('#detail');
  if(shown>=0){box.classList.remove('flash');void box.offsetWidth;box.classList.add('flash')}
  shown=current;
 }
 draw()
}
$('#next').onclick=()=>choose((current+1)%7,true);$('#prev').onclick=()=>choose((current+6)%7,true);
window.addEventListener('hashchange',()=>{let i=areas.findIndex(a=>a.id===location.hash.slice(1));if(i>=0)choose(i)});
new ResizeObserver(draw).observe($('.stage'));
new MutationObserver(buttons).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
installTimeline();
buttons();
