import { PROJECTS_DATA } from '../constants/data';
import { SECTION_CLASSES, CONTAINER_CLASSES, TAG_CLASSES } from '../constants/designTokens';
import SectionHeading from './ui/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function ProjectsSection() {
  const gridRef = useScrollAnimation({
    trigger: '.project-card',
    stagger: 0.15,
    from: { opacity: 0, y: 60 },
  });

  return (
    <section id="projects" className={SECTION_CLASSES}>
      <div className={CONTAINER_CLASSES}>
        <SectionHeading
          badge="Work"
          title={PROJECTS_DATA.title}
          subtitle={PROJECTS_DATA.subtitle}
        />
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
        >
          {PROJECTS_DATA.projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              className="project-card group bg-[#111] border border-[#222] rounded-xl p-8 hover:border-[#333] transition-all duration-300 cursor-pointer relative"
            >
              <span className="absolute top-8 right-8 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                ↗
              </span>
              <div className="w-2 h-2 rounded-full bg-blue-500 mb-4" />
              <h3 className="text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="text-[#a1a1a1] mt-2 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className={TAG_CLASSES}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
