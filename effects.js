(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Картинки и видео: крупные пиксели -> мелкие -> оригинал
  const BLOCKS = [28, 18, 12, 8, 5, 3]; // размеры пикселя по шагам
  const STEP = 130;                     // пауза между шагами, мс

  document.querySelectorAll('img, video').forEach(el => {
    el.style.visibility = 'hidden';
    let started = false;
    const show = () => { el.style.visibility = ''; };
    const run = () => {
      if (started) return;
      started = true;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return show();
      let w = r.width, h = r.height, x = r.left + scrollX, y = r.top + scrollY;
      if (el.videoWidth) { // учитываем object-fit: contain
        const k = Math.min(r.width / el.videoWidth, r.height / el.videoHeight);
        w = el.videoWidth * k; h = el.videoHeight * k;
        x += (r.width - w) / 2; y += (r.height - h) / 2;
      }
      const c = document.createElement('canvas');
      const cs = getComputedStyle(el);
      c.setAttribute('aria-hidden', 'true');
      c.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none;image-rendering:pixelated;border-radius:${cs.borderRadius};mix-blend-mode:${cs.mixBlendMode}`;
      document.body.appendChild(c);
      let i = 0;
      const step = () => {
        if (i === BLOCKS.length) { c.remove(); return show(); }
        const b = BLOCKS[i++];
        c.width = Math.max(1, Math.round(w / b));
        c.height = Math.max(1, Math.round(h / b));
        try { c.getContext('2d').drawImage(el, 0, 0, c.width, c.height); }
        catch (e) { c.remove(); return show(); }
        setTimeout(step, STEP);
      };
      step();
    };
    if (el.tagName === 'VIDEO') {
      if (el.readyState >= 2) run();
      else el.addEventListener('loadeddata', run, { once: true });
    } else if (el.complete && el.naturalWidth) {
      requestAnimationFrame(run);
    } else {
      el.addEventListener('load', run, { once: true });
      el.addEventListener('error', show, { once: true });
    }
    setTimeout(() => { if (!started) { started = true; show(); } }, 5000);
  });

  // We are: текст печатается как на клавиатуре
  const article = document.querySelector('article');
  if (!article) return;
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.textContent.trim() && !n.parentElement.closest('.sr')) nodes.push(n);
  }
  const parts = nodes.map(node => {
    const full = node.textContent;
    const rest = document.createElement('span');
    rest.style.visibility = 'hidden'; // держит место, чтобы строки не прыгали
    rest.textContent = full;
    node.textContent = '';
    node.after(rest);
    return { node, rest, full };
  });
  const caret = document.createElement('span');
  caret.className = 'caret';
  let p = 0, n = 0, timer;
  const finish = () => {
    clearTimeout(timer);
    parts.forEach(({ node, rest, full }) => { node.textContent = full; rest.remove(); });
    caret.remove();
  };
  const type = () => {
    if (p === parts.length) return finish();
    const { node, rest, full } = parts[p];
    n++;
    node.textContent = full.slice(0, n);
    rest.textContent = full.slice(n);
    rest.before(caret);
    const ch = full[n - 1];
    if (n >= full.length) { p++; n = 0; }
    timer = setTimeout(type, /[.,]/.test(ch) ? 220 : 15 + Math.random() * 40);
  };
  timer = setTimeout(type, 500);
  article.addEventListener('click', e => { if (!e.target.closest('a')) finish(); });
})();
