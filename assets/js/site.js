// Everything on the page works without this file. It adds four conveniences.

// Close the small-screen menu after a choice, on Escape and on an outside click.
const menu = document.querySelector('.menu');
if (menu) {
  document.addEventListener('click', (e) => {
    if (menu.open && (e.target.closest('.menu a') || !menu.contains(e.target))) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

// Play YouTube videos in place. Nothing loads from YouTube until the visitor asks for it.
document.querySelectorAll('a[data-youtube]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.className = 'frame';
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&rel=0`;
    frame.title = link.dataset.title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(frame);
    frame.focus();
  });
});

// Light and dark switch. With no choice saved, the page follows the visitor's system setting.
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const toggles = document.querySelectorAll('.theme-toggle');
const theme = () => root.dataset.theme || (systemDark.matches ? 'dark' : 'light');
// The visitor flags are an image with fixed colours: its dark version follows the system
// setting on its own, and is forced on or off here when the switch overrides the system.
const darkFlags = document.querySelector('.visitors source');
const showTheme = () => {
  toggles.forEach((button) => {
    button.hidden = false;
    button.querySelector('.theme-label').textContent = theme() === 'dark' ? 'Light theme' : 'Dark theme';
  });
  if (darkFlags) {
    const media = !root.dataset.theme ? '(prefers-color-scheme: dark)' : theme() === 'dark' ? 'all' : 'not all';
    if (darkFlags.media !== media) darkFlags.media = media;
  }
};
toggles.forEach((button) => button.addEventListener('click', () => {
  const next = theme() === 'dark' ? 'light' : 'dark';
  const matchesSystem = next === (systemDark.matches ? 'dark' : 'light');
  if (matchesSystem) delete root.dataset.theme; else root.dataset.theme = next;
  try {
    if (matchesSystem) localStorage.removeItem('theme'); else localStorage.setItem('theme', next);
  } catch (e) { /* storage blocked: the choice lasts for this page only */ }
  showTheme();
}));
systemDark.addEventListener('change', showTheme);
showTheme();

// Looping clips play while they are on screen, like a GIF, unless the visitor prefers reduced motion.
const clips = document.querySelectorAll('video[data-autoplay]');
if (clips.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.play().catch(() => {});
    else entry.target.pause();
  }), { threshold: 0.5 });
  clips.forEach((clip) => watch.observe(clip));
}
