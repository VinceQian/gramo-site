(() => {
  const zh = document.documentElement.lang === 'zh-CN';
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  if (window.HTMLDialogElement && HTMLDialogElement.prototype.showModal) {
    const dialog = document.createElement('dialog');
    dialog.className = 'dialog-zoom';
    dialog.setAttribute('aria-label',zh ? '图片预览' : 'Enlarged image');
    dialog.innerHTML = '<button aria-label="Close" type="button">×</button><img alt="">';
    $('button',dialog).setAttribute('aria-label',zh ? '关闭图片' : 'Close enlarged image');
    document.body.append(dialog);
    dialog.addEventListener('click', () => dialog.close());
    all('.magnify').forEach(link => link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const img = $('img',dialog);
      img.src = link.href;
      img.alt = $('img',link).alt;
      dialog.showModal();
    }));
  }
  all('.demo-diary').forEach(diary => {
    const buttons = all('[data-step]',diary);
    const shots = all('[data-description]',diary);
    function select(index) {
      buttons.forEach((b,i) => {
        b.setAttribute('aria-pressed',String(i===index));
        shots[i].hidden=i!==index;
      });
      $('.stepcopy',diary).textContent=shots[index].dataset.description;
    }
    buttons.forEach((b,i) => b.addEventListener('click',()=>select(i)));
    select(0);
  });
  const area = $('.film-area');
  if (!area) return;
  const track = $('.film-track',area), pin = $('.film-pin',area), movie = $('video',area);
  const follow = $('.follow',area), cues = all('[data-time]',area);
  let linked=false, offset=0, target=null, pending=false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gap = document.querySelector('.navbar') ? 64 : 10;
  const clamp = x => Math.max(0,Math.min(x,1));
  follow.hidden=false;
  follow.setAttribute('aria-label',zh ? '跟随滚动播放' : 'Link video to scrolling');
  $('.cues',area).hidden=false;
  function layout() {
    offset=Math.max(gap, (innerHeight-pin.offsetHeight+gap)/2);
    area.style.setProperty('--pin',offset+'px');
    area.style.setProperty('--stay',pin.offsetHeight+'px');
  }
  function highlight(t) {
    let idx=0;
    cues.forEach((b,i)=>{if(t>=Number(b.dataset.time)-.4)idx=i});
    cues.forEach((b,i)=>b.setAttribute('aria-current',String(idx===i)));
  }
  function seek() {
    if (target===null || !movie.paused || movie.seeking || !movie.readyState) return;
    if (Math.abs(movie.currentTime-target)>.032) movie.currentTime=target;
    highlight(target);
    if(!linked && Math.abs(movie.currentTime-target)<.04) target=null;
  }
  function requestFrame(t) {
    target=t;
    if(!movie.readyState && movie.preload==='none'){movie.preload='auto';movie.load();}
    seek();
  }
  function move() {
    pending=false;
    if (!linked) return;
    const rect=track.getBoundingClientRect();
    if(rect.top>innerHeight || rect.bottom<0) return;
    const progress=clamp((offset-rect.top)/Math.max(1,rect.height-pin.offsetHeight));
    requestFrame(progress*24.94);
  }
  function queue(){if(!pending&&linked){pending=true;requestAnimationFrame(move)}}
  function toggle(on,keep=true) {
    const before=pin.getBoundingClientRect().top;
    layout();
    linked=on;
    area.classList.toggle('is-linked',on);
    follow.setAttribute('aria-pressed',String(on));
    follow.textContent=zh ? (on?'已跟随滚动':'跟随滚动') : (on?'Scroll linked':'Link to scroll');
    if(on) {
      movie.pause();
      if (keep) {
        const pos=track.getBoundingClientRect();
        const ratio=clamp(movie.currentTime/24.94);
        window.scrollBy({top:pos.top-offset+ratio*(pos.height-pin.offsetHeight),behavior:'instant'});
      }
    } else target=null;
    if(keep) {
      const shift=pin.getBoundingClientRect().top-before;
      if(Math.abs(shift)>1 && !on)window.scrollBy({top:shift,behavior:'instant'});
    }
    queue();
  }
  follow.onclick=()=>toggle(!linked);
  cues.forEach(btn=>btn.onclick=()=>{
    movie.pause();
    if(linked) toggle(false);
    requestFrame(Number(btn.dataset.time));
  });
  movie.addEventListener('loadedmetadata',seek);
  movie.addEventListener('loadeddata',seek);
  movie.addEventListener('seeked',seek);
  movie.addEventListener('pointerdown',()=>{if(linked){target=null;toggle(false)}});
  reduced.addEventListener('change',()=>{if(reduced.matches&&linked)toggle(false,false)});
  movie.addEventListener('play',()=>{
    target=null;
    if(linked)toggle(false);
    if(movie.duration-movie.currentTime<.24)movie.currentTime=0;
  });
  movie.addEventListener('timeupdate',()=>{if(!linked)highlight(movie.currentTime)});
  movie.addEventListener('error',()=>{if(linked)toggle(false);follow.hidden=true;$('.cues',area).hidden=true;});
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',()=>{layout();queue()});
  if(window.ResizeObserver)new ResizeObserver(()=>{layout();queue()}).observe(pin);
  highlight(0);
  toggle(!reduced.matches && !navigator.connection?.saveData && innerHeight>470 && innerHeight>pin.offsetHeight+gap,false);
})();
