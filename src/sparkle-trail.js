(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed', inset: '0', width: '100%', height: '100%',
    pointerEvents: 'none', zIndex: '2147483647'
  });
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  document.body.appendChild(canvas);
  let width, height, ratio, frame = 0, lastX, lastY;
  const particles = [];
  const colors = ['#ffffff', '#f2c5ff', '#d6a3ff', '#bba5ff', '#ffd2f0'];
  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  function add(x, y) {
    particles.push({
      x: x + (Math.random() - .5) * 12,
      y: y + (Math.random() - .5) * 8,
      vx: (Math.random() - .5) * 1.1,
      vy: .45 + Math.random() * 1.15,
      size: 2 + Math.random() * 5,
      life: 1,
      decay: .012 + Math.random() * .015,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  function drawStar(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.quadraticCurveTo(x + size * .2, y - size * .2, x + size * .8, y);
    ctx.quadraticCurveTo(x + size * .2, y + size * .2, x, y + size);
    ctx.quadraticCurveTo(x - size * .2, y + size * .2, x - size * .8, y);
    ctx.quadraticCurveTo(x - size * .2, y - size * .2, x, y - size);
    ctx.fill();
  }
  let previous = 0;
  function animate(now) {
    const dt = Math.min(2, (now - (previous || now)) / 16.67 || 1);
    previous = now;
    ctx.clearRect(0, 0, width, height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= p.decay * dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += (p.vx + Math.sin(now / 180 + p.phase) * .25) * dt;
      p.y += p.vy * dt;
      p.vy += .018 * dt;
      ctx.globalAlpha = p.life * (.72 + .28 * Math.sin(now / 85 + p.phase));
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 9;
      drawStar(p.x, p.y, p.size * (.4 + .6 * p.life));
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    if (particles.length) frame = requestAnimationFrame(animate);
    else { frame = 0; previous = 0; }
  }
  window.addEventListener('pointermove', e => {
    if (reducedMotion.matches || e.pointerType === 'touch') return;
    const x = e.clientX, y = e.clientY;
    if (lastX === undefined) { lastX = x; lastY = y; }
    const distance = Math.hypot(x - lastX, y - lastY);
    if (distance < 4) return;
    const count = Math.min(12, Math.ceil(distance / 7));
    for (let i = 1; i <= count && particles.length < 180; i++) {
      const t = i / count;
      add(lastX + (x - lastX) * t, lastY + (y - lastY) * t);
    }
    lastX = x;
    lastY = y;
    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { lastX = lastY = undefined; });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      particles.length = 0;
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      ctx.clearRect(0, 0, width, height);
    }
  });
  window.addEventListener('resize', resize);
  resize();
})();
