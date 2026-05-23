// Sayfayı her zaman en üstten başlat
history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
window.addEventListener('load', () => window.scrollTo(0, 0));

// Hero arrow scroll
document.getElementById('heroArrow')?.addEventListener('click', () => {
  window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
});

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.topic-card, .trainer-card, .schedule-card, .about-grid, .about-stats').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});

// Trainer rows scroll animation
const trainerObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      trainerObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.trainer-row').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.15}s`;
  trainerObserver.observe(el);
});

// About visual corner animation
const aboutVisual = document.querySelector('.about-visual');
if (aboutVisual) {
  const visualObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        aboutVisual.classList.add('in-view');
        visualObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  visualObserver.observe(aboutVisual);
}

// Accordion
document.querySelectorAll('.acc-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Date chip click — auto-fill form
document.querySelectorAll('.btn-outline-light').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = e.target.closest('.schedule-card');
    const dateText = card?.querySelector('.sc-dates')?.textContent?.trim();
    const select = document.getElementById('dateChoice');
    if (dateText && select) {
      for (const opt of select.options) {
        if (opt.text.includes(dateText.split('–')[0].trim())) {
          select.value = opt.value;
          break;
        }
      }
    }
  });
});
