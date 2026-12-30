(() => {
  const box = document.getElementById('lightbox');
  const big = box.querySelector('img');
  document.querySelectorAll('.place-grid img, .school-row img').forEach((img) => img.addEventListener('click', () => {
    big.src = img.src; big.alt = img.alt; box.showModal();
  }));
  box.addEventListener('click', (e) => { if (e.target !== big) box.close(); });

  // only one video plays at a time
  const videos = document.querySelectorAll('video');
  videos.forEach((v) => v.addEventListener('play', () => videos.forEach((o) => { if (o !== v) o.pause(); })));

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.feature-card, .stat, .place-grid figure, .school-row figure').forEach((el) => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg');
        el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 12 + 'deg');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  const canvas = document.getElementById('embers');
  const ctx = canvas.getContext('2d');
  let w, h, visible = true;
  const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
  resize();
  addEventListener('resize', resize);
  const dots = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), z: 0.3 + Math.random() }));
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffb45c';
    dots.forEach((d) => {
      d.y -= 0.0012 * d.z;
      if (d.y < 0) { d.y = 1; d.x = Math.random(); }
      ctx.globalAlpha = 0.6 * d.y;
      ctx.beginPath();
      ctx.arc(d.x * w, d.y * h, 2.2 * d.z, 0, Math.PI * 2);
      ctx.fill();
    });
    if (visible) requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => {
    const was = visible; visible = e.isIntersecting;
    if (visible && !was) draw();
  }).observe(canvas);
  draw();
})();
