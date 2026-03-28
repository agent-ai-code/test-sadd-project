import { TESTIMONIALS_DATA } from '../constants/data';
import { SECTION_CLASSES, CONTAINER_CLASSES } from '../constants/designTokens';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function TestimonialsSection() {
  const gridRef = useScrollAnimation({
    trigger: '.testimonial-card',
    stagger: 0.2,
  });

  return (
    <section id="testimonials" className={SECTION_CLASSES}>
      <div className={CONTAINER_CLASSES}>
        <SectionHeading badge="Testimonials" title={TESTIMONIALS_DATA.title} />
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {TESTIMONIALS_DATA.items.map((item) => (
            <Card
              key={item.name}
              className="testimonial-card hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-6xl text-blue-500/20 leading-none mb-2">"</div>
              <p className="text-base text-[#a1a1a1] italic leading-relaxed">
                {item.quote}
              </p>
              <div className="border-t border-[#222] mt-4 pt-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-[#666]">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
