/* ==========================================
   CHEF EDWARD'S — Script
   Language Switcher, Animations, Interactions
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========================
  // 1. LANGUAGE SYSTEM
  // ========================
  const langButtons = document.querySelectorAll('.lang-switch button');
  let currentLang = 'tr'; // Default

  function switchLanguage(lang) {
    currentLang = lang;
    
    // Update active button
    langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Switch all translatable elements
    document.querySelectorAll('[data-tr]').forEach(el => {
      el.textContent = el.dataset[lang];
    });

    // Switch placeholder text
    document.querySelectorAll('[data-tr-placeholder]').forEach(el => {
      el.placeholder = lang === 'tr' ? el.dataset.trPlaceholder : el.dataset.enPlaceholder;
    });

    // Switch href attributes for tel/links if needed
    document.querySelectorAll('[data-tr-href]').forEach(el => {
      el.href = lang === 'tr' ? el.dataset.trHref : el.dataset.enHref;
    });

    // Persist preference
    localStorage.setItem('chef-edwards-lang', lang);
  }

  // Event listeners for lang buttons
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
  });

  // Load saved preference
  const savedLang = localStorage.getItem('chef-edwards-lang');
  if (savedLang) {
    switchLanguage(savedLang);
  } else {
    switchLanguage('tr');
  }

  // ========================
  // 2. NAVBAR
  // ========================
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.navbar-nav');
  const navLinks = document.querySelectorAll('.navbar-nav a');

  // Scroll effect
  function handleNavScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ========================
  // 3. SMOOTH SCROLL
  // ========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================
  // 4. REVEAL ANIMATIONS
  // ========================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========================
  // 5. (Testimonials Marquee — CSS-only, no JS needed)
  // ========================

  // ========================
  // 5b. INTERACTIVE MAP CARD
  // ========================
  const mapWrapper = document.getElementById('locationMap');
  const mapCard = document.getElementById('mapCard');

  if (mapCard && mapWrapper) {
    let isMapExpanded = false;

    // 3D Tilt on mouse move
    mapWrapper.addEventListener('mousemove', (e) => {
      const rect = mapWrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      const rotateY = deltaX * 6;
      const rotateX = deltaY * -6;

      mapCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    // Hover state
    mapWrapper.addEventListener('mouseenter', () => {
      mapCard.classList.add('hovered');
      if (!isMapExpanded) {
        mapWrapper.classList.add('show-hint');
      }
    });

    mapWrapper.addEventListener('mouseleave', () => {
      mapCard.classList.remove('hovered');
      mapWrapper.classList.remove('show-hint');
      mapCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });

    // Click to expand/collapse
    mapWrapper.addEventListener('click', () => {
      isMapExpanded = !isMapExpanded;
      mapCard.classList.toggle('expanded', isMapExpanded);
      mapWrapper.classList.toggle('show-hint', !isMapExpanded && mapCard.classList.contains('hovered'));
    });
  }

  // ========================
  // 6. PARALLAX EFFECTS
  // ========================
  let ticking = false;

  function handleParallax() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.pageYOffset;
        const heroBg = document.querySelector('.hero-bg');
        
        if (heroBg && scrollY < window.innerHeight) {
          heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.3}px)`;
        }
        
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleParallax);

  // ========================
  // 7. GALLERY LIGHTBOX EFFECT
  // ========================
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('expanded');
    });
  });

  // ========================
  // 8. COUNTER ANIMATION
  // ========================
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function update() {
      start += increment;
      if (start < target) {
        el.textContent = Math.floor(start) + '+';
        requestAnimationFrame(update);
      } else {
        el.textContent = target + '+';
      }
    }
    
    update();
  }

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ========================
  // 9. STAGGERED ANIMATIONS
  // ========================
  const staggerContainers = document.querySelectorAll('.stagger-container');
  
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll('.stagger-item');
        children.forEach((child, i) => {
          setTimeout(() => {
            child.classList.add('active');
          }, i * 150);
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  staggerContainers.forEach(c => staggerObserver.observe(c));

  // ========================
  // 10. LOADING ANIMATION
  // ========================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    const loader = document.querySelector('.page-loader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
      }, 800);
    }
  });

});

// CANVAS ANIMATION INJECTION
document.addEventListener("DOMContentLoaded", () => {
  const TOTAL_FRAMES = 224;
  const INITIAL_PRELOAD_COUNT = 30;
  const IS_MOBILE = window.innerWidth <= 768;
  const frameStep = IS_MOBILE ? 2 : 1;
  const targetFPS = 24;
  const frameInterval = 1000 / targetFPS;

  let framePaths = [];
  for (let i = 1; i <= TOTAL_FRAMES; i += frameStep) {
    const padded = i.toString().padStart(3, "0");
    framePaths.push(`frames/ezgif-frame-${padded}.jpg`);
  }

  const loadedImages = [];
  let isAutoplaying = false;
  let autoplayFrameIndex = 0;
  let lastDrawTime = 0;
  let reqAnimFrameId = null;

  const canvas = document.getElementById("hero-canvas");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  const scrollZone = document.querySelector(".scroll-zone");
  const heroContent = document.querySelector(".hero-content");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const currentIndex = isAutoplaying ? autoplayFrameIndex : getCurrentScrollFrameIndex();
    drawFrame(currentIndex);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function drawFrame(index) {
    if (!loadedImages[index] || !loadedImages[index].complete) return;
    const img = loadedImages[index];
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      offsetY = 0;
      offsetX = (canvas.width - drawWidth) / 2;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }

  function startPreload() {
    let imagesToLoadForInitial = Math.min(INITIAL_PRELOAD_COUNT, framePaths.length);
    let loadedInitialCount = 0;
    for (let i = 0; i < imagesToLoadForInitial; i++) {
      const img = new Image();
      img.src = framePaths[i];
      img.onload = () => {
        loadedImages[i] = img;
        loadedInitialCount++;
        if (loadedInitialCount === imagesToLoadForInitial) finishInitialLoad();
      };
      img.onerror = () => { loadedImages[i] = null; loadedInitialCount++; if (loadedInitialCount === imagesToLoadForInitial) finishInitialLoad(); }
    }
  }

  function finishInitialLoad() {
    isAutoplaying = true;
    lastDrawTime = performance.now();
    reqAnimFrameId = requestAnimationFrame(autoplayLoop);
    loadRemainingFrames();
  }

  function loadRemainingFrames() {
    let imagesToLoadForInitial = Math.min(INITIAL_PRELOAD_COUNT, framePaths.length);
    for (let i = imagesToLoadForInitial; i < framePaths.length; i++) {
      const img = new Image();
      img.src = framePaths[i];
      img.onload = () => { loadedImages[i] = img; };
      img.onerror = () => { loadedImages[i] = null; };
    }
  }

  function autoplayLoop(timestamp) {
    if (!isAutoplaying) return;
    const elapsed = timestamp - lastDrawTime;
    if (elapsed > frameInterval) {
      autoplayFrameIndex = (autoplayFrameIndex + 1) % loadedImages.length;
      drawFrame(autoplayFrameIndex);
      lastDrawTime = timestamp - (elapsed % frameInterval);
    }
    reqAnimFrameId = requestAnimationFrame(autoplayLoop);
  }

  function getCurrentScrollFrameIndex() {
    if (!scrollZone) return 0;
    const heroHeight = heroContent ? heroContent.offsetHeight : window.innerHeight;
    const startScroll = window.scrollY;
    const maxScroll = scrollZone.offsetHeight;
    let progress = startScroll / maxScroll;
    progress = Math.max(0, Math.min(1, progress));
    return Math.round(progress * (loadedImages.length - 1));
  }

  window.addEventListener("scroll", () => {
    const heroHeight = heroContent ? heroContent.offsetHeight : window.innerHeight;
    if (window.scrollY > 10) {
      if (isAutoplaying) {
        isAutoplaying = false;
        cancelAnimationFrame(reqAnimFrameId);
      }
      if (window.scrollY <= heroHeight + scrollZone.offsetHeight) {
        const targetIndex = getCurrentScrollFrameIndex();
        drawFrame(targetIndex);
      }
    } else {
      if (!isAutoplaying && loadedImages[autoplayFrameIndex]) {
        isAutoplaying = true;
        lastDrawTime = performance.now();
        reqAnimFrameId = requestAnimationFrame(autoplayLoop);
      }
    }
  });

  startPreload();
});

