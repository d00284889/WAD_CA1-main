import './style.css';

// Mobile navigation toggle used on all four pages.
const menuButton = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    menuButton.setAttribute(
      'aria-expanded',
      String(!menu.classList.contains('hidden')),
    );
  });
}
