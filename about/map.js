'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const english=()=>document.documentElement.lang==='en', t=(z,e)=>english()?e:z, tr=a=>t(...a);
const svg=n=>glyphs[n]||'', escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pointList=$('#points');
let current=Math.max(0,areas.findIndex(x=>x.id===location.hash.slice(1))), field=0, entries=[], activeId='',hoverId;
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
 pointList.innerHTML=areas.map((a,i)=>'<button type="button" id="tag'+i+'" class="tag '+(a.label[0]<50?'left':'right')+'" aria-controls="detail">'+svg(a.icon)+tr(a.name)+'</button><button tabindex="-1" id="pin'+i+'" class="pin" aria-label="'+tr(a.title)+'" aria-controls="detail"><i></i></button>').join('');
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
 refs=refs.filter(i=>inTime(readings[i],cutoff));
 if(!refs.length)return '';
 return '<div class="list">'+refs.map(i=>{let item=readings[i];return '<a class="row" href="https://jekyllchung.github.io/articles/'+item.key+'/?lang='+document.documentElement.lang+'">'+svg('BookOpen')+'<span>'+tr(item.title)+'</span><time>'+item.date+'</time></a>'}).join('')+'</div>'}
function world(box,values,editable=false){
 box.innerHTML='<canvas aria-hidden="true"></canvas>';const c=box.firstElementChild,ctx=preparedCanvas(c,600,248);
 for(let i=0;i<9300;i++)if(land.charCodeAt(i>>3)&(128>>(i%8))){ctx.beginPath();ctx.fillStyle='#78aab2';ctx.arc(2+i%150*4,2+Math.floor(i/150)*4,1.43,0,Math.PI*2);ctx.fill()}
 values.filter(x=>x.lat!=null&&x.lon!=null).forEach(x=>{
  let m=document.createElement('button');m.type='button';m.innerHTML=svg('MapPin');m.ariaLabel=x.title||t('標記位置','Pin');m.title=m.ariaLabel;m.style.left=(x.lon+180)/3.6+'%';m.style.top=(85-x.lat)/1.45+'%';m.classList.toggle('chosen',editable||x.id===activeId);
  if(editable){m.tabIndex=-1;m.setAttribute('aria-hidden','true')}else m.onclick=()=>{activeId=activeId===x.id?'':x.id;render()};
  box.append(m)
 })
}
function render(){
 showTimeline();
 const a=areas[current];areas.forEach((_,i)=>{$('#tag'+i).setAttribute('aria-pressed',String(i===current));$('#pin'+i).classList.toggle('active',i===current)});
 $('#prev').ariaLabel=t('上一項','Previous')+' · '+tr(areas[(current+6)%7].title);$('#next').ariaLabel=t('下一項','Next')+' · '+tr(areas[(current+1)%7].title);
 $('#current').textContent=tr(a.title);$('#emblem').innerHTML=svg(a.icon);
 const datedIntro=a.id==='mind'||a.refs&&!a.note;
 let s=!datedIntro||cutoff===null||(a.intro||a.refs||[0,1]).every(i=>inTime(readings[i],cutoff))
  ? '<p class="'+(a.note?'quote':'')+'">'+tr(a.body)+'</p>' : '';
 let records=entries.filter(e=>e.area===a.id&&inTime(e,cutoff)).sort((a,b)=>dateCode(b.date)-dateCode(a.date)||b.date.localeCompare(a.date,'en',{numeric:true}));
 const emptyAtTime='<p class="helper">'+t('這個面向在所選時間還沒有紀錄。','No entries in this area by this date.')+'</p>';
 if(a.more&&inTime(readings[a.more.ref],cutoff))s+='<p>'+tr(a.more.text)+'</p>';
 if(a.note)s+='<p>'+tr(a.note)+'</p>';
 if(a.id==='mind'){
  let f=fields[field];s+='<div class="network">'+fields.map((x,i)=>'<button data-field="'+i+'" aria-pressed="'+(field===i)+'"><i>'+svg(x.icon)+'</i>'+tr(x.name)+'</button>').join('')+'</div>';
  if(f.note&&cutoff===null)s+='<p>'+tr(f.note)+'</p>';else s+=articles(f.refs);
  records=records.filter(x=>(x.field??0)===field)
  if(cutoff!==null&&!records.length&&!f.refs.some(i=>inTime(readings[i],cutoff)))s+=emptyAtTime;
 }else if(a.refs){s+=articles(a.refs);if(!s&&!records.length)s=emptyAtTime}
 if(a.id==='world'){s+='<div class="world" id="map"></div>';if(!records.length)s+=cutoff!==null?emptyAtTime:'<p class="helper">'+t('旅行故事將陸續標在這張地圖上。','Travel stories will appear here as they are shared.')+'</p>'}
 if(a.id==='body'&&!a.refs&&!records.length)s+='<p class="helper">'+t('目前還沒有公開的運動紀錄。','No training logs have been shared yet.')+'</p>';
 $('#story').innerHTML=s;
 if(a.id==='world'){world($('#map'),records);if(activeId)records.sort((x,y)=>Number(y.id===activeId)-Number(x.id===activeId))}
 all('[data-field]').forEach((b,i)=>b.onclick=()=>{field=i;render();$('[data-field="'+i+'"]').focus({preventScroll:true})});
 $('#records').innerHTML=records.map(x=>'<article><div class="stamp">'+escapeText(x.date)+'</div><h3>'+escapeText(x.title)+'</h3><p>'+escapeText(x.note)+'</p></article>').join('');
 draw()
}
$('#next').onclick=()=>choose((current+1)%7,true);$('#prev').onclick=()=>choose((current+6)%7,true);
window.addEventListener('hashchange',()=>{let i=areas.findIndex(a=>a.id===location.hash.slice(1));if(i>=0)choose(i)});
new ResizeObserver(draw).observe($('.stage'));
new MutationObserver(buttons).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
installTimeline();
buttons();
