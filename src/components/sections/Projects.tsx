import gymCover from '../../assets/gym-cover.png';
import mechanicCover from '../../assets/mechanic-cover.png';
import documentCover from '../../assets/document-search-cover.png';
import { Reveal, SectionHeading } from '../Reveal';
import { projects } from '../../content';

const covers = {
  gym: { src: gymCover, alt: 'Dumbbells and a bench in a warmly lit gym' },
  mechanic: { src: mechanicCover, alt: 'Mechanic inspecting a car in a service workshop' },
  documents: { src: documentCover, alt: 'Magnifying glass examining documents on a dark desk' },
};

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading id="projects-title" index="03" label="Selected work" title="Projects" />
      <ol className="mt-12">
        {projects.map((project, index) => {
          const cover = covers[project.icon];
          const flip = index % 2 === 1;
          return (
            <li key={project.name} className="grid items-center gap-8 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
              <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                <img
                  src={cover.src}
                  alt={cover.alt}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full rounded-[1.5rem] border border-white/10 object-cover"
                />
              </Reveal>
              <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                <p className="label mb-4">{project.kind}</p>
                <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{project.name}</h3>
                <p className="mt-5 text-lg leading-relaxed text-text-muted">{project.description}</p>
                <ul aria-label={`${project.name} features`} className="mt-6 flex flex-wrap gap-2">
                  {project.scope.map((feature) => (
                    <li key={feature} className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-muted">
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-text">
                  <span className="label mr-3">Stack</span>
                  {project.stack.join(' · ')}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

