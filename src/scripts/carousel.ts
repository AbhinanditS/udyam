/**
 * The photographs at the top of the home page. They change by themselves until the visitor pauses them
 * or uses the arrows. They wait while the pointer or the keyboard focus is on them, and while the page
 * is not visible. Visitors who ask for reduced motion start with the photographs paused.
 * Without JavaScript, the first photograph shows and the controls stay hidden.
 */
const INTERVAL = 6000;
const SWIPE_DISTANCE = 40;

export function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach(initCarousel);
}

function initCarousel(root: HTMLElement) {
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const stage = root.querySelector<HTMLElement>('[data-stage]');
  const controls = root.querySelector<HTMLElement>('[data-controls]');
  const caption = root.querySelector<HTMLElement>('[data-caption]');
  const position = root.querySelector<HTMLElement>('[data-position]');
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]');
  const toggleLabel = root.querySelector<HTMLElement>('[data-toggle-label]');
  if (slides.length < 2 || !stage || !controls || !caption || !position || !toggle || !toggleLabel) return;

  let active = 0;
  let request = 0;
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pointerOver = false;
  let onScreen = true;
  let timer: number | undefined;

  const schedule = () => {
    window.clearTimeout(timer);
    const waits = pointerOver || !onScreen || document.hidden || controls.contains(document.activeElement);
    if (playing && !waits) timer = window.setTimeout(() => void show(active + 1), INTERVAL);
  };

  const show = async (index: number) => {
    const next = (index + slides.length) % slides.length;
    const slide = slides[next];
    if (!slide) return;
    const current = ++request;
    slide.hidden = false;
    // The old photograph stays until the new one is ready, so there is never an empty frame.
    await slide.querySelector('img')?.decode().catch(() => undefined);
    if (current !== request) return;
    slides[active]?.removeAttribute('data-active');
    slide.setAttribute('data-active', '');
    active = next;
    caption.textContent = slide.dataset.slide ?? '';
    position.textContent = `${next + 1} / ${slides.length}`;
    schedule();
  };

  const setPlaying = (value: boolean) => {
    playing = value;
    toggle.toggleAttribute('data-playing', value);
    toggleLabel.textContent = (value ? toggle.dataset.pause : toggle.dataset.play) ?? '';
    // Screen readers read a new caption only when the visitor changes the photograph.
    caption.setAttribute('aria-live', value ? 'off' : 'polite');
    schedule();
  };

  const step = (by: number) => {
    setPlaying(false);
    void show(active + by);
  };

  root.querySelector('[data-prev]')?.addEventListener('click', () => step(-1));
  root.querySelector('[data-next]')?.addEventListener('click', () => step(1));
  toggle.addEventListener('click', () => setPlaying(!playing));

  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointerOver = true;
    schedule();
  });
  root.addEventListener('pointerleave', () => {
    pointerOver = false;
    schedule();
  });
  controls.addEventListener('focusin', schedule);
  controls.addEventListener('focusout', () => window.setTimeout(schedule));
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? true;
    schedule();
  }).observe(root);

  let startX: number | undefined;
  stage.addEventListener('pointerdown', (event) => {
    startX = event.pointerType === 'mouse' ? undefined : event.clientX;
  });
  stage.addEventListener('pointerup', (event) => {
    if (startX === undefined) return;
    const distance = event.clientX - startX;
    startX = undefined;
    if (Math.abs(distance) > SWIPE_DISTANCE) step(distance < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => {
    startX = undefined;
  });

  // The other photographs load after the page, so they do not slow down the first one.
  const loadRest = () => slides.forEach((slide) => (slide.hidden = false));
  if (document.readyState === 'complete') loadRest();
  else window.addEventListener('load', loadRest, { once: true });

  controls.hidden = false;
  setPlaying(playing);
}
