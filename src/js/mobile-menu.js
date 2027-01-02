const burgerBtn = document.querySelector('.header-burger');
const mobileCloseBtn = document.querySelector('.mobile-close-btn');
const mobileBackdrop = document.querySelector('.mobile-backdrop');
const mobileMenu = document.querySelector('.mobile-menu');

burgerBtn.addEventListener('click', openMobileMenu);
mobileCloseBtn.addEventListener('click', closeMobileMenu);

mobileBackdrop.addEventListener('click', onBackdropClick);
mobileMenu.addEventListener('click', onMobileMenuClick);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileBackdrop.classList.contains('is-open')) {
    closeMobileMenu();
  }
});

function openMobileMenu() {
  mobileBackdrop.classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeMobileMenu() {
  mobileBackdrop.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

function onBackdropClick(e) {
  if (e.target === mobileBackdrop) {
    closeMobileMenu();
  }
}

function onMobileMenuClick(e) {
  if (e.target.closest('.mobile-menu-link')) {
    closeMobileMenu();
  }
}
