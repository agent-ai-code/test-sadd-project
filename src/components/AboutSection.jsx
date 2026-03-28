import { ABOUT_DATA } from '../constants/data';
import { SECTION_CLASSES, CONTAINER_CLASSES, TAG_CLASSES } from '../constants/designTokens';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function AboutSection() {
  const headingRef = useScrollAnimation();
  const cardsRef = useScrollAnimation({
    trigger: '.about-skill-card',
    stagger: 0.15,
  });

  return (
    <section id="about" className={`${SECTION_CLASSES} bg-[#0a0a0a] border-t border-[#222]`}>
      <div className={CONTAINER_CLASSES}>
        <div ref={headingRef}>
          <SectionHeading badge="About" title={ABOUT_DATA.title} />
        </div>

        <p className="text-base md:text-lg text-[#a1a1a1] max-w-3xl mx-auto leading-relaxed text-center">
          {ABOUT_DATA.description}
        </p>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {ABOUT_DATA.skills.map((skill) => (
            <Card key={skill.category} className="about-skill-card">
              <h3 className="text-lg font-semibold text-white mb-3">{skill.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className={TAG_CLASSES}>
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
