document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.innerHTML = open
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // One reusable toggle system for videos, thumbnails and certificates.
  document.querySelectorAll('[data-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.toggle;
      const target = document.getElementById(id);
      if (!target) return;

      const isOpen = !target.hidden;
      document.querySelectorAll('.playlist-box:not([hidden]), .extra-thumbs:not([hidden]), .certificate-preview:not([hidden])').forEach(openTarget => {
        if (openTarget !== target) openTarget.hidden = true;
      });
      document.querySelectorAll('[data-toggle]').forEach(other => {
        if (other !== button) other.setAttribute('aria-expanded', 'false');
      });

      target.hidden = isOpen;
      button.setAttribute('aria-expanded', String(!isOpen));

      if (!isOpen) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
      }
    });
  });

  // Typing headline.
  const typingText = document.querySelector('.typing-text');
  const words = [
    'Professional Reels',
    'YouTube Video Editor',
    'CapCut Editor',
    'DaVinci Resolve Editor',
    'Social Media Content Editor'
  ];
  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeEffect() {
    if (!typingText) return;
    const word = words[wordIndex];
    typingText.textContent = deleting
      ? word.slice(0, Math.max(0, letterIndex--))
      : word.slice(0, letterIndex++);

    let delay = deleting ? 55 : 90;
    if (!deleting && letterIndex > word.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && letterIndex < 0) {
      deleting = false;
      letterIndex = 0;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    }
    window.setTimeout(typeEffect, delay);
  }
  typeEffect();

  // Mouse/touch-friendly horizontal dragging for desktop trackpads and mice.
  document.querySelectorAll('.video-slider, .thumb-row').forEach(slider => {
    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    slider.addEventListener('pointerdown', event => {
      dragging = true;
      startX = event.clientX;
      startScroll = slider.scrollLeft;
      slider.setPointerCapture?.(event.pointerId);
    });
    slider.addEventListener('pointermove', event => {
      if (!dragging) return;
      slider.scrollLeft = startScroll - (event.clientX - startX) * 1.2;
    });
    const stop = () => { dragging = false; };
    slider.addEventListener('pointerup', stop);
    slider.addEventListener('pointercancel', stop);
    slider.addEventListener('pointerleave', stop);
  });
});
