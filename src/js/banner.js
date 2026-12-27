import Swiper from 'swiper/bundle';

const bannerSwiper = new Swiper('.banner-swiper', {
  loop: true,
  mousewheel: false,
  effect: 'cube',
  grabCursor: true,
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
