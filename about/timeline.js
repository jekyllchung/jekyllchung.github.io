'use strict';
// The first four-digit year also handles periods such as 2012–2016.
// Unknown dates stay in the "All" view, never assigned a guessed year.
function dateCode(raw) {
  const text = String(raw || '').normalize('NFKC');
  const match = text.match(/(?:^|[^0-9])([12]\d{3})(?!\d)(?:\s*[.年/-]\s*(\d{1,2})(?!\d)(?:\s*[.月/-]\s*(\d{1,2})(?!\d))?)?/);
  if (!match) return 0;
  const y = +match[1], m = +match[2] || 0, d = +match[3] || 0;
  if (m < 1 || m > 12) return y * 10000;
  const max = new Date(Date.UTC(y,m,0)).getUTCDate();
  return y * 10000 + m * 100 + (d <= max ? d : 0);
}
function yearOf(code) {return Math.floor(code/10000)}
function inTime(item, end) {
  const code = dateCode(item.date);
  return end === null || (code > 0 && code <= end);
}
function yearRange(data, now) {
  const years = data.map(x => yearOf(dateCode(x.date))).filter(Boolean);
  const last = Math.max(now,...years);
  return [Math.min(last-5,...years),last];
}

let cutoff = null, milestone = null;
function moveThroughTime(code, article = null) {
  cutoff = code;
  milestone = article ? article.key : null;
  if (areas[current].id === 'world') activeId = '';
  if (article) {
    field = 0;
    activeId = article.place || '';
    current = Math.max(0,areas.findIndex(a=>a.id===article.area));
    try { history.replaceState(null,'','#'+areas[current].id) } catch {}
  }
  render();
  if (article) showDetail();
}
function showDetail() {
  const box = $('#detail').getBoundingClientRect();
  if (box.top < 0 || box.top > innerHeight * .6) $('#detail').scrollIntoView({block:'start'});
}
const milestones = () => [...readings,...moments].sort((a,b)=>dateCode(a.date)-dateCode(b.date));
function showTimeline() {
  const data = milestones();
  const [first,last] = yearRange(data,new Date().getFullYear());
  const year = cutoff === null ? last : yearOf(cutoff);
  const range = $('#years');
  range.min = first;
  range.max = last;
  range.value = year;
  range.style.setProperty('--pos',100*(year-first)/(last-first)+'%');
  const isDay = milestone !== null;
  const label = isDay ? data.find(x=>x.key===milestone).date : String(year);
  $('#asof').textContent = label;
  range.setAttribute('aria-valuetext',cutoff === null ? t('全部年份','All years') : t('截至 ','Through ')+label);
  $('#latest').setAttribute('aria-pressed',String(cutoff === null));
  const marks = new Set(data.map(x=>yearOf(dateCode(x.date))));
  const dates = Array.from({length:6},(_,i)=>Math.round(first+(last-first)*i/5));
  const tickBox = $('#ticks');
  if (tickBox.dataset.span !== dates.join()) {
    tickBox.dataset.span = dates.join();
    tickBox.replaceChildren(...dates.map(y=>{
      const btn = document.createElement('button');
      btn.textContent = y;
      btn.style.left = 100*(y-first)/(last-first)+'%';
      btn.onclick = ()=>moveThroughTime(y*10000+1231);
      return btn;
    }));
  }
  [...tickBox.children].forEach((btn,i)=>{
    btn.classList.toggle('marked',marks.has(dates[i]));
    btn.setAttribute('aria-pressed',String(cutoff !== null && dates[i]===year && !isDay));
    btn.ariaLabel=t('截至 ','Through ')+dates[i];
  });
  const events = $('#milestones');
  if (!events.childElementCount) {
    data.forEach(r=>{
      const b=document.createElement('button');
      b.onclick=()=>moveThroughTime(dateCode(r.date),r);
      events.append(b);
    });
  }
  [...events.children].forEach((b,i)=>{
    const r=data[i];
    b.innerHTML='<time>'+r.date+'</time><span>'+tr(r.title)+'</span><small>'+(r.short?t('文章','Essay'):t('經歷','Life'))+'</small>';
    b.classList.toggle('seen',inTime(r,cutoff));
    b.setAttribute('aria-pressed',String(milestone===r.key));
  });
  const shown = data.filter(x=>inTime(x,cutoff)).length;
  const hint=$('#timeHint');
  hint.textContent = shown===0 ? t('截至 '+year+' 年還沒有紀錄。','No entries through '+year+'.') :
    cutoff === null ? t('拖曳年份，或點選一件事，回到上方對應的面向。','Drag to a year, or select a milestone to open the matching part of the map.') :
    t('截至 '+label+'，累積 '+shown+' 筆文章與紀錄。','Through '+label+' · '+shown+' '+(shown===1?'entry':'entries')+' in total.');
  areas.forEach((a,i)=>{
    const refs = i===0 ? readings : (a.refs||[]).map(k=>readings[k]);
    const hasEvents = refs.some(r=>inTime(r,cutoff))||moments.some(x=>x.area===a.id&&inTime(x,cutoff));
    $('#tag'+i).classList.toggle('dated',cutoff!==null&&hasEvents);
  });
}
function installTimeline(){
  const slider=$('#years');
  slider.oninput=()=>moveThroughTime(Number(slider.value)*10000+1231);
  $('#latest').onclick=()=>moveThroughTime(null);
}
