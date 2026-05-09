document.addEventListener('DOMContentLoaded', () => {

  /* ================= Slider ================= */
  const cards = document.querySelectorAll('.c3');
  let current = 0;

  function render(){
    cards.forEach((card,i)=>{
      card.className = 'c3';
      if(i === current) card.classList.add('c4');
      else if(i === (current - 1 + cards.length) % cards.length) card.classList.add('c5');
      else if(i === (current + 1) % cards.length) card.classList.add('c6');
    });
  }

  window.move = function(dir){
    current = (current + dir + cards.length) % cards.length;
    render();
  }

  if(cards.length){
    setInterval(()=>move(1),5000);
    render();
  }

  /* ================= Navbar Scroll ================= */
  const navbar = document.querySelector('.navbar');
  if(navbar){
    window.addEventListener('scroll',()=>{ 
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ================= Language Toggle ================= */
  let en = true;
  const langToggle = document.getElementById('lang-toggle');
  if(langToggle){
    langToggle.onclick = () => {
      en = !en;
      document.querySelectorAll('#nav-links .nav-link').forEach(link=>{
        link.textContent = en ? link.dataset.en : link.dataset.fa;
      });
      langToggle.textContent = en ? 'EN' : 'FA';
    };
  }

  /* ================= Touch Hover ================= */
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if(isTouchDevice){
    const hoverElements = document.querySelectorAll('.nav-link, .btn-main1');
    hoverElements.forEach(el=>{
      el.addEventListener('touchstart',()=>{
        hoverElements.forEach(i=>i.classList.remove('hovered'));
        el.classList.add('hovered');
      });
    });
    document.body.addEventListener('touchstart',(e)=>{
      if(!e.target.closest('.nav-link, .btn-main1')){
        hoverElements.forEach(i=>i.classList.remove('hovered'));
      }
    });
  }

  /* ================= Back To Top ================= */
  const backToTop = document.querySelector('.back-to-top');
  if(backToTop){
    window.addEventListener('scroll', () => {
      backToTop.style.display = window.scrollY > 200 ? 'flex' : 'none';
    });
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ================= Active Nav Link ================= */
  const links = document.querySelectorAll(".nav-link");
  const currentPage = decodeURIComponent(window.location.pathname.split("/").pop());
  links.forEach(link => {
    const linkPage = decodeURIComponent(link.getAttribute("href"));
    if (linkPage === currentPage || (currentPage === "" && linkPage === "index.html")) {
      link.classList.add("active");
    }
  });

  /* ================= Theme Toggle ================= */
  const themeBtn = document.getElementById('theme-toggle');
  if(themeBtn){
    let darkMode = localStorage.getItem('darkMode') === 'true';
    setTheme(darkMode);

    function setTheme(isDark){
      if(isDark){
        document.body.classList.add('dark-mode');
        themeBtn.textContent = "dark";
      } else {
        document.body.classList.remove('dark-mode');
        themeBtn.textContent = "light";
      }
      localStorage.setItem('darkMode', isDark);
    }

    ['click','touchend'].forEach(evt => {
      themeBtn.addEventListener(evt, (e)=>{
        e.preventDefault();
        darkMode = !darkMode;
        setTheme(darkMode);
      });
    });
  }

});
