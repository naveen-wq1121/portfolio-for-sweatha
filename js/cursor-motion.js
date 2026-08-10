/* ==========================================================================
   DYNAMIC MOUSE MOTION & PARTICLE PHYSICS ENGINE
   Pink trail, magnetic snapping, and particle burst effects
   ========================================================================== */

(function () {
  'use strict';

  const canvas = document.getElementById('motion-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = {
    x: width / 2,
    y: height / 2,
    targetX: width / 2,
    targetY: height / 2,
    isHovering: false,
    speed: 0,
    lastX: width / 2,
    lastY: height / 2
  };

  const cursorDot = document.querySelector('.custom-cursor');
  const cursorFollower = document.querySelector('.custom-cursor-follower');

  // Resize handler
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Track Mouse Movement
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;

    const dx = mouse.targetX - mouse.lastX;
    const dy = mouse.targetY - mouse.lastY;
    mouse.speed = Math.sqrt(dx * dx + dy * dy);

    mouse.lastX = mouse.targetX;
    mouse.lastY = mouse.targetY;

    // Spawn trail particles on motion
    if (mouse.speed > 2) {
      const count = Math.min(Math.floor(mouse.speed / 4), 5);
      for (let i = 0; i < count; i++) {
        createParticle(mouse.targetX, mouse.targetY);
      }
    }
  });

  // Particles array
  const particles = [];
  const sparkles = [];

  class Particle {
    constructor(x, y) {
      this.x = x + (Math.random() - 0.5) * 10;
      this.y = y + (Math.random() - 0.5) * 10;
      this.size = Math.random() * 4 + 2;
      this.vx = (Math.random() - 0.5) * 2;
      this.vy = (Math.random() - 0.5) * 2 - 1;
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.015;
      
      // Theme colors
      const isLight = document.body.getAttribute('data-theme') === 'light';
      const pinkHue = Math.floor(Math.random() * 40) + 320; // 320 to 360 (Hot pink to magenta)
      this.color = `hsla(${pinkHue}, 100%, ${isLight ? '45%' : '65%'}, `;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.size *= 0.96;
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.shadowBlur = 12;
      ctx.shadowColor = 'rgba(255, 45, 137, 0.8)';
      ctx.fill();
      ctx.restore();
    }
  }

  class Sparkle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.size = Math.random() * 5 + 3;
      this.alpha = 1;
      this.decay = Math.random() * 0.03 + 0.02;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.1; // subtle gravity
      this.alpha -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 200, 235, ${this.alpha})`;
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ff2d89';
      ctx.fill();
      ctx.restore();
    }
  }

  function createParticle(x, y) {
    if (particles.length < 120) {
      particles.push(new Particle(x, y));
    }
  }

  // Click Sparkle Explosion
  window.addEventListener('click', (e) => {
    for (let i = 0; i < 20; i++) {
      sparkles.push(new Sparkle(e.clientX, e.clientY));
    }
  });

  // Magnetic Pull & Cursor Interpolation
  function renderCursor() {
    // Lerp mouse position
    mouse.x += (mouse.targetX - mouse.x) * 0.2;
    mouse.y += (mouse.targetY - mouse.y) * 0.2;

    if (cursorDot && cursorFollower) {
      cursorDot.style.left = `${mouse.targetX}px`;
      cursorDot.style.top = `${mouse.targetY}px`;
      
      cursorFollower.style.left = `${mouse.x}px`;
      cursorFollower.style.top = `${mouse.y}px`;
    }
  }

  // Hover detection for interactive magnetic elements
  const interactiveEls = document.querySelectorAll('a, button, .glass-card, .chess-square, .slider, .preset-btn, .hobby-tab-btn');
  interactiveEls.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });

  // Animation Loop
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0 || particles[i].size <= 0.2) {
        particles.splice(i, 1);
      }
    }

    // Update & draw sparkles
    for (let i = sparkles.length - 1; i >= 0; i--) {
      sparkles[i].update();
      sparkles[i].draw();
      if (sparkles[i].alpha <= 0) {
        sparkles.splice(i, 1);
      }
    }

    renderCursor();
    requestAnimationFrame(loop);
  }

  loop();
})();
