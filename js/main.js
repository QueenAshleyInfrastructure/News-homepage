document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.w-hero, .w-new, .w-trending');
  elements.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    el.style.transition = `opacity 0.45s ease ${i * 0.1}s, transform 0.45s ease ${i * 0.1}s`;
    requestAnimationFrame(() => {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    });
  });
});
