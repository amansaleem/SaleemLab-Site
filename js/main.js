// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.primary');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // Hero trajectory: animate a dashed path with pulsing "place cell" nodes,
  // referencing the lab's core subject (an animal's path through space).
  const path = document.querySelector('.hero-trace .trajectory');
  if (path) {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.animate(
      [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
      { duration: 2200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    );
  }
  document.querySelectorAll('.hero-trace .node').forEach((node, i) => {
    node.animate(
      [{ opacity: 0, transform: 'scale(0.4)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 400, delay: 300 + i * 260, easing: 'ease-out', fill: 'backwards' }
    );
    node.animate(
      [{ opacity: 0.55 }, { opacity: 1 }, { opacity: 0.55 }],
      { duration: 2600, delay: 1800 + i * 180, iterations: Infinity, easing: 'ease-in-out' }
    );
  });
});
