// Embark motion system. Smooth scroll (Lenis), scroll-linked animation (GSAP ScrollTrigger),
// split headlines, counters, parallax, pinned horizontal scroll, page curtain and cursor.
// Everything is progressive: content is fully visible without JavaScript, and motion is
// switched off for visitors who ask for reduced motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const root = document.documentElement;
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s) as NodeListOf<T>);

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } as any });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;
}

/* ---------- Split text into words (keeps nested markup) ---------- */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const parts = (n.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const o = document.createElement('span'); o.className = 'sw';
          const i = document.createElement('span'); i.className = 'swi'; i.textContent = p;
          o.appendChild(i); frag.appendChild(o);
        });
        n.parentNode!.replaceChild(frag, n);
      } else if (n.nodeType === 1 && (n as HTMLElement).tagName !== 'BR') walk(n);
    });
  };
  walk(el);
}

/* ---------- Page curtain and intro ---------- */
const curtain = document.querySelector<HTMLElement>('[data-curtain]');
const intro = document.querySelector<HTMLElement>('[data-intro]');
// The inline script in the page head decides, before first paint, whether to show the intro
// (first page of a visit) or keep the curtain closed (arriving from another page).
const firstVisit = root.classList.contains('intro-on');

function playIn() {
  const tl = gsap.timeline();
  if (!reduce && intro && firstVisit) {
    tl.fromTo(intro.querySelector('.intro-logo'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'power3.out' })
      .to(intro.querySelector('.intro-bar span'), { scaleX: 1, duration: .8, ease: 'power2.inOut' }, '<.1')
      .to(intro, { yPercent: -100, duration: .9, ease: 'expo.inOut' }, '+=.1')
      .add(() => root.classList.remove('intro-on'));
  } else if (!reduce && curtain && root.classList.contains('nav-in')) {
    tl.fromTo(curtain, { scaleY: 1, transformOrigin: '50% 0%' }, { scaleY: 0, duration: .75, ease: 'expo.inOut' });
  }
  root.classList.remove('nav-in');
  return tl;
}

if (curtain && !reduce) {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download') || a.dataset.noCurtain !== undefined) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (!/^https?:$/.test(url.protocol)) return;
    e.preventDefault();
    try { sessionStorage.setItem('embark-nav', '1'); } catch {}
    gsap.fromTo(curtain, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, ease: 'expo.inOut', onComplete: () => { location.href = url.href; } });
  });
  window.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) gsap.set(curtain, { scaleY: 0 }); });
}

/* ---------- Hero entrance ---------- */
function hero() {
  const h = document.querySelector<HTMLElement>('[data-hero]');
  if (!h || reduce) return;
  const titles = $$('[data-hero-split]', h);
  titles.forEach(splitWords);
  const tl = gsap.timeline({ delay: firstVisit ? 1.55 : .45 });
  tl.from($$('[data-hero-split] .swi', h), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: .045 })
    .from($$('[data-hero-fade]', h), { autoAlpha: 0, y: 24, duration: .9, ease: 'power3.out', stagger: .08 }, '-=.7');
}

/* ---------- Scroll-linked effects ---------- */
function scroll() {
  if (reduce) { $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count || el.textContent)); return; }

  // Headlines that rise word by word
  $$('[data-split]').forEach((el) => {
    splitWords(el);
    gsap.from($$('.swi', el), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .025, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Fade-up blocks, and groups that stagger their children
  $$('[data-reveal]').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 24, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  $$('[data-stagger]').forEach((el) => gsap.from(el.children, { autoAlpha: 0, y: 24, duration: 1, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));

  // Lines that draw across
  $$('[data-line]').forEach((el) => gsap.from(el, { scaleX: 0, transformOrigin: '0 50%', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));

  // Paragraph that lights up word by word as you scroll
  $$('[data-scrub-words]').forEach((el) => {
    splitWords(el);
    gsap.fromTo($$('.swi', el), { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  // Image parallax inside a frame
  $$('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || '12');
    gsap.fromTo(el, { yPercent: -amt / 2, scale: 1 + amt / 100 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Media that opens from an inset to full bleed
  $$('[data-clip]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(14% 12% 14% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 15%', scrub: true } });
  });

  // Images that wipe in
  $$('[data-wipe]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });

  // Counters
  $$('[data-count]').forEach((el) => {
    const raw = el.dataset.count || '';
    const m = raw.match(/^(\D*?)([\d,]*\.?\d+)(.*)$/);
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ''));
    const dec = (num.split('.')[1] || '').length;
    const comma = num.includes(',');
    const o = { v: 0 };
    const fmt = (v: number) => pre + (comma ? Math.round(v).toLocaleString('en-GB') : v.toFixed(dec)) + post;
    el.textContent = fmt(0);
    gsap.to(o, { v: target, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)), onComplete: () => (el.textContent = raw), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // Pinned horizontal route (wide screens)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    $$('[data-hscroll]').forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('[data-hscroll-track]');
      const bar = sec.querySelector<HTMLElement>('[data-hscroll-bar]');
      if (!track) return;
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
      if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      $$('[data-hpanel-img]', track).forEach((img) => gsap.fromTo(img, { xPercent: 8 }, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
    });
  });

  // Header hides on the way down, returns on the way up
  const hdr = document.querySelector<HTMLElement>('[data-header]');
  if (hdr) {
    let last = 0;
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
      const y = s.scroll();
      hdr.classList.toggle('is-hidden', y > 300 && y > last && !document.body.classList.contains('menu-open'));
      last = y;
    } });
  }
}

/* ---------- Pointer: cursor, magnetic buttons, hover previews ---------- */
function pointer() {
  if (reduce || !fine) return;
  const cur = document.querySelector<HTMLElement>('[data-cursor]');
  if (cur) {
    root.classList.add('has-cursor');
    const xTo = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    const label = cur.querySelector('span')!;
    window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); cur.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    document.addEventListener('pointerover', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor-label]');
      const link = (e.target as HTMLElement).closest('a, button, [role="button"], input, select, textarea, label');
      cur.classList.toggle('is-label', !!t); cur.classList.toggle('is-link', !t && !!link);
      label.textContent = t ? t.dataset.cursorLabel || '' : '';
    });
  }

  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .3); yTo((e.clientY - r.top - r.height / 2) * .4);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });

  // List rows that show a floating image preview
  $$('[data-preview-list]').forEach((list) => {
    const box = list.querySelector<HTMLElement>('[data-preview]');
    if (!box) return;
    const imgs = $$('[data-preview-img]', box);
    const xTo = gsap.quickTo(box, 'x', { duration: .6, ease: 'power3' });
    const yTo = gsap.quickTo(box, 'y', { duration: .6, ease: 'power3' });
    list.addEventListener('pointermove', (e) => { const r = list.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); });
    $$('[data-preview-key]', list).forEach((row) => {
      row.addEventListener('pointerenter', () => {
        box.classList.add('on');
        imgs.forEach((i) => i.classList.toggle('on', i.dataset.previewImg === row.dataset.previewKey));
      });
    });
    list.addEventListener('pointerleave', () => box.classList.remove('on'));
  });
}

/* ---------- Horizontal rails ---------- */
function rails() {
  $$('[data-rail]').forEach((rail) => {
    const track = rail.querySelector<HTMLElement>('[data-rail-track]')!;
    const prev = rail.querySelector<HTMLButtonElement>('[data-rail-prev]');
    const next = rail.querySelector<HTMLButtonElement>('[data-rail-next]');
    const bar = rail.querySelector<HTMLElement>('[data-rail-bar]');
    const step = () => (track.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width || 320;
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 1;
      bar?.parentElement?.style.setProperty('--p', String(Math.max(.08, p)));
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > max - 4;
    };
    prev?.addEventListener('click', () => track.scrollBy({ left: -step() - 16, behavior: reduce ? 'auto' : 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step() + 16, behavior: reduce ? 'auto' : 'smooth' }));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next?.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev?.click(); }
    });
    track.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync); sync();
    // Drag to scroll with a mouse
    if (fine) {
      let down = false, sx = 0, sl = 0, moved = 0;
      track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; });
      addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 6) track.classList.add('is-drag'); track.scrollLeft = sl - dx; });
      addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => track.classList.remove('is-drag'), 0); });
      track.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    }
  });
}

/* ---------- Dynamic cards: a light that follows the pointer, and a slight tilt ---------- */
function cards() {
  if (!fine) return;
  $$('[data-dc]').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', `${px * 100}%`); c.style.setProperty('--my', `${py * 100}%`); c.style.setProperty('--o', '1');
      if (!reduce && c.dataset.tilt !== undefined) c.style.transform = `perspective(900px) rotateX(${(.5 - py) * 4}deg) rotateY(${(px - .5) * 5}deg)`;
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--o', '0'); c.style.transform = ''; });
  });
}

/* ---------- Video: play in view, with a pause control ---------- */
function videos() {
  $$('[data-video]').forEach((wrap) => {
    const v = wrap.querySelector('video')!;
    const btn = wrap.querySelector<HTMLButtonElement>('[data-video-toggle]');
    const sound = wrap.querySelector<HTMLButtonElement>('[data-video-sound]');
    let userPaused = reduce;
    const sync = () => { if (btn) { btn.setAttribute('aria-pressed', String(v.paused)); btn.querySelector('.vt-l')!.textContent = v.paused ? 'Play video' : 'Pause video'; } };
    const syncSound = () => { if (sound) { sound.setAttribute('aria-pressed', String(!v.muted)); sound.querySelector('.vt-l')!.textContent = v.muted ? 'Sound on' : 'Sound off'; } };
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    btn?.addEventListener('click', () => { if (v.paused) { userPaused = false; v.play().catch(() => {}); } else { userPaused = true; v.pause(); } });
    sound?.addEventListener('click', () => {
      v.muted = !v.muted;
      if (!v.muted) { v.volume = 1; userPaused = false; v.play().catch(() => {}); }
      syncSound();
    });
    syncSound();
    v.addEventListener('error', () => wrap.classList.add('is-error'), true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
      else v.pause();
    }, { threshold: .25 });
    io.observe(wrap); sync();
  });
}

/* ---------- Boot ---------- */
playIn();
hero();
scroll();
pointer();
rails();
cards();
videos();
window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { lenis };
