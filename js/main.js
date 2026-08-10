/* ==========================================================================
   SWEATHA'S PORTFOLIO MAIN SCRIPT
   Theme switcher, typing effect, scroll triggers, contact handling
   ========================================================================== */

(function () {
  'use strict';

  // 1. Dynamic Typing Effect
  const typingTextEl = document.getElementById('typing-text');
  const titles = [
    'B.Tech IT Student @ MPNMJ',
    'Web Developer',
    'Digital Marketer',
    'JavaScript Programmer',
    'Town Chess Champion (1st Prize) 🏆',
    'Creative Photo Editor',
    'Daily Diary Writer'
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingTextEl) return;

    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typingTextEl.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingTextEl.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // 2. Dark & Light Pink Theme Switcher
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');

  function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('sweatha-theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('sweatha-theme') || 'dark';
  setTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.body.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  // 3. Navbar Scroll Effect & Active Section Tracking
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentSec = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.clientHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSec = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSec}`) {
        link.classList.add('active');
      }
    });

    // Skill Bar Fill Trigger
    const skillsSec = document.getElementById('skills');
    if (skillsSec) {
      const secTop = skillsSec.offsetTop - 300;
      if (window.scrollY >= secTop) {
        document.querySelectorAll('.progress-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.progress || '85%';
        });
      }
    }
  });

  // 4. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.textContent = '☰';
      });
    });
  }

  // 5. Interactive Hobby Tabs Switcher
  const hobbyTabBtns = document.querySelectorAll('.hobby-tab-btn');
  const hobbyPanes = document.querySelectorAll('.hobby-pane');

  hobbyTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      hobbyTabBtns.forEach(b => b.classList.remove('active'));
      hobbyPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.dataset.target;
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // 6. Glassmorphism Contact Form Handling
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Message...</span> ⏳';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Message Sent Successfully!</span> ✨';
        submitBtn.style.background = 'linear-gradient(135deg, #00b09b, #96c93d)';
        
        if (formFeedback) {
          formFeedback.style.display = 'block';
          formFeedback.innerHTML = '✨ Thank you for reaching out! Sweatha will get back to you soon.';
        }

        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = '<span>Send Message</span> 🚀';
          submitBtn.style.background = 'var(--accent-gradient)';
          if (formFeedback) formFeedback.style.display = 'none';
        }, 4000);
      }, 1200);
    });
  }
})();
