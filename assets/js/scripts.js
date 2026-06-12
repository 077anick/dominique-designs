const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

const links = document.querySelectorAll('.nav-menu a');
links.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});
