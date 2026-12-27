// The animated backgrounds are the heaviest part of the page. They rest while
// the visitor scrolls, while a pop-up is open, and when they are off screen.
// The class names are used in styles/motion.css and in ParticleWave.jsx.
const root = document.documentElement;
const SCROLL_END = 180; // milliseconds without scrolling

export const backgroundsRest = () =>
  root.classList.contains('is-scrolling') || root.classList.contains('has-popup');

export function restBackgroundsWhileBusy() {
  let timer = 0;
  const onScroll = () => {
    if (timer) clearTimeout(timer);
    else root.classList.add('is-scrolling');
    timer = setTimeout(() => {
      timer = 0;
      root.classList.remove('is-scrolling');
    }, SCROLL_END);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  const watcher = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle('is-off-screen', !isIntersecting));
  });
  document.querySelectorAll('.hero, .section').forEach((section) => watcher.observe(section));

  return () => {
    clearTimeout(timer);
    root.classList.remove('is-scrolling');
    window.removeEventListener('scroll', onScroll);
    watcher.disconnect();
  };
}
