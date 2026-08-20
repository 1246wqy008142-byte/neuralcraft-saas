/* NeuralCraft — Shared JavaScript */
(function(){
  'use strict';

  // ===== Header Scroll Behavior =====
  const header=document.getElementById('header');
  if(header){
    let lastScrollY=0,scrollThreshold=100,ticking=false;
    function updateHeader(){
      const scrollY=window.scrollY;
      if(scrollY>scrollThreshold)header.classList.add('scrolled');else header.classList.remove('scrolled');
      if(scrollY>lastScrollY&&scrollY>300)header.classList.add('hidden');else header.classList.remove('hidden');
      lastScrollY=scrollY;ticking=false;
    }
    window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateHeader);ticking=true;}});
  }

  // ===== Mobile Menu =====
  const menuToggle=document.getElementById('menuToggle');
  const mobileMenu=document.getElementById('mobileMenu');
  if(menuToggle&&mobileMenu){
    menuToggle.addEventListener('click',()=>{
      menuToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow=mobileMenu.classList.contains('active')?'hidden':'';
    });
    mobileMenu.querySelectorAll('a').forEach(link=>{
      link.addEventListener('click',()=>{
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow='';
      });
    });
  }

  // ===== Scroll Reveal =====
  const revealElements=document.querySelectorAll('.reveal');
  if(revealElements.length){
    const revealObserver=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});
    },{threshold:0.1,rootMargin:'0px 0px -50px 0px'});
    revealElements.forEach(el=>revealObserver.observe(el));
  }

  // ===== Smooth Scroll for Anchors =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
      const targetId=this.getAttribute('href');
      if(targetId==='#')return;
      const target=document.querySelector(targetId);
      if(target){e.preventDefault();window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'});}
    });
  });

  // ===== Toast =====
  window.showToast=function(message,type='info'){
    const existing=document.querySelector('.toast-notification');
    if(existing)existing.remove();
    const toast=document.createElement('div');
    toast.className='toast-notification';
    toast.textContent=message;
    const borderColor=type==='error'?'rgba(224,80,80,0.3)':type==='success'?'rgba(80,200,120,0.3)':var(--border-default);
    toast.style.cssText=`position:fixed;bottom:24px;left:50%;transform:translateX(-50%)translateY(20px);background:#1a2233;color:#f0f2f5;padding:12px 24px;border-radius:10px;border:1px solid ${borderColor};font-size:0.875rem;font-weight:500;z-index:9999;opacity:0;transition:all 0.4s cubic-bezier(0.075,0.82,0.165,1);box-shadow:0 20px 48px rgba(0,0,0,0.5);white-space:nowrap;max-width:90vw;`;
    document.body.appendChild(toast);
    requestAnimationFrame(()=>{toast.classList.add('show');});
    setTimeout(()=>{toast.classList.remove('show');setTimeout(()=>toast.remove(),400);},3000);
  };

  // ===== Form Validation Helpers =====
  window.validateEmail=function(email){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);};
  window.validatePhone=function(phone){return /^1[3-9]\d{9}$/.test(phone);};
  window.validateRequired=function(value){return value.trim().length>0;};
  window.showFieldError=function(input,message){
    input.classList.add('error');
    const group=input.closest('.form-group');
    if(group){const err=group.querySelector('.form-error');if(err){err.textContent=message;err.classList.add('show');}}
  };
  window.clearFieldError=function(input){
    input.classList.remove('error');
    const group=input.closest('.form-group');
    if(group){const err=group.querySelector('.form-error');if(err)err.classList.remove('show');}
  };

  // ===== Coming Soon Handler =====
  document.querySelectorAll('a[href="#"],button[data-action="coming-soon"]').forEach(el=>{
    el.addEventListener('click',function(e){
      if(this.getAttribute('href')==='#'||this.dataset.action==='coming-soon'){
        e.preventDefault();
        window.showToast('功能即将上线，敬请期待！');
      }
    });
  });

  // ===== Set Active Nav Link =====
  const currentPage=window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-link').forEach(link=>{
    const href=link.getAttribute('href');
    if(href&&href.includes(currentPage))link.classList.add('active');
  });
})();
