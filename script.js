// ===================================================
// 1. SCROLL SNAP + GIRO DE ESTRELLA EN index.html
// ===================================================
const snapContainer = document.getElementById('snapContainer');
const sections = document.querySelectorAll('.snap-section');
const dotLinks = document.querySelectorAll('.section-dots a');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const floatingStar = document.getElementById('floatingStar');

if (sections.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const revealEl = entry.target.querySelector('.reveal');
      if (entry.isIntersecting) {
        if (revealEl) revealEl.classList.add('visible');

        const id = entry.target.getAttribute('id');

        dotLinks.forEach((dot) => {
          dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
        });

        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    root: snapContainer || null,
    threshold: 0.45
  });

  sections.forEach((sec) => observer.observe(sec));

  // Rotación continua de la estrella según el scroll vertical
  if (snapContainer && floatingStar) {
    snapContainer.addEventListener('scroll', () => {
      const deg = (snapContainer.scrollTop / 4) * -1; // gira hacia la izquierda al bajar
      floatingStar.style.transform = `rotate(${deg}deg)`;
    });
  }
}

// ===================================================
// 2. MODAL / POPUP ASK DEMO
// ===================================================
const demoModal = document.getElementById('demoModal');
const openButtons = document.querySelectorAll('[data-open-demo]');
const closeBtn = document.getElementById('closeDemoModal');
const demoForm = document.getElementById('demoForm');
const formStatus = document.getElementById('formStatus');

if (demoModal) {
  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      demoModal.classList.add('open');
      demoModal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    demoModal.classList.remove('open');
    demoModal.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', closeModal);

  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && demoModal.classList.contains('open')) {
      closeModal();
    }
  });

  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.style.display = 'block';
    demoForm.reset();
  });
}

// ===================================================
// 3. SLIDER HORIZONTAL FULLSCREEN EN apps.html
// ===================================================
const sliderTrack = document.getElementById('sliderTrack');
const appSlides = document.querySelectorAll('.app-slide');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const slideCounter = document.getElementById('slideCounter');
const progressFill = document.getElementById('progressFill');

if (sliderTrack) {
  const totalSlides = appSlides.length;
  let currentIndex = 0;

  const updateSlider = () => {
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}vw)`;
    slideCounter.textContent = `0${currentIndex + 1} / 0${totalSlides}`;
    progressFill.style.transform = `translateX(${currentIndex * 100}%)`;
    prevSlide.disabled = currentIndex === 0;
    nextSlide.disabled = currentIndex === totalSlides - 1;

    appSlides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === currentIndex);
    });

    if (floatingStar) {
      floatingStar.style.transform = `rotate(${-currentIndex * 90}deg)`;
    }
  };

  nextSlide.addEventListener('click', () => {
    if (currentIndex < totalSlides - 1) {
      currentIndex++;
      updateSlider();
    }
  });

  prevSlide.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentIndex < totalSlides - 1) {
      currentIndex++;
      updateSlider();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
}