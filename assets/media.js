(function () {
  'use strict';
  const lang=document.documentElement.lang;
  const labels=lang==='en'?{close:'Close player',count:'videos'}:{close:'Закрити плеєр',count:'відео'};
  let active=null;
  function closePlayer(restoreFocus){
    if(!active)return;
    const {preview,link,player,bar}=active;
    player.remove();bar.remove();link.hidden=false;
    active=null;
    if(restoreFocus)link.focus();
  }
  document.querySelectorAll('.video-trigger[data-video]').forEach(link=>{
    const id=link.dataset.video;
    if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
      event.preventDefault();
      closePlayer(false);
      const preview=link.parentElement;
      const frame=document.createElement('iframe');
      frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
      frame.title=link.dataset.title;
      frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin';
      const player=document.createElement('div');player.className='inline-player';player.append(frame);
      const bar=document.createElement('div');bar.className='player-bar';
      const close=document.createElement('button');close.className='player-close';close.type='button';close.textContent=labels.close+' ×';close.addEventListener('click',()=>closePlayer(true));bar.append(close);
      link.hidden=true;preview.append(player,bar);active={preview,link,player,bar};close.focus();
    });
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active)closePlayer(true);});
  const filter=document.querySelector('.video-filters');
  if(filter){
    filter.hidden=false;
    const buttons=[...filter.querySelectorAll('button[data-filter]')],cards=[...document.querySelectorAll('.gallery .video-card')],counter=document.querySelector('.gallery-count');
    buttons.forEach(button=>button.addEventListener('click',()=>{
      closePlayer(false);let total=0;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      cards.forEach(c=>{c.hidden=button.dataset.filter!=='all'&&button.dataset.filter!==c.dataset.category;if(!c.hidden)total++;});
      counter.textContent=total+' '+labels.count;
    }));
  }
})();
