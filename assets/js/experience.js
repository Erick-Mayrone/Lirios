(() => {
  "use strict";
  const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const opening=$("#abertura"), enterButton=$("#entrar"), site=$("#conteudo"), progressBar=$("#progressBar"), video=$("#memoryVideo"), letterButton=$("#abrirCarta"), letterDialog=$("#cartaDialog");
  let entered=false;
  function enterExperience(){if(entered||!opening||!site)return;entered=true;document.documentElement.classList.add("is-entered");opening.classList.add("is-leaving");site.classList.add("is-visible");site.removeAttribute("aria-hidden");site.removeAttribute("inert");site.inert=false;if(video&&video.dataset.src&&!video.src){video.src=video.dataset.src;video.loading="eager";}const finish=()=>{opening.hidden=true;window.scrollTo({top:0,behavior:"auto"});updateProgress();site.focus({preventScroll:true});};if(reduceMotion.matches)finish();else window.setTimeout(finish,820);}
  if(enterButton)enterButton.addEventListener("click",enterExperience);
  let ticking=false;function updateProgress(){if(!progressBar)return;const s=document.documentElement.scrollHeight-window.innerHeight;progressBar.style.transform=`scaleX(${s>0?Math.min(1,Math.max(0,window.scrollY/s)):0})`;}
  window.addEventListener("scroll",()=>{if(ticking)return;ticking=true;window.requestAnimationFrame(()=>{updateProgress();ticking=false;});},{passive:true});window.addEventListener("resize",updateProgress,{passive:true});updateProgress();
  const revealItems=$$("[data-reveal]");if(reduceMotion.matches||!("IntersectionObserver" in window))revealItems.forEach(x=>x.classList.add("is-revealed"));else{const observer=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-revealed");obs.unobserve(e.target);}}),{rootMargin:"0px 0px -8% 0px",threshold:.08});revealItems.forEach(x=>observer.observe(x));}
  const navLinks=$$(".topbar nav a"),sections=$$("#historia,#lembrancas,#musica,#encerro");if("IntersectionObserver" in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;navLinks.forEach(a=>{if(a.getAttribute("href")===`#${e.target.id}`)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");});}),{rootMargin:"-32% 0px -56% 0px"});sections.forEach(s=>navObserver.observe(s));}
  function openDialog(dialog,opener){if(!dialog)return;dialog.dataset.openerId=opener&&opener.id?opener.id:"";if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}
  function closeDialog(dialog){if(!dialog)return;if(typeof dialog.close==="function")dialog.close();else dialog.removeAttribute("open");}
  if(letterButton&&letterDialog){letterButton.addEventListener("click",()=>openDialog(letterDialog,letterButton));$$("[data-fechar-carta]",letterDialog).forEach(b=>b.addEventListener("click",()=>closeDialog(letterDialog)));letterDialog.addEventListener("click",e=>{if(e.target===letterDialog)closeDialog(letterDialog);});letterDialog.addEventListener("close",()=>{const op=document.getElementById(letterDialog.dataset.openerId||"");if(op)op.focus();});}
  window.LIRIOS_DIALOG={openDialog,closeDialog,reduceMotion};
})();
