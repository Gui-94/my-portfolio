const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
    }
  });
});

sections.forEach(s => {
  s.style.opacity = 0;
  s.style.transform = 'translateY(40px)';
  s.style.transition = '0.6s ease';
});
