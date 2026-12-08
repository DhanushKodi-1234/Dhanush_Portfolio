import { Reveal, SectionHeading } from '../Reveal';
import { skills } from '../../content';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills-title" index="04" label="Skills & technologies" title="Tech Stack" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {skills.map((g, i) => (
          <Reveal
            key={g.group}
            delay={i * 0.08}
            className="min-w-0 rounded-2xl border border-white/10 bg-bg-2 p-5"
          >
            <h3 className="label">{g.group}</h3>
            <ul className="mt-5 space-y-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="break-words font-display text-base font-semibold tracking-tight text-text-muted transition-colors duration-300 hover:text-text md:text-lg"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
