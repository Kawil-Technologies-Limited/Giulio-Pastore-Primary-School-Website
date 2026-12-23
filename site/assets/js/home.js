// Homepage motion and play. Everything here is extra: the page reads and works without it.
// Libraries live in /assets/vendor and load only when they are needed.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 64rem)').matches;
const $ = (query, from = document) => from.querySelector(query);
const $$ = (query, from = document) => [...from.querySelectorAll(query)];

const loaded = {};
const library = (name) => loaded[name] ??= new Promise((done, fail) => {
  const script = document.createElement('script');
  script.src = `/assets/vendor/${name}.min.js`;
  script.onload = done;
  script.onerror = fail;
  document.head.append(script);
});
const whenNear = (el, run, margin = '600px') => {
  const watcher = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watcher.disconnect();
    run();
  }, { rootMargin: margin });
  watcher.observe(el);
};

/* Header turns solid once the page moves */
const header = $('.site-header');
const top = document.createElement('i');
top.className = 'visually-hidden';
$('#arrival').prepend(top);
new IntersectionObserver(([entry]) => header.classList.toggle('is-solid', !entry.isIntersecting)).observe(top);

/* School clock: shows the time of day in view. Tap it to jump to another time. */
const times = $$('[data-time]');
const clock = document.createElement('button');
clock.type = 'button';
clock.className = 'clock';
clock.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#fff" stroke="#e6343f" stroke-width="4"/><path d="M24 8v4M40 24h-4M24 40v-4M8 24h4" stroke="#17204d" stroke-width="2.5"/><g stroke="#17204d" stroke-linecap="round"><path class="hand-hour" d="M24 24v-8" stroke-width="4"/><path class="hand-minute" d="M24 24V11" stroke-width="2.500"/></g><circle cx="24" cy="24" r="2.500" fill="#e6343f"/></svg><span class="clock__name"><b></b> <span></span></span>`;
const clockMenu = document.createElement('nav');
clockMenu.className = 'clock-menu';
clockMenu.id = 'clock-menu';
clockMenu.setAttribute('aria-label', 'Times of the school day');
clockMenu.innerHTML = times.map((s) => `<a href="#${s.id}"><b>${s.dataset.time}</b>${s.dataset.name}</a>`).join('');
if ('popover' in clockMenu) {
  clockMenu.popover = 'auto';
  clock.setAttribute('popovertarget', 'clock-menu');
  $('.site-header__actions').prepend(clock);
  document.body.append(clockMenu);
  clockMenu.addEventListener('click', () => clockMenu.hidePopover());
}
let turned = 0;
const setClock = (section) => {
  const { time, name } = section.dataset;
  const [hour, minute] = time.split(':').map(Number);
  const angle = (hour % 12) * 30 + minute / 2;
  turned += ((angle - (turned % 360)) + 540) % 360 - 180;
  for (const [hand, turn] of [['.hand-hour', turned], ['.hand-minute', turned * 12]]) {
    const el = $(hand, clock);
    el.style.transformOrigin = '24px 24px';
    el.style.transition = calm ? 'none' : 'transform 1.1s cubic-bezier(0.3, 1.3, 0.5, 1)';
    el.style.transform = `rotate(${turn}deg)`;
  }
  $('b', clock).textContent = time;
  $('.clock__name span', clock).textContent = name;
  clock.setAttribute('aria-label', `${time} ${name}. Choose a time of day`);
  $$('a', clockMenu).forEach((a, i) => (times[i] === section ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
};
setClock(times[0]);
const clockWatcher = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) setClock(entry.target);
}, { rootMargin: '-45% 0px -54% 0px' });
times.forEach((section) => clockWatcher.observe(section));

/* 8:30 The road from Baby class to Primary Seven */
const road = $('[data-road]');
const bag = $('[data-bag]');
const stops = $$('.stop', road);
let place = 0;
let travel;
const layRoad = () => {
  const map = $$('.road__map', road).find((svg) => svg.getClientRects().length);
  const path = $('.road__edge', map);
  const done = $('.road__done', map);
  const { width, height } = map.viewBox.baseVal;
  const scale = map.clientWidth / width;
  const length = path.getTotalLength();
  const put = (t) => {
    const point = path.getPointAtLength(length * t);
    bag.style.transform = `translate(${point.x * scale}px, ${point.y * scale}px)`;
    done.style.strokeDasharray = `${length * t} 9999`;
    place = t;
  };
  const at = (i) => 0.02 + (i / (stops.length - 1)) * 0.96;
  stops.forEach((stop, i) => {
    const point = path.getPointAtLength(length * at(i));
    stop.style.setProperty('--x', `${(point.x / width) * 100}%`);
    stop.style.setProperty('--y', `${(point.y / height) * 100}%`);
  });
  return { put, at };
};
let route = layRoad();
const chosen = () => stops.findIndex((stop) => stop.getAttribute('aria-selected') === 'true');
const walk = (instant) => {
  cancelAnimationFrame(travel);
  const from = place;
  const to = route.at(Math.max(chosen(), 0));
  if (instant || calm) return route.put(to);
  const time = 350 + Math.abs(to - from) * 1100;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / time, 1);
    const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    route.put(from + (to - from) * eased);
    const hop = Math.abs(Math.sin(t * Math.PI * Math.max(2, Math.round(Math.abs(to - from) * 10)))) * 12;
    bag.style.translate = `0 ${-hop}px`;
    if (t < 1) travel = requestAnimationFrame(step);
  };
  travel = requestAnimationFrame(step);
};
walk(true);
new MutationObserver(() => {
  walk();
  const board = $('.board:not([hidden])');
  if (!calm) {
    $('.board__code', board).animate([{ transform: 'translateY(30%) rotate(-8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(0.2, 1.4, 0.4, 1)' });
  }
}).observe(road, { subtree: true, attributeFilter: ['aria-selected'] });
let lastWidth = innerWidth;
addEventListener('resize', () => {
  if (innerWidth === lastWidth) return;
  lastWidth = innerWidth;
  route = layRoad();
  walk(true);
});

/* 10:30 Break: club shapes that fall, bounce and can be thrown */
const playground = $('[data-playground]');
const caption = $('[data-toy-caption]');
const play = async () => {
  await library('matter');
  const { Engine, Bodies, Body, Composite, Query, Constraint } = Matter;
  const toys = $$('.toy', playground);
  playground.classList.add('is-live');
  $('[data-toy-hint]').textContent = wide ? 'Eight clubs keep our pupils busy. Throw one, or click it to find out more.' : 'Eight clubs keep our pupils busy. Tap one to kick it and find out more.';
  const engine = Engine.create({ gravity: { y: 1.1 } });
  const size = toys[0].offsetWidth;
  let width = playground.clientWidth;
  const height = playground.clientHeight;
  const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.6 });
  let walls = [];
  const fence = () => {
    Composite.remove(engine.world, walls);
    walls = [wall(width / 2, height + 50, width * 3, 100), wall(-50, 0, 100, height * 6), wall(width + 50, 0, 100, height * 6)];
    Composite.add(engine.world, walls);
  };
  fence();
  const bodies = toys.map((toy, i) => {
    const x = size * 0.6 + ((i * 0.37) % 1) * (width - size * 1.2);
    const y = -size * (0.8 + i * 1.05);
    const look = { restitution: 0.55, friction: 0.3, frictionAir: 0.008, angle: (i % 3 - 1) * 0.4 };
    const round = getComputedStyle(toy).borderRadius === '50%';
    const body = round ? Bodies.circle(x, y, size / 2, look) : Bodies.rectangle(x, y, size, size, { ...look, chamfer: { radius: 22 } });
    body.toy = toy;
    return body;
  });
  Composite.add(engine.world, bodies);

  const draw = () => {
    for (const body of bodies) body.toy.style.transform = `translate(${body.position.x - size / 2}px, ${body.position.y - size / 2}px) rotate(${body.angle}rad)`;
  };
  const tell = (toy) => {
    toys.forEach((item) => item.setAttribute('aria-pressed', item === toy));
    caption.textContent = $('p', toy.closest('li')).textContent;
  };

  let hold;
  let moved = 0;
  const spot = (event) => {
    const box = playground.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  playground.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    const point = spot(event);
    const [body] = Query.point(bodies, point);
    if (!body) return;
    moved = 0;
    hold = Constraint.create({ pointA: point, bodyB: body, pointB: { x: point.x - body.position.x, y: point.y - body.position.y }, stiffness: 0.12, damping: 0.1, length: 0 });
    Composite.add(engine.world, hold);
    event.preventDefault();
  });
  addEventListener('pointermove', (event) => {
    if (!hold) return;
    hold.pointA = spot(event);
    moved += Math.abs(event.movementX) + Math.abs(event.movementY);
  });
  addEventListener('pointerup', () => {
    if (hold) Composite.remove(engine.world, hold);
    hold = null;
  });
  playground.addEventListener('click', (event) => {
    const toy = event.target.closest('.toy');
    if (!toy) return;
    tell(toy);
    if (moved > 12) { moved = 0; return; }
    const body = bodies.find((item) => item.toy === toy);
    const side = event.clientX ? (body.position.x - spot(event).x) / size : 0.2;
    Body.setVelocity(body, { x: side * 26 || 5, y: -Math.min(21, height / 26) });
    Body.setAngularVelocity(body, side * 0.4 || 0.12);
  });

  // The game runs only while it can be seen
  let running = false;
  let last = 0;
  const frame = (now) => {
    if (!running) return;
    Engine.update(engine, Math.min(now - last || 16, 16.6));
    last = now;
    for (const body of bodies) {
      if (body.position.y > height + size || body.position.x < -size || body.position.x > width + size) {
        Body.setPosition(body, { x: width / 2, y: -size });
        Body.setVelocity(body, { x: 0, y: 0 });
      }
    }
    draw();
    requestAnimationFrame(frame);
  };
  draw();
  new IntersectionObserver(([entry]) => {
    const start = entry.isIntersecting && !running;
    running = entry.isIntersecting;
    if (start) requestAnimationFrame(frame);
  }, { threshold: 0.15 }).observe(playground);
  addEventListener('resize', () => {
    if (playground.clientWidth === width) return;
    width = playground.clientWidth;
    fence();
  });
};
if (!calm) whenNear(playground, play);

/* 1:00 The notice board */
const notices = $('[data-notices]');
whenNear(notices, async () => {
  await library('embla-carousel');
  const view = $('[data-notices-view]', notices);
  notices.classList.add('is-live');
  view.scrollLeft = 0;
  const board = EmblaCarousel(view, { align: 'start', dragFree: true, containScroll: 'trimSnaps', duration: calm ? 0 : 28 });
  const buttons = $('[data-notices-buttons]', notices);
  const previous = $('[data-prev]', buttons);
  const next = $('[data-next]', buttons);
  buttons.hidden = false;
  previous.addEventListener('click', () => board.scrollPrev());
  next.addEventListener('click', () => board.scrollNext());
  view.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') board.scrollNext();
    if (event.key === 'ArrowLeft') board.scrollPrev();
  });
  const update = () => {
    previous.disabled = !board.canScrollPrev();
    next.disabled = !board.canScrollNext();
  };
  board.on('select', update).on('reInit', update);
  update();
  // Paper swings on its pin as the board moves
  if (!calm) {
    const notes = $$('.note', notices);
    notes.forEach((note) => { note.style.transformOrigin = '50% 0'; note.style.transition = 'transform 0.35s ease-out'; });
    let before = 0;
    board.on('scroll', () => {
      const now = board.scrollProgress();
      const swing = Math.max(-7, Math.min(7, (now - before) * 260));
      before = now;
      notes.forEach((note) => { note.style.transform = `rotate(${swing}deg)`; });
    }).on('settle', () => notes.forEach((note) => { note.style.transform = ''; }));
  }
});

/* 4:00 Photos open full screen */
const gallery = $('[data-gallery]');
whenNear(gallery, async () => {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/assets/vendor/photoswipe.css';
  document.head.append(css);
  const { default: Lightbox } = await import('/assets/vendor/photoswipe-lightbox.esm.min.js');
  new Lightbox({ gallery, children: 'a', pswpModule: () => import('/assets/vendor/photoswipe.esm.min.js'), showHideAnimationType: calm ? 'none' : 'zoom' }).init();
});

/* 9:00 Dormitory lights */
const lamps = $$('.lamps rect');
const switchButton = $('[data-lights]');
const lights = (on) => {
  lamps.forEach((lamp, i) => setTimeout(() => lamp.classList.toggle('is-lit', on), calm ? 0 : i * 220));
  switchButton.setAttribute('aria-pressed', on);
  switchButton.textContent = on ? 'Turn off the lights' : 'Turn on the lights';
};
switchButton.hidden = false;
switchButton.addEventListener('click', () => lights(switchButton.getAttribute('aria-pressed') !== 'true'));
whenNear($('[data-dorm]'), () => lights(true), '-20% 0px');

/* Scroll-linked motion, after the page has finished loading */
const move = async () => {
  await library('gsap');
  await Promise.all([library('ScrollTrigger'), library('MotionPathPlugin')]);
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (wide) {
    await library('lenis');
    const lenis = new Lenis({ anchors: { offset: -68 }, lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const leaving = { trigger: '#arrival', start: 'top top', end: 'bottom top', scrub: true };
  for (const layer of $$('[data-depth]')) gsap.to(layer, { y: () => innerHeight * layer.dataset.depth * 0.6, ease: 'none', scrollTrigger: leaving });

  // The field moves sideways on computers. Phones swipe it instead.
  const stage = $('[data-field]');
  const javelin = $('[data-javelin]');
  if (wide) {
    stage.classList.add('is-live');
    const distance = () => stage.scrollWidth - innerWidth;
    const line = gsap.timeline({ scrollTrigger: { trigger: '#pitch', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true } });
    line.to(stage, { x: () => -distance(), ease: 'none', duration: 1 }, 0);
    line.set(javelin, { visibility: 'visible' }, 0.02);
    line.fromTo(javelin, { x: () => stage.scrollWidth * 0.2, y: () => innerHeight * 0.16 }, {
      motionPath: { path: () => [{ x: stage.scrollWidth * 0.5, y: -innerHeight * 0.02 }, { x: stage.scrollWidth * 0.93, y: innerHeight * 0.3 }], autoRotate: true, curviness: 1.6 },
      ease: 'none', duration: 0.95,
    }, 0.02);
  } else {
    gsap.set(javelin, { visibility: 'visible' });
    gsap.fromTo(javelin, { x: -260, y: 330, rotation: -24 }, {
      motionPath: { path: [{ x: innerWidth * 0.35, y: 150 }, { x: innerWidth + 60, y: 250 }], autoRotate: true, curviness: 1.4 },
      ease: 'none', scrollTrigger: { trigger: '#pitch', start: 'top 60%', end: '45% top', scrub: 0.4 },
    });
  }

  for (const photo of $$('[data-drift]')) {
    gsap.fromTo(photo, { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: photo.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  gsap.from('.tomorrow__scene .scene__sun', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '#tomorrow', start: 'top 60%', end: 'bottom bottom', scrub: true } });
  gsap.from('.tomorrow__scene img', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '.tomorrow__scene', start: 'top bottom', end: 'bottom bottom', scrub: true } });
};
if (!calm) {
  const begin = () => (window.requestIdleCallback ?? setTimeout)(() => move(), { timeout: 1500 });
  document.readyState === 'complete' ? begin() : addEventListener('load', begin, { once: true });
}
