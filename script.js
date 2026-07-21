// ---------- Signal scope: square wave settling into a live sine trace ----------
(function () {
  const path = document.getElementById('scopePath');
  if (!path) return;
  const W = 1000, MID = 60;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildPath(mix, phase) {
    let d = `M0,${MID}`;
    const steps = 140;
    const freq = 6;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = t * W;
      const angle = t * Math.PI * 2 * freq + phase;
      const sq = Math.sign(Math.sin(angle)) * 24;
      const sine = Math.sin(angle) * 24 * (0.6 + 0.4 * Math.sin(t * Math.PI));
      const y = MID + (sq * (1 - mix) + sine * mix);
      d += ` L${x.toFixed(1)},${y.toFixed(2)}`;
    }
    return d;
  }

  if (reduceMotion) {
    path.setAttribute('d', buildPath(1, 0));
    return;
  }

  let startTime = null;
  const introDuration = 1600; // ms: square -> sine
  function frame(ts) {
    if (startTime === null) startTime = ts;
    const elapsed = ts - startTime;
    const mix = Math.min(elapsed / introDuration, 1);
    const phase = elapsed / 700;
    path.setAttribute('d', buildPath(mix, phase));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// ---------- Scroll reveal ----------
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
})();

// ---------- Cursor glow (desktop only) ----------
(function () {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFinePointer) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
})();