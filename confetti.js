/* confetti.js – lightweight canvas confetti engine */

(function () {
  'use strict';

  const COLORS = [
    '#41B8E4', '#1E2C6E', '#2A5298', '#D4A017',
    '#F5D97A', '#ffffff', '#ff6b9d', '#a78bfa'
  ];

  const canvas = document.getElementById('confetti-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let animId;
  let running = false;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x:    Math.random() * canvas.width,
      y:    -10,
      w:    6 + Math.random() * 8,
      h:    4 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      vx:   (Math.random() - 0.5) * 3,
      vy:   2 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin:  (Math.random() - 0.5) * 0.25,
      alpha: 1,
      decay: 0.008 + Math.random() * 0.006
    };
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x     += p.vx;
      p.y     += p.vy;
      p.angle += p.spin;
      p.vy    += 0.06; // gravity
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    particles = particles.filter(p => p.alpha > 0);

    if (running || particles.length > 0) {
      animId = requestAnimationFrame(loop);
    }
  }

  let emitCount = 0;
  let emitTimer;

  function emit() {
    const burst = 8;
    for (let i = 0; i < burst; i++) particles.push(createParticle());
    emitCount++;
    if (emitCount < 60) {          // ~3 seconds of burst at 20fps
      emitTimer = setTimeout(emit, 50);
    } else {
      running = false;
    }
  }

  window.startConfetti = function () {
    resize();
    particles = [];
    running   = true;
    emitCount = 0;
    clearTimeout(emitTimer);
    cancelAnimationFrame(animId);
    emit();
    loop();
  };

  window.addEventListener('resize', resize);
  resize();
})();
