/* Fox AI 404 — Anime.js + Motion interactive choreography */
(function () {
  'use strict';

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const poses = [
    '/fox-sprites/sit.webp',
    '/fox-sprites/hop.webp',
    '/fox-sprites/happy.webp',
    '/fox-sprites/stretch.webp'
  ];
  let poseIdx = 0;

  function burst(el) {
    if (prefersReduced || !el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const layer = document.createElement('div');
    layer.className = 'fx-layer';
    document.body.appendChild(layer);

    const A = window.anime && typeof window.anime.animate === 'function' ? window.anime : null;
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'fx-dot';
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      layer.appendChild(p);
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
      const dist = 34 + Math.random() * 48;
      if (A) {
        A.animate(p, {
          x: [0, Math.cos(angle) * dist],
          y: [0, Math.sin(angle) * dist - 14],
          scale: [0.5, 1.1, 0],
          opacity: [1, 1, 0],
          duration: 620,
          ease: 'outExpo'
        });
      }
    }
    setTimeout(() => layer.remove(), 720);
  }

  function init() {
    const foxBtn = document.getElementById('fox404Btn');
    const foxImg = document.getElementById('fox404Img');
    const backBtn = document.getElementById('btn404Back');

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = '/';
        }
      });
    }

    if (!prefersReduced) {
      const A = window.anime && typeof window.anime.animate === 'function' ? window.anime : null;
      const M = window.Motion && typeof window.Motion.animate === 'function' ? window.Motion : null;

      if (A) {
        A.animate('.reveal-item', {
          opacity: [0, 1],
          y: [18, 0],
          scale: [0.97, 1],
          duration: 680,
          delay: A.stagger(75, { start: 60 }),
          ease: 'outExpo'
        });
      }

      if (M) {
        document.querySelectorAll('.btn').forEach((btn) => {
          btn.addEventListener('pointerdown', () => {
            M.animate(btn, { scale: 0.96 }, { type: 'spring', stiffness: 520, damping: 30 });
          });
          btn.addEventListener('pointerup', () => {
            M.animate(btn, { scale: 1 }, { type: 'spring', stiffness: 400, damping: 24 });
          });
          btn.addEventListener('pointerleave', () => {
            M.animate(btn, { scale: 1 }, { type: 'spring', stiffness: 400, damping: 24 });
          });
        });
      }
    }

    if (foxBtn && foxImg) {
      foxBtn.addEventListener('click', () => {
        poseIdx = (poseIdx + 1) % poses.length;
        foxImg.src = poses[poseIdx];
        burst(foxBtn);
        const M = window.Motion && typeof window.Motion.animate === 'function' ? window.Motion : null;
        if (M && !prefersReduced) {
          M.animate(
            foxImg,
            { y: [0, -16, 0], scale: [1, 1.07, 1] },
            { type: 'spring', stiffness: 420, damping: 20 }
          );
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
