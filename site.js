;(()=>{
  const root=document.querySelector('.clock');
  if(!root)return;
  const en=document.documentElement.lang==='en';
  const face=root.querySelector('.flipTime'), date=root.querySelector('.flipDate');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const local=new Intl.DateTimeFormat(en?'en-US':'zh-CN',{
    timeZone:'Asia/Shanghai',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',
    weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'
  });
  const updates=[...face.querySelectorAll('.flipPair')].map(pair=>{
    const leaf=classes=>{
      const part=document.createElement('span');
      part.className='flipLeaf '+classes;
      pair.append(part);
      return part;
    };
    const top=leaf(''),bottom=leaf('flipBottom');
    const fold=leaf('flipMoving'),drop=leaf('flipMoving flipBottom');
    let shown;
    function settle(){
      bottom.dataset.digits=shown;
      pair.classList.remove('flipping');
    }
    drop.addEventListener('animationend',settle);
    return (value,animate)=>{
      if(!animate&&shown)settle();
      if(shown===value)return;
      if(shown)settle();
      const previous=shown;
      shown=top.dataset.digits=value;
      if(!previous||!animate){settle();return}
      // Uncover the next upper leaf before its lower half lands over the old one.
      fold.dataset.digits=previous;
      drop.dataset.digits=value;
      pair.classList.add('flipping');
    };
  });
  let timer,lastTick;
  function tick(reset=false){
    clearTimeout(timer);
    if(document.hidden)return;
    const now=new Date();
    const {year,month,day,weekday,hour,minute,second}=Object.fromEntries(
      local.formatToParts(now).map(({type,value})=>[type,value])
    );
    const dayStamp=year+'-'+month+'-'+day;
    if(date.dateTime!==dayStamp){
      date.dateTime=dayStamp;
      date.textContent=en?now.toLocaleDateString('en-US',{timeZone:'Asia/Shanghai',weekday:innerWidth>780&&innerHeight>590?'short':undefined,month:'short',day:'numeric'}):Number(month)+'月'+Number(day)+'日 '+weekday;
    }
    const pieces=[hour,minute,second];
    face.dateTime=pieces.join(':');
    if(reset||!lastTick||minute!==lastTick.minute)face.setAttribute('aria-label',(en?'Yueyang time ':'岳阳时间 ')+hour+':'+minute);
    const animate=!reset&&!reduced.matches&&lastTick&&now-lastTick.time<1700;
    updates.forEach((update,i)=>update(pieces[i],animate));
    lastTick={time:now,minute};
    timer=setTimeout(()=>tick(),1000-Date.now()%1000+5);
  }
  document.addEventListener('visibilitychange',()=>tick(true));
  reduced.addEventListener('change',()=>tick(true));
  tick(true);
})();

;(()=>{
  'use strict';
  const $=q=>document.querySelector(q);
  const en=document.documentElement.lang==='en';
  const home=new URL(document.body.dataset.home,location.href);
  const sheet=$('.sheet');
  const back=$('.back');
  // Use the real pages for navigation, even without JavaScript. Back restores search and scroll.
  if(sheet) {
    const ref=document.referrer;
    if(ref===home.href)back.hidden=true;
    else if(ref && ref.startsWith(home.href) && (en||!ref.startsWith(home.href+'en/')) && ref!==location.href && history.length>1){
      back.href=ref;
      back.setAttribute('aria-label',en?'Go back':'返回上一页');
      back.addEventListener('click',e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
        e.preventDefault(); history.back();
      });
    }else if(back.href===home.href)back.hidden=true;
    const exit=()=>location.assign(home.href);
    $('.veil').addEventListener('click',exit);
    addEventListener('keydown',event=>{
      if(event.key==='Escape' && !event.defaultPrevented && !document.fullscreenElement && !event.target.closest('input,textarea,video,audio'))exit();
    });
  }
  // Retain the original movable covers and desktop title bar without stealing clicks.
  function drag(handle,item,windowMode=false) {
    let start,blocked=false;
    handle.addEventListener('pointerdown',e=>{
      if(!windowMode && getComputedStyle(handle).position==='relative'){
        start=null;blocked=false;return;
      }
      if(e.button!==0 || !e.isPrimary || (windowMode&&(e.target.closest('a') || innerWidth<=660)))return;
      const box=item.getBoundingClientRect();
      blocked=false;
      start={x:e.clientX,y:e.clientY,l:box.left,t:box.top,w:box.width,h:box.height};
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove',e=>{
      if(!start||!handle.hasPointerCapture(e.pointerId))return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(!blocked&&Math.hypot(dx,dy)<7)return;
      blocked=true;item.classList.add('drag');
      const limit=(v,hi)=>Math.min(Math.max(0,hi),Math.max(0,v));
      const x=limit(start.l+dx,innerWidth-start.w);
      const y=limit(start.t+dy,(windowMode?innerHeight:$('nav').getBoundingClientRect().top)-start.h);
      if(windowMode){
        item.style.position='fixed';item.style.left=x+'px';item.style.top=y+'px';
      }else{
        const rect=$('#desk').getBoundingClientRect();
        item.style.left=x-rect.left+start.w/2+'px'; item.style.top=y-rect.top+start.h/2+'px';
      }
    });
    handle.addEventListener('lostpointercapture',()=>{item.classList.remove('drag');start=null});
    handle.addEventListener('click',e=>{if(blocked&&e.detail){e.preventDefault();e.stopImmediatePropagation();blocked=false}},true);
    addEventListener('resize',()=>{item.style.left='';item.style.top='';item.style.position=''});
  }
  if(sheet&&!sheet.classList.contains('contact-sheet')) drag($('.bar'),sheet,true);
  for(const button of document.querySelectorAll('[data-copy]')){
    const value=button.closest('.contact-line').querySelector('.contact-value');
    const status=button.querySelector('span'),original=status.textContent;
    let timer;
    button.hidden=false;
    button.addEventListener('click',async()=>{
      clearTimeout(timer);
      try{
        await navigator.clipboard.writeText(value.textContent);
        status.textContent=en?'Copied':'已复制';
      }catch{
        const range=document.createRange();
        range.selectNodeContents(value);
        const selection=window.getSelection();
        selection.removeAllRanges();selection.addRange(range);
        status.textContent=en?'Selected':'已选中';
      }
      timer=setTimeout(()=>{status.textContent=original},2200);
    });
  }
  document.querySelectorAll('.tile').forEach(item=>drag(item,item));
  // The same links and order as the desktop wall. Native scrolling handles touch gestures.
  const rail=$('#desk.photos');
  if(rail && rail.children.length>3){
    const pages=document.createElement('div');
    pages.className='work-pages';
    pages.setAttribute('role','group');
    pages.setAttribute('aria-label',en?'Latest work':'最新作品');
    rail.after(pages);
    for(const edge of [0,1]){
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-controls','desk');
      button.setAttribute('aria-label',en?'Latest work, page '+(edge+1)+' of 2':'查看第'+(edge+1)+'页最新作品，共2页');
      button.addEventListener('click',()=>rail.scrollTo({
        left:edge*(rail.scrollWidth-rail.clientWidth),
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
      }));
      pages.append(button);
    }
    function markPage(){
      const active=Number(rail.scrollLeft>(rail.scrollWidth-rail.clientWidth)/2);
      Array.from(pages.children).forEach((button,i)=>button.setAttribute('aria-current',String(active===i)));
    }
    rail.addEventListener('scroll',markPage,{passive:true});
    addEventListener('resize',markPage);
    markPage();
  }

  const input=$('.find input');
  if(input){
    const index=JSON.parse($('#search-data').textContent);
    const cards=[...document.querySelectorAll('[data-result]')];
    const params=new URL(location.href).searchParams;
    const byDate=params.get('sort')==='date';
    const ordering=cards.some(c=>c.hasAttribute('data-imported'))?document.createElement('div'):null;
    if(ordering){
      ordering.className='ordering';
      ordering.innerHTML=`<a data-sort="recent" href="./">${en?'Recently added':'最近收录'}</a><a data-sort="date" href="?sort=date">${en?'By date':'按日期'}</a>`;
      $('.sections').after(ordering);
      ordering.querySelector(byDate?'[data-sort="date"]':'[data-sort="recent"]').setAttribute('aria-current','true');
      if(byDate){
        const day=card=>card.dataset.day||card.querySelector('time').dateTime;
        cards[0].parentElement.append(...cards.slice().sort((a,b)=>day(b).localeCompare(day(a))));
      }
    }
    const filter=()=>{
      const terms=input.value.toLowerCase().trim().split(/\s+/);
      for(const el of cards)el.hidden=!terms.every(t=>index[el.dataset.result].includes(t));
      for(const link of ordering?.querySelectorAll('a')||[]){
        const url=new URL(location.href);
        if(link.dataset.sort==='date')url.searchParams.set('sort','date');
        else url.searchParams.delete('sort');
        link.href=url.href;
      }
      $('#empty').hidden=cards.some(el=>!el.hidden);
    };
    $('.find').hidden=false;
    input.value=params.get('q')||'';
    filter();
    input.addEventListener('input',()=>{
      const url=new URL(location.href);
      if(input.value.trim())url.searchParams.set('q',input.value);else url.searchParams.delete('q');
      history.replaceState(null,'',url);filter();
    });
    addEventListener('pageshow',filter);
  }
  for(const el of document.querySelectorAll('.share')){
    el.hidden=false;
    el.setAttribute('aria-live','polite');
    const label=el.textContent;
    let timer;
    el.addEventListener('click',async()=>{
      const url=new URL(el.dataset.file||location.href,location.href);
      try {
        await navigator.clipboard.writeText(url.href);
        const preview=$('meta[name="robots"]')?.content.includes('noindex');
        el.textContent=preview?(en?'Local link copied':'已复制本机链接'):(en?'Copied':'已复制');
        clearTimeout(timer);timer=setTimeout(()=>{el.textContent=label},2000);
      }catch{
        const field=document.createElement('input');
        field.type='text';field.value=url.href;field.readOnly=true;field.className='manual-copy';
        field.setAttribute('aria-label',en?'Select and copy this link':'选中链接后复制');
        el.after(field);field.focus();field.select();
        field.addEventListener('blur',()=>field.remove(),{once:true});
      }
    });
  }
  const play=$('[data-film]');
  if(play){
    play.hidden=false;
    play.addEventListener('click',()=>{
      document.querySelectorAll('video,audio').forEach(m=>m.pause());
      const frame=document.createElement('iframe');
      frame.src='https://www.youtube-nocookie.com/embed/'+play.dataset.film+'?rel=0';
      frame.allow='fullscreen; picture-in-picture; encrypted-media';
      frame.allowFullscreen=true;
      frame.title=$('#page-name').textContent+' · YouTube';
      frame.referrerPolicy='strict-origin-when-cross-origin';
      const original=play.closest('.original');
      const hero=original.previousElementSibling;
      const close=document.createElement('button');
      close.className='play';close.textContent=en?'Close player':'收起播放器';
      if(hero?.matches('figure'))hero.hidden=true;
      play.hidden=true;original.prepend(frame,close);
      frame.scrollIntoView({block:'nearest'});frame.focus();
      close.addEventListener('click',()=>{
        frame.remove();close.remove();
        if(hero?.matches('figure'))hero.hidden=false;
        play.hidden=false;play.focus();
      });
    });
  }
})();

;(()=>{
  'use strict';
  const lang=document.querySelector('[data-language]');
  if(lang){
    const update=()=>{
      const url=new URL(lang.href);
      url.search=location.search;url.hash=location.hash;
      url.searchParams.delete('lang');
      if(lang.dataset.language==='zh-CN')url.searchParams.set('lang','zh');
      lang.href=url.href;
    };
    update();
    lang.addEventListener('click',()=>{
      update();
      try{localStorage.setItem('sirui-archive.language',lang.dataset.language)}catch{}
    });
  }
  const messages=document.getElementById('messages');
  if(!messages)return;
  const en=document.documentElement.lang==='en';
  const elem=(tag,value)=>{
    const node=document.createElement(tag);
    node.textContent=value;return node;
  };
  const status=text=>messages.replaceChildren(elem('p',text));
  const issue='https://github.com/Youngthre33/sirui-archive/issues/1';
  const comments='https://api.github.com/repos/Youngthre33/sirui-archive/issues/1/comments?per_page=100';
  async function load(){
    status(en?'Loading messages…':'正在读取留言…');
    const options={credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)};
    const response=await fetch(comments,options);
    if(!response.ok)throw new Error('unavailable');
    const rows=await response.json();
    if(!Array.isArray(rows))throw new Error('unavailable');
    const last=response.headers.get('Link')?.match(/<([^>]+)>;\s*rel="last"/)?.[1];
    if(last){
      const page=Number(new URL(last).searchParams.get('page'));
      if(Number.isSafeInteger(page)&&page>1){
        const more=await fetch(comments+'&page='+page,options);
        if(!more.ok)throw new Error('unavailable');
        const tail=await more.json();
        if(page>2)rows.length=0;
        rows.push(...tail);
      }
    }
    const recent=rows.filter(row=>Number.isSafeInteger(row?.id)&&row.user?.login&&row.body?.trim()).slice(-12).reverse();
    if(!recent.length){status(en?'No messages yet. Be the first to say hello.':'还没有留言，来打个招呼吧。');return}
    const fragment=document.createDocumentFragment();
    for(const row of recent){
      const item=document.createElement('article');
      const author=elem('a','@'+row.user.login);
      author.href=issue+'#issuecomment-'+row.id;author.target='_blank';author.rel='noopener noreferrer ugc';
      const time=elem('time',new Date(row.created_at).toLocaleDateString(en?'en-GB':'zh-CN',{dateStyle:'medium'}));
      time.dateTime=row.created_at;
      const body=elem('p',row.body.length>1000?row.body.slice(0,1000)+'…':row.body);
      body.dir='auto';
      item.append(author,time,body);fragment.append(item);
    }
    messages.replaceChildren(fragment);
  }
  load().catch(()=>status(en?'Messages could not load here. Choose “See all messages” to read them on GitHub.':'暂时无法读取留言。点上方「查看全部留言」即可前往 GitHub 阅读。'));
})();
