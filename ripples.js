(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
  if (reducedMotion || !finePointer) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'water-ripple-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const heroEl = document.getElementById('hero-section');
  let W = 0;
  let H = 0;
  let dpr = 1;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const ripples = [];
  let rafId = 0;
  let lastX = -999;
  let lastY = -999;
  let lastAt = 0;

  function inHero(clientY) {
    if (!heroEl) return false;
    return clientY <= heroEl.getBoundingClientRect().bottom;
  }

  function spawn(x, y, strength = 1) {
    if (ripples.length >= 18) ripples.shift();
    ripples.push({
      x,
      y: y + window.scrollY, // anchored in page space so ripples feel grounded on the water surface
      r: 6,
      maxR: 135 + strength * 65,
      speed: 1.55 + strength * 0.55,
      alpha: 0.21 * strength,
      dual: strength > 1.05,
    });
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    rafId = 0;
    ctx.clearRect(0, 0, W, H);
    if (document.hidden || ripples.length === 0) return;

    const scrollY = window.scrollY;
    const clipTop = heroEl ? Math.max(0, heroEl.getBoundingClientRect().bottom) : 0;

    ctx.save();
    if (clipTop > 0) {
      ctx.beginPath();
      ctx.rect(0, clipTop, W, Math.max(0, H - clipTop));
      ctx.clip();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      const prog = rp.r / rp.maxR;
      if (prog >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      rp.r += rp.speed * (1.15 - prog * 0.65);

      const vy = rp.y - scrollY;
      if (vy + rp.r < clipTop || vy - rp.r > H) continue;

      const fade = Math.sin(Math.min(1, prog * 5) * (Math.PI * 0.5)) * Math.pow(1 - prog, 1.55);
      const a1 = rp.alpha * fade;
      if (a1 <= 0.003) continue;

      ctx.strokeStyle = `rgba(244, 244, 248, ${a1.toFixed(4)})`;
      ctx.lineWidth = Math.max(0.65, 1.35 * (1 - prog * 0.5));
      ctx.beginPath();
      ctx.arc(rp.x, vy, rp.r, 0, Math.PI * 2);
      ctx.stroke();

      const r2 = rp.r * 0.68;
      if (r2 > 5) {
        ctx.strokeStyle = `rgba(228, 228, 236, ${(a1 * 0.48).toFixed(4)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(rp.x, vy, r2, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (rp.dual && rp.r * 0.42 > 4) {
        ctx.strokeStyle = `rgba(212, 212, 224, ${(a1 * 0.28).toFixed(4)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(rp.x, vy, rp.r * 0.42, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    if (ripples.length > 0) {
      rafId = requestAnimationFrame(tick);
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (inHero(e.clientY)) return;
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist >= 44 && now - lastAt >= 95) {
        spawn(e.clientX, e.clientY, Math.min(1.25, 0.78 + dist * 0.004));
        lastX = e.clientX;
        lastY = e.clientY;
        lastAt = now;
      }
    },
    { passive: true },
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (inHero(e.clientY)) return;
      spawn(e.clientX, e.clientY, 1.45);
    },
    { passive: true },
  );
})();
