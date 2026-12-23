(()=> {
 "use strict";
 const find=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const copyButton=find('.footer-tools button,.info button');
 if(copyButton)copyButton.addEventListener('click',async()=>{
  const value=find('.info button')?find('link[type="application/json"]').href.replace('/archive.json','/llms-full.txt'):find('link[rel=canonical]').href;
  try{await navigator.clipboard.writeText(value);const old=copyButton.innerHTML;copyButton.disabled=true;copyButton.textContent="已复制";setTimeout(()=>{copyButton.innerHTML=old;copyButton.disabled=false},1500)}
  catch{prompt("复制网址",value)}
 });
 const search=find('#search-data');if(!search)return;
 const data=JSON.parse(search.textContent);
 const cards=all('.cards .entry'),tabs=all('.filters button'),buttons=all('.views button'),input=find('.search input');
 const empty=document.createElement('div');empty.className="empty";empty.hidden=true;
 empty.innerHTML='<p>没有找到匹配的记录</p><button type="button" class="quiet">查看全部档案</button>';
 find('.archive').append(empty);
 let active=0;
 function render(){
  const terms=input.value.toLowerCase().trim().split(/\s+/);
  const counts=tabs.map(()=>0);let visible=0;
  cards.forEach(c=>{
   const valid=terms.every(term=>(data[c.dataset.id]||'').includes(term));
   const n=tabs.findIndex(t=>t.firstChild.textContent.trim()===c.querySelector('.badge').dataset.kind);
   if(valid){counts[0]++;if(n>0)counts[n]++}
   c.hidden=!valid||(active!==0&&active!==n);
   if(!c.hidden)visible++;
  });
  tabs.forEach((t,i)=>{t.setAttribute('aria-pressed',String(active===i));t.querySelector('span').textContent=counts[i]});
  empty.hidden=visible>0;find('.archive .sr').textContent='显示 '+visible+' 条记录';
 }
 input.type="search";input.addEventListener("input",render);input.addEventListener('search',render);
 tabs.forEach((t,i)=>t.onclick=()=>{active=i;render()});
 empty.querySelector('button').onclick=()=>{active=0;input.value="";render()};
 function layout(i){find('.cards').classList.toggle("list",i===1);buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));try{localStorage.setItem('sirui-view',i===1?'list':'grid')}catch{}}
 buttons.forEach((b,i)=>b.onclick=()=>layout(i));try{layout(localStorage.getItem('sirui-view')==='list'?1:0)}catch{}
 document.addEventListener("keydown",e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==input){e.preventDefault();input.focus()}
  if(e.key==="Escape"&&document.activeElement===input){input.value='';input.blur();render()}
 });render();
})();
