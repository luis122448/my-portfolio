import { Component, Input, ElementRef, ViewChild, CUSTOM_ELEMENTS_SCHEMA, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SwiperContainer } from 'swiper/element';
import { SwiperOptions } from 'swiper/types';
// register Swiper custom elements
import { register } from 'swiper/element/bundle';

// Swiper renders its controls inside a shadow root, so they are styled here.
const SWIPER_STYLES = `
  .swiper-button-prev,
  .swiper-button-next {
    width: 36px;
    height: 36px;
    margin-top: -18px;
    border-radius: 9999px;
    background-color: rgba(15, 23, 42, 0.6);
    color: #ffffff;
    backdrop-filter: blur(4px);
    opacity: 0;
    transition: opacity 0.2s ease, background-color 0.2s ease;
  }
  .swiper-button-prev { left: 12px; }
  .swiper-button-next { right: 12px; }
  .swiper-button-prev svg,
  .swiper-button-next svg {
    width: 12px;
    height: 12px;
  }
  :host(:hover) .swiper-button-prev,
  :host(:hover) .swiper-button-next,
  .swiper-button-prev:focus-visible,
  .swiper-button-next:focus-visible {
    opacity: 1;
  }
  .swiper-button-prev:hover,
  .swiper-button-next:hover {
    background-color: rgba(8, 145, 178, 0.9);
  }
  @media (hover: none) {
    .swiper-button-prev,
    .swiper-button-next {
      opacity: 1;
    }
  }
  .swiper-pagination.swiper-pagination-bullets.swiper-pagination-horizontal {
    bottom: 12px;
    left: 50%;
    width: auto;
    transform: translateX(-50%);
    display: flex;
    gap: 6px;
    padding: 6px 8px;
    border-radius: 9999px;
    background-color: rgba(15, 23, 42, 0.5);
    line-height: 0;
  }
  .swiper-pagination-bullet {
    width: 8px;
    height: 8px;
    margin: 0 !important;
    background-color: #ffffff;
    opacity: 0.6;
    transition: width 0.25s ease, opacity 0.25s ease, background-color 0.25s ease;
  }
  .swiper-pagination-bullet-active {
    width: 20px;
    border-radius: 9999px;
    background-color: #06b6d4;
    opacity: 1;
  }
`;

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CarouselComponent {
  @Input() urlImages: string[] = [];

  @ViewChild('swiperContainer') swiperContainer!: ElementRef<SwiperContainer>;

  constructor() {
    afterNextRender(() => {
      // register Swiper custom elements
      register();

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const multiple = this.urlImages.length > 1;

      const swiperOptions: SwiperOptions = {
        slidesPerView: 1,
        spaceBetween: 10,
        navigation: true,
        pagination: {
          clickable: true,
        },
        loop: multiple,
        speed: reducedMotion ? 0 : 500,
        autoplay: multiple && !reducedMotion
          ? { delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false }
          : false,
        injectStyles: [SWIPER_STYLES],
      };

      if (this.swiperContainer) {
        Object.assign(this.swiperContainer.nativeElement, swiperOptions);
        this.swiperContainer.nativeElement.initialize();
      }
    });
  }
}
