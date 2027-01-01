import Swiper from 'swiper/bundle';

const testimonialsSwiper = new Swiper('.testimonials-swiper', {
  slidesPerView: 1,
  slidesPerGroup: 1,
  loop: true,
  speed: 1000,
  mousewheel: false,
  grabCursor: true,
  spaceBetween: 32,
  pagination: {
    el: '.testimonials-swiper-pagination',
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 26,
    },
    1280: {
      slidesPerView: 3,
    },
  },
});
