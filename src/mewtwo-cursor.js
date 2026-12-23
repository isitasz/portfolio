import animations from './assets/mewtwo/animation.json';
import './mewtwo-cursor.css';

// The original Windows cursor frames are drawn over the page for animation.
if (typeof window !== 'undefined' && matchMedia('(any-pointer: fine)').matches) {
  const canvas = document.createElement('canvas');
  const scale = 1.5;
  canvas.width = canvas.height = 48;
  canvas.className = 'mewtwo-cursor';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  const images = {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, visible = false, pressed = false, hovering = false, frame = 0, last = 0;

  const sources = {
    float: '/images/mewtwo/float.png',
    standing: '/images/mewtwo/standing.png',
    curious: '/images/mewtwo/curious.png'
  };
  for (const name of Object.keys(sources)) {
    images[name] = new Image();
    images[name].src = sources[name];
  }
  document.body.appendChild(canvas);

  function hide() {
    visible = false;
    pressed = false;
    hovering = false;
    document.documentElement.classList.remove('mewtwo-cursor-active');
    canvas.style.visibility = 'hidden';
  }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return hide();
    x = event.clientX;
    y = event.clientY;
    visible = true;
  }, { passive: true });
  window.addEventListener('pointerover', event => {
    if (!(event.target instanceof Element)) return;
    // Read the page's cursor style before applying our cursor override.
    const root = document.documentElement;
    const active = root.classList.contains('mewtwo-cursor-active');
    if (active) root.classList.remove('mewtwo-cursor-active');
    const clickable = getComputedStyle(event.target).cursor === 'pointer' ||
      !!event.target.closest('a[href], button:not(:disabled), [role="button"]');
    if (active) root.classList.add('mewtwo-cursor-active');
    if (hovering !== clickable) { hovering = clickable; frame = 0; last = 0; }
  }, { passive: true });
  window.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      pressed = true;
      frame = 0;
      last = 0;
    }
  }, { passive: true });
  window.addEventListener('pointerup', () => { pressed = false; frame = 0; last = 0; });
  window.addEventListener('pointercancel', hide);
  window.addEventListener('blur', hide);
  document.documentElement.addEventListener('pointerleave', hide);

  function draw(time) {
    const name = pressed ? 'standing' : hovering ? 'curious' : 'float';
    const animation = animations[name];
    const image = images[name];
    if (visible && ctx && image.complete && image.naturalWidth) {
      frame %= animation.sequence.length;
      if (!last) last = time;
      if (!motion.matches && time - last >= animation.durations[frame]) {
        frame = (frame + 1) % animation.sequence.length;
        last = time;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, animation.sequence[motion.matches ? 0 : frame] * animation.width, 0,
        animation.width, animation.height, 0, 0, canvas.width, canvas.height);
      canvas.style.transform = `translate(${x - animation.hotspot[0] * scale}px, ${y - animation.hotspot[1] * scale}px)`;
      canvas.style.visibility = 'visible';
      document.documentElement.classList.add('mewtwo-cursor-active');
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
