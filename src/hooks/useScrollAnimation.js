import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      trigger = 'self',
      start = 'top 85%',
      from = { opacity: 0, y: 40 },
      to = { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      stagger = 0.1,
    } = options;

    const targets = trigger === 'self' ? el : el.querySelectorAll(trigger);

    gsap.set(targets, from);

    const tween = gsap.to(targets, {
      ...to,
      stagger,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}
