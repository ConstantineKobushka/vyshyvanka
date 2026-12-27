import Swiper from 'swiper/bundle';

const collectionList = document.querySelector('.collection-list');

collectionList.addEventListener('click', onCollectionListHandler);

function onCollectionListHandler(event) {
  const svg = event.target.closest('svg');
  if (!svg) return;

  const useEl = svg.querySelector('use');
  if (!useEl) return;

  const defaultIcon = '/assets/images/icons/sprite.svg#heart';
  const activeIcon = '/assets/images/icons/sprite.svg#heart-red';

  useEl.href.baseVal =
    useEl.href.baseVal === defaultIcon ? activeIcon : defaultIcon;
}

const collectionSwiper = new Swiper('.collection-swiper', {
  loop: true,
  grabCursor: true,
  breakpoints: {
    0: {
      centeredSlides: true,
      slidesPerView: 1.5,
      spaceBetween: -60,
    },
    768: {
      enabled: false,
    },
  },
});
