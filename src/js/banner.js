import Swiper from 'swiper/bundle';

// const bannerSwiper = new Swiper('.banner-swiper', {
//   loop: true,
//   mousewheel: false,
//   effect: 'cube',
//   grabCursor: true,
//   cubeEffect: {
//     shadow: false,
//     slideShadows: true,
//     shadowOffset: 20,
//     shadowScale: 0.94,
//   },
//   autoplay: {
//     delay: 2500,
//     disableOnInteraction: true,
//     pauseOnMouseEnter: true,
//   },
// });

// const bannerSwiper = new Swiper('.banner-swiper', {
//   loop: true,
//   spaceBetween: 30,
//   centeredSlides: true,
//   autoplay: {
//     delay: 2500,
//     disableOnInteraction: false,
//     pauseOnMouseEnter: true,
//   },
// });

var bannerSwiper = new Swiper('.banner-swiper', {
  loop: true,
  speed: 1000,
  grabCursor: true,
  effect: 'creative',
  creativeEffect: {
    prev: {
      shadow: true,
      translate: [0, 0, -400],
    },
    next: {
      translate: ['100%', 0, 0],
    },
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
});
