import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_DATA } from '../constants/data';
import { SECTION_CLASSES, CONTAINER_CLASSES } from '../constants/designTokens';
import SectionHeading from './ui/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const timelineRef = useScrollAnimation({
    trigger: '.timeline-entry',
    from: { opacity: 0, x: -30 },
    to: { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
    stagger: 0.15,
  });

  const barsContainerRef = useRef(null);

  useEffect(() => {
    const container = barsContainerRef.current;
    if (!container) return;

    const fills = container.querySelectorAll('.tech-bar-fill');
    const tweens = [];

    fills.forEach((fill) => {
      const targetWidth = fill.dataset.level + '%';

      gsap.set(fill, { width: '0%' });

      const tween = gsap.to(fill, {
        width: targetWidth,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      tweens.push(tween);
    });

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, []);

  return (
    <section id="experience" className={`bg-[#0a0a0a] border-t border-[#222] ${SECTION_CLASSES}`}>
      <div className={CONTAINER_CLASSES}>
        <SectionHeading badge="Experience" title={EXPERIENCE_DATA.title} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          {/* Left: Timeline */}
          <div ref={timelineRef} className="relative border-l-2 border-[#222] pl-8 space-y-10">
            {EXPERIENCE_DATA.timeline.map((entry, i) => (
              <div key={i} className="timeline-entry relative">
                {/* Dot */}
                <span className="absolute -left-[calc(2rem+5px)] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#0a0a0a]" />
                <p className="text-sm font-mono text-blue-500">{entry.year}</p>
                <h3 className="text-lg font-semibold text-white">{entry.role}</h3>
                <p className="text-sm text-[#a1a1a1]">{entry.company}</p>
                <p className="text-sm text-[#666] mt-1">{entry.description}</p>
              </div>
            ))}
          </div>

          {/* Right: Tech Stack */}
          <div ref={barsContainerRef} className="space-y-6">
            {EXPERIENCE_DATA.techStack.map((tech, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-white">{tech.name}</span>
                  <span className="text-sm text-[#a1a1a1]">{tech.level}%</span>
                </div>
                <div className="bg-[#222] rounded-full h-2">
                  <div
                    className="tech-bar-fill bg-gradient-to-r from-blue-500 to-violet-500 rounded-full h-2"
                    data-level={tech.level}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
