import { useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

export function useSmoothScroll() {
  return useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    gsap.to(window, {
      duration: 0.6,
      scrollTo: { y: target, offsetY: 80 },
      ease: 'power3.inOut',
    });
  }, []);
}
