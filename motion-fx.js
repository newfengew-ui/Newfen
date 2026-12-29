/* Fox AI v16.2 — Anime.js + Motion + Kokonut-style Micro-Interaction Engine */
(function () {
  'use strict';

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getAnime() {
    if (typeof window.anime === 'object' && window.anime && typeof window.anime.animate === 'function') {
      return window.anime;
    }
    return null;
  }

  function getMotion() {
    if (typeof window.Motion === 'object' && window.Motion && typeof window.Motion.animate === 'function') {
      return window.Motion;
    }
    return null;
  }

  function safeWaapi(el, keyframes, options) {
    if (!el || typeof el.animate !== 'function') return null;
    try {
      return el.animate(keyframes, Object.assign({ fill: 'both' }, options));
    } catch (_) {
      return null;
    }
  }

  // Spring pop using Motion (fallback WAAPI)
  function motionSpring(el, props, opts) {
    if (!el || prefersReduced()) return;
    const M = getMotion();
    const o = Object.assign({ type: 'spring', stiffness: 420, damping: 28, mass: 0.85 }, opts || {});
    if (M) {
      try {
        return M.animate(el, props, o);
      } catch (_) {}
    }
    const kf = {};
    for (const k of Object.keys(props)) {
      kf[k] = Array.isArray(props[k]) ? props[k] : [props[k]];
    }
    return safeWaapi(el, kf, { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }

  // Welcome screen staggered choreography via Anime.js
  function playWelcomeEntrance() {
    if (prefersReduced()) return;
    const welcome = document.querySelector('.welcome');
    if (!welcome || welcome.offsetParent === null) return;

    const A = getAnime();
    const heroItems = welcome.querySelectorAll(
      '.welcome-logo, .welcome-title, .welcome-sub, .welcome-ny-caption, .fox-unified-pill'
    );
    const chips = welcome.querySelectorAll('.welcome-chip, .prompt-chip');

    if (A) {
      try {
        if (heroItems.length) {
          A.animate(heroItems, {
            opacity: [0, 1],
            y: [16, 0],
            scale: [0.97, 1],
            duration: 620,
            delay: A.stagger(55),
            ease: 'outExpo'
          });
        }
        if (chips.length) {
          A.animate(chips, {
            opacity: [0, 1],
            y: [12, 0],
            duration: 520,
            delay: A.stagger(45, { start: 180 }),
            ease: 'outQuart'
          });
        }
        return;
      } catch (_) {}
    }

    heroItems.forEach((el, i) => {
      safeWaapi(
        el,
        [
          { opacity: 0, transform: 'translateY(14px) scale(0.97)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ],
        { duration: 480, delay: i * 50, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    });
  }

  // Smooth spring entrance for new chat messages (Motion)
  function animateMessageIn(msgEl) {
    if (!msgEl || prefersReduced() || msgEl.dataset.fxAnimated) return;
    msgEl.dataset.fxAnimated = '1';
    const isUser = msgEl.classList.contains('user') || msgEl.classList.contains('msg-user');
    motionSpring(
      msgEl,
      {
        opacity: [0, 1],
        y: [isUser ? 14 : 10, 0],
        scale: [isUser ? 0.985 : 0.992, 1]
      },
      { stiffness: 380, damping: 30, mass: 0.8 }
    );
  }

  // Morph Popover entrance (Kokonut UI pattern + Motion spring)
  function animatePopoverOpen(popEl) {
    if (!popEl || prefersReduced()) return;
    motionSpring(
      popEl,
      {
        opacity: [0, 1],
        scale: [0.92, 1],
        y: [10, 0]
      },
      { stiffness: 460, damping: 29, mass: 0.72 }
    );
    const items = popEl.querySelectorAll('button, .attach-item, .popover-item, [role="menuitem"]');
    const A = getAnime();
    if (A && items.length) {
      try {
        A.animate(items, {
          opacity: [0, 1],
          x: [-6, 0],
          duration: 300,
          delay: A.stagger(24, { start: 40 }),
          ease: 'outCubic'
        });
      } catch (_) {}
    }
  }

  // Smooth Drawer / Modal sheet entrance (Kokonut UI Smooth Drawer + Motion)
  function animateModalOpen(modalBackdrop) {
    if (!modalBackdrop || prefersReduced()) return;
    const card =
      modalBackdrop.querySelector('.sheet, .modal-sheet, .modal-card, .modal-dialog, .wardrobe-sheet, .modal-content') ||
      modalBackdrop.firstElementChild;
    if (!card) return;
    motionSpring(
      card,
      {
        opacity: [0, 1],
        y: [22, 0],
        scale: [0.97, 1]
      },
      { stiffness: 390, damping: 30, mass: 0.85 }
    );
  }

  // Staggered reveal for Wardrobe cards via Anime.js
  function animateWardrobeGrid(gridEl) {
    if (!gridEl || prefersReduced()) return;
    const cards = gridEl.querySelectorAll('.wardrobe-card, .w-card');
    if (!cards.length) return;
    const A = getAnime();
    if (A) {
      try {
        A.animate(cards, {
          opacity: [0, 1],
          y: [12, 0],
          scale: [0.95, 1],
          duration: 420,
          delay: A.stagger(28),
          ease: 'outQuart'
        });
        return;
      } catch (_) {}
    }
    cards.forEach((c, i) => {
      safeWaapi(
        c,
        [
          { opacity: 0, transform: 'translateY(10px) scale(0.96)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ],
        { duration: 320, delay: Math.min(i * 22, 240), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    });
  }

  // Anime.js radial sparkle burst for Chest Unlock & Fox tap celebration
  function burstParticles(anchorEl, opts) {
    if (!anchorEl || prefersReduced()) return;
    const rect = anchorEl.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const count = (opts && opts.count) || 16;
    const palette = (opts && opts.colors) || ['#ffffff', '#e4e4e7', '#a1a1aa', '#f5d08a'];
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const layer = document.createElement('div');
    layer.className = 'fx-particle-layer';
    document.body.appendChild(layer);

    const nodes = [];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'fx-particle';
      const sz = 4 + Math.random() * 4;
      dot.style.width = sz + 'px';
      dot.style.height = sz + 'px';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = palette[i % palette.length];
      layer.appendChild(dot);
      nodes.push(dot);
    }

    const A = getAnime();
    if (A) {
      try {
        nodes.forEach((dot, i) => {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const dist = 36 + Math.random() * 54;
          A.animate(dot, {
            x: [0, Math.cos(angle) * dist],
            y: [0, Math.sin(angle) * dist - 10],
            scale: [0.4, 1.15, 0],
            opacity: [1, 1, 0],
            duration: 580 + Math.random() * 240,
            ease: 'outExpo'
          });
        });
        setTimeout(() => layer.remove(), 900);
        return;
      } catch (_) {}
    }

    nodes.forEach((dot, i) => {
      const angle = (Math.PI * 2 * i) / count;
      const dist = 42 + Math.random() * 40;
      safeWaapi(
        dot,
        [
          { transform: 'translate(0,0) scale(0.5)', opacity: 1 },
          { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 8}px) scale(0)`, opacity: 0 }
        ],
        { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    });
    setTimeout(() => layer.remove(), 700);
  }

  // Notification Stack Toast spring pop (never pins inline opacity so CSS fade-out after 2s works reliably)
  function animateToast(toastEl) {
    if (!toastEl || prefersReduced()) return;
    toastEl.style.opacity = '';
    safeWaapi(
      toastEl,
      [
        { transform: 'translateX(-50%) translateY(14px) scale(0.94)' },
        { transform: 'translateX(-50%) translateY(0) scale(1)' }
      ],
      { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
    );
  }

  // Tactile spring press micro-interactions on interactive buttons & chips
  function bindTactilePress() {
    if (prefersReduced()) return;
    const selector =
      '.welcome-chip, .prompt-chip, .fox-unified-pill, .send-btn, .composer-icon-btn, .wardrobe-card, .w-slot-tab, #btnOpenChest, #btnCraftChest, .topbar-btn';
    document.addEventListener(
      'pointerdown',
      (e) => {
        const btn = e.target && e.target.closest ? e.target.closest(selector) : null;
        if (!btn || btn.disabled) return;
        motionSpring(btn, { scale: 0.96 }, { stiffness: 560, damping: 32, mass: 0.6 });
      },
      { passive: true }
    );
    const release = (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!btn) return;
      motionSpring(btn, { scale: 1 }, { stiffness: 420, damping: 24, mass: 0.7 });
    };
    document.addEventListener('pointerup', release, { passive: true });
    document.addEventListener('pointercancel', release, { passive: true });
  }

  // Wire up MutationObservers cleanly so everything animates automatically
  function setupObservers() {
    // 1. New chat messages
    const messagesEl = document.getElementById('chatContainer');
    if (messagesEl) {
      const msgObs = new MutationObserver((mutations) => {
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            if (node.nodeType === 1 && (node.classList.contains('msg') || node.classList.contains('msg-row') || node.classList.contains('message'))) {
              animateMessageIn(node);
            }
          }
        }
      });
      msgObs.observe(messagesEl, { childList: true });
    }

    // 2. Attach popover morph
    const attachPopover = document.getElementById('attachPopover');
    if (attachPopover) {
      const popObs = new MutationObserver(() => {
        if (
          attachPopover.classList.contains('open') ||
          attachPopover.classList.contains('show') ||
          attachPopover.style.display === 'block' ||
          attachPopover.style.display === 'flex'
        ) {
          animatePopoverOpen(attachPopover);
        }
      });
      popObs.observe(attachPopover, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    // 3. Modals & Wardrobe sheet
    const modals = document.querySelectorAll('.modal-backdrop, .modal-overlay, [id$="Modal"]');
    modals.forEach((modal) => {
      const mObs = new MutationObserver(() => {
        const isOpen =
          modal.classList.contains('open') ||
          modal.classList.contains('active') ||
          modal.classList.contains('show');
        if (isOpen) {
          animateModalOpen(modal);
          if (modal.id === 'foxWardrobeModal') {
            const grid = document.getElementById('wardrobeGrid');
            if (grid) setTimeout(() => animateWardrobeGrid(grid), 45);
          }
        }
      });
      mObs.observe(modal, { attributes: true, attributeFilter: ['class'] });
    });

    // 4. Wardrobe grid filter changes
    const wardrobeGrid = document.getElementById('wardrobeGrid');
    if (wardrobeGrid) {
      let gridTimer = null;
      const gObs = new MutationObserver(() => {
        clearTimeout(gridTimer);
        gridTimer = setTimeout(() => animateWardrobeGrid(wardrobeGrid), 20);
      });
      gObs.observe(wardrobeGrid, { childList: true });
    }

    // 5. Chest open celebration burst
    document.addEventListener('click', (e) => {
      const chestBtn = e.target && e.target.closest ? e.target.closest('#btnOpenChest, #btnWardrobeOpenChest') : null;
      if (chestBtn) {
        const stage = document.getElementById('wardrobeFoxPreview') || chestBtn;
        setTimeout(() => burstParticles(stage, { count: 20 }), 80);
      }
    });

    // 6. Toast Notification Stack pop
    const toast = document.getElementById('toast');
    if (toast) {
      const tObs = new MutationObserver(() => {
        if (toast.classList.contains('show') || toast.classList.contains('visible')) {
          animateToast(toast);
        }
      });
      tObs.observe(toast, { attributes: true, attributeFilter: ['class'] });
    }

    // 7. Re-trigger Welcome choreography when returning to Welcome screen
    const appEl = document.querySelector('.app');
    if (appEl) {
      let wasWelcome = appEl.classList.contains('is-welcome');
      const aObs = new MutationObserver(() => {
        const isW = appEl.classList.contains('is-welcome');
        if (isW && !wasWelcome) {
          setTimeout(playWelcomeEntrance, 30);
        }
        wasWelcome = isW;
      });
      aObs.observe(appEl, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function init() {
    bindTactilePress();
    setupObservers();
    requestAnimationFrame(() => playWelcomeEntrance());
  }

  window.FoxMotion = {
    motionSpring,
    playWelcomeEntrance,
    animateMessageIn,
    animatePopoverOpen,
    animateModalOpen,
    animateWardrobeGrid,
    burstParticles,
    animateToast
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
