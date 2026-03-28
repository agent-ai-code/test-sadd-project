import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { HERO_DATA } from '../constants/data';
import Button from './ui/Button';
import GradientText from './ui/GradientText';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

export default function HeroSection() {
  const scrollTo = useSmoothScroll();
  const greetingRef = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const taglineRef = useRef(null);
  const buttonsRef = useRef(null);
  const glowRef = useRef(null);
  const chevronRef = useRef(null);
  const starsRef = useRef(null);

  // Generate random star positions (stable across re-renders)
  const stars = useMemo(() => {
    const seed = 42;
    const mulberry32 = (a) => {
      return () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    };
    const rand = mulberry32(seed);
    return Array.from({ length: 100 }, () => ({
      top: rand() * 100,
      left: rand() * 100,
      size: 1 + rand(),
      opacity: 0.1 + rand() * 0.3,
      delay: rand() * 4,
      color: rand() > 0.5 ? 'rgba(255,255,255,' : 'rgba(147,197,253,',
    }));
  }, []);

  useEffect(() => {
    const elements = [
      greetingRef.current,
      nameRef.current,
      roleRef.current,
      taglineRef.current,
      buttonsRef.current,
    ];

    gsap.set(elements, { opacity: 0, y: 30 });

    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.2,
      delay: 0.5,
    });

    gsap.to(glowRef.current, {
      scale: 1.15,
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });

    gsap.to(chevronRef.current, {
      y: 10,
      duration: 1,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
    });

    // Subtle twinkle animation on star dots
    if (starsRef.current) {
      const starEls = starsRef.current.children;
      Array.from(starEls).forEach((el, i) => {
        gsap.to(el, {
          opacity: parseFloat(el.style.opacity) * 0.3,
          duration: 2 + Math.random() * 3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: stars[i]?.delay || 0,
        });
      });
    }
  }, [stars]);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative"
    >
      {/* Starfield background dots */}
      <div
        ref={starsRef}
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {stars.map((star, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              borderRadius: '50%',
              backgroundColor: `${star.color}${star.opacity})`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Radial gradient glow */}
      <div
        ref={glowRef}
        className="absolute bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)] w-[600px] h-[600px] pointer-events-none"
      />

      {/* Content */}
      <p ref={greetingRef} className="text-sm font-mono text-blue-500">
        {HERO_DATA.greeting}
      </p>

      <h1
        ref={nameRef}
        className="text-6xl md:text-8xl font-bold tracking-tighter mt-4"
      >
        <GradientText>{HERO_DATA.name}</GradientText>
      </h1>

      <p ref={roleRef} className="text-xl md:text-2xl text-[#a1a1a1] mt-4">
        {HERO_DATA.role}
      </p>

      <p
        ref={taglineRef}
        className="text-base md:text-lg text-[#666] max-w-xl mt-4"
      >
        {HERO_DATA.tagline}
      </p>

      <div ref={buttonsRef} className="flex gap-4 mt-8">
        <Button variant="primary" onClick={() => scrollTo('projects')}>
          {HERO_DATA.cta.primary}
        </Button>
        <Button variant="secondary" onClick={() => scrollTo('contact')}>
          {HERO_DATA.cta.secondary}
        </Button>
      </div>

      {/* Scroll indicator */}
      <div ref={chevronRef} className="absolute bottom-8">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#666]"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
