import Swiper from 'swiper/bundle';

const aboutSwiper = new Swiper('.about-swiper', {
  loop: true,
  speed: 1000,
  mousewheel: false,
  grabCursor: true,
  effect: 'cube',
  cubeEffect: {
    shadow: false,
    slideShadows: true,
    shadowOffset: 20,
    shadowScale: 0.94,
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: true,
    pauseOnMouseEnter: true,
  },
});
