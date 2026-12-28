// K4.3661 — personal collection experience
const intro = document.querySelector('#cinematicIntro');
const introVideo = document.querySelector('#introVideo');
const skipIntro = document.querySelector('#introSkip');
const introDuration = 7200;
let introTimer;

function closeIntro(){
  if(!intro || intro.classList.contains('is-hidden')) return;
  clearTimeout(introTimer);
  intro.classList.add('is-hidden');
  document.body.classList.remove('intro-lock');
  introVideo?.pause();
}

if(intro){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){
    closeIntro();
  }else{
    document.body.classList.add('intro-lock');
    intro.classList.add('playing');
    if(introVideo){
      introVideo.muted = true;
      introVideo.playsInline = true;
      const play = introVideo.play();
      if(play && play.then){
        play.then(()=>intro.classList.add('has-video')).catch(()=>intro.classList.add('video-fallback'));
      }
      introVideo.addEventListener('error',()=>intro.classList.add('video-fallback'),{once:true});
    }
    introTimer = setTimeout(closeIntro,introDuration);
    skipIntro?.addEventListener('click',closeIntro,{once:true});
  }
}

// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add('visible'));

// Image slots: apply a real image when the matching file is added to assets.
document.querySelectorAll('[data-image]').forEach(card=>{
  const path = card.dataset.image;
  const probe = new Image();
  probe.onload = ()=>{card.style.backgroundImage = `linear-gradient(0deg,#050608a8,transparent 65%),url("${path}")`;card.classList.add('has-image');};
  probe.onerror = ()=>card.classList.add('awaiting-image');
  probe.src = path;
});

// Lightbox for gallery images once their files exist.
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox?.querySelector('.lightbox-image');
const lightboxTitle = lightbox?.querySelector('.lightbox-title');
document.querySelectorAll('.gallery-card').forEach(card=>card.addEventListener('click',()=>{
  if(!card.classList.contains('has-image')) return;
  lightboxImage.style.backgroundImage = `url("${card.dataset.image}")`;
  lightboxTitle.textContent = card.dataset.title || '';
  lightbox.showModal();
}));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click',()=>lightbox.close());
lightbox?.addEventListener('click',event=>{if(event.target===lightbox) lightbox.close();});

// Reveal the video player only when a real video file is available.
const showcaseVideo = document.querySelector('#showcaseVideo');
const videoPlaceholder = document.querySelector('#videoPlaceholder');
if(showcaseVideo && videoPlaceholder){
  showcaseVideo.addEventListener('loadeddata',()=>{videoPlaceholder.hidden=true;});
  showcaseVideo.addEventListener('error',()=>{videoPlaceholder.hidden=false;});
}

// Play the showcase video (muted) while it is on screen.
if(showcaseVideo && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  showcaseVideo.muted = true;
  new IntersectionObserver(([e])=>{e.isIntersecting ? showcaseVideo.play().catch(()=>{}) : showcaseVideo.pause();},{threshold:.5}).observe(showcaseVideo);
}
