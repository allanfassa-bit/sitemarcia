import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function registerFadeInUp(scope: HTMLElement): void {
  const groups = scope.querySelectorAll<HTMLElement>('[data-fade-group]');
  groups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-fade-up]');
    if (items.length === 0) return;

    gsap.from(items, {
      y: 26,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 88%',
        once: true,
      },
    });
  });

  const standaloneItems = scope.querySelectorAll<HTMLElement>(
    '[data-fade-up]:not([data-fade-group] [data-fade-up])'
  );
  standaloneItems.forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

export { gsap, ScrollTrigger };
