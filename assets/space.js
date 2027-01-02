/* A camera for the illustrated interiors. The art and its hit targets are one
   plane; only the viewport changes. All positions use the original painting. */
(() => {
  'use strict';
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  window.AyuView = function createView(viewport, plane, options) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const lifetime = new AbortController();
    const { signal } = lifetime;
    let x = options.x ?? .5, y = options.y ?? .5;
    let width = 0, height = 0, left = 0, top = 0, portrait = false, scale = 1;
    let w = 0, h = 0, drag, cancelClick = false, suppressTimer;
    plane.classList.add('space-plane');
    viewport.classList.add('space-viewport');
    const view = {
      get x() { return (w / 2 - left) / width; },
      get y() { return (h / 2 - top) / height; },
      get scale() { return scale; },
      get portrait() { return portrait; },
      get wide() { return width > w * 1.15; },
      get width() { return width; },
      get height() { return height; },
      point(u, v) { return { x: left + u * width, y: top + v * height }; },
      look(u, v = y, animated = true) {
        x = u;
        y = v;
        position(animated);
      },
      reveal(element) {
        const box = element.getBoundingClientRect();
        const rect = viewport.getBoundingClientRect();
        const shift = (a, b, size, inset) => b - a > size - inset * 2 ?
          (size - a - b) / 2 : a < inset ? inset - a : b > size - inset ? size - inset - b : 0;
        const dx = shift(box.left - rect.left, box.right - rect.left, w, 12);
        const dy = shift(box.top - rect.top, box.bottom - rect.top, h, 52);
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1)
          view.look((w / 2 - left - dx) / width, (h / 2 - top - dy) / height);
      },
      destroy() {
        clearTimeout(suppressTimer);
        observer.disconnect();
        lifetime.abort();
      }
    };
    function position(animated) {
      left = clamp(w / 2 - x * width, w - width, 0);
      top = clamp(h / 2 - y * height, h - height, 0);
      plane.classList.toggle('space-glide', animated && !reduced.matches);
      plane.style.setProperty('--view-left', left + 'px');
      plane.style.setProperty('--view-top', top + 'px');
      viewport.dataset.pan = String(view.wide);
      options.move?.(view, animated);
    }
    function layout() {
      w = viewport.clientWidth;
      h = viewport.clientHeight;
      if (!w || !h) return;
      const variant = options.portrait && w / h <= .67 ? 'portrait' :
        options.square && w / h < 1.48 ? 'square' : 'landscape';
      if (viewport.dataset.art !== variant) {
        x = options.x ?? .5;
        y = options.y ?? .5;
      }
      portrait = variant === 'portrait';
      const [filename, sourceW, sourceH] = options[variant] || options.desktop;
      scale = Math.max(w / sourceW, h / sourceH);
      width = sourceW * scale;
      height = sourceH * scale;
      viewport.dataset.art = variant;
      plane.style.width = width + 'px';
      plane.style.height = height + 'px';
      plane.style.backgroundImage = 'url("assets/' + filename + '")';
      position(false);
      options.resize?.(view);
    }
    const observer = new ResizeObserver(layout);
    // Dragging across an artwork is a camera movement, never a click.
    viewport.addEventListener('pointerdown', event => {
      if (event.button !== 0 || width - w < 12 ||
          event.target.closest('dialog, input, textarea, nav, [data-no-pan]')) return;
      drag = { id: event.pointerId, at: event.clientX, y: event.clientY, left, moving: false };
    }, {signal});
    viewport.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.at;
      if (!drag.moving) {
        if (Math.abs(dx) < 12 || Math.abs(event.clientY - drag.y) > Math.abs(dx)) return;
        drag.moving = true;
        viewport.setPointerCapture(event.pointerId);
        viewport.classList.add('space-dragging');
      }
      x = (w / 2 - clamp(drag.left + dx, w - width, 0)) / width;
      position(false);
    }, {signal});
    const end = event => {
      // Touch capture can move from a child sprite to this viewport mid-pan.
      if(event.type==='lostpointercapture' && event.target!==viewport)return;
      if (!drag || event.pointerId !== drag.id) return;
      if (drag.moving) {
        cancelClick = true;
        clearTimeout(suppressTimer);
        suppressTimer = setTimeout(() => cancelClick = false, 150);
      }
      drag = null;
      viewport.classList.remove('space-dragging');
    };
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
      viewport.addEventListener(name, end, {signal});
    viewport.addEventListener('click', event => {
      if (!cancelClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      cancelClick = false;
    }, {signal, capture:true});
    viewport.addEventListener('focusin', event => {
      if (plane.contains(event.target) && event.target.matches(':focus-visible')) view.reveal(event.target);
    }, {signal});
    observer.observe(viewport);
    // Schedule the initial reading so room builders can attach their actors.
    requestAnimationFrame(() => { if (!signal.aborted) layout(); });
    return view;
  };
})();
