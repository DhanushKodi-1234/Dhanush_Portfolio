import { motion } from 'framer-motion';
import { Reveal, wordRise } from '../Reveal';
import { profile } from '../../content';

export function About() {
  const facts = [
    { k: 'Role', v: profile.roleBold + ' ' + profile.roleItalic },
    { k: 'Company', v: profile.company },
    { k: 'Location', v: profile.location },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="grid min-w-0 gap-3 border-t border-white/10 pt-5 md:col-start-1 md:row-start-2">
      <div>
        <Reveal>
          <p className="label">About me</p>
        </Reveal>
        <motion.h2
          id="about-title"
          className="metal-depth mt-1 overflow-hidden pb-[0.08em] font-display text-3xl font-extrabold leading-tight tracking-[-0.055em] lg:text-4xl"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span className="metal inline-block" custom={0} variants={wordRise}>
            What I Build
          </motion.span>
        </motion.h2>
      </div>

      <Reveal delay={0.15}>
        <div className="rounded-2xl border border-white/10 bg-card p-4 lg:p-5">
          <p className="leading-relaxed text-text">{profile.intro}</p>
          <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-3 border-t border-white/10 pt-4">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="label">{f.k}</dt>
                <dd className="mt-2 text-sm leading-6 text-text">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
