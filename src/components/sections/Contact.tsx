import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { contactLinks } from '../../content';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact-title" index="06" label="Contact" title="Let's Connect" />
      <Reveal delay={0.1} className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
        <p className="max-w-xl text-lg leading-relaxed text-text-muted md:col-span-6 md:text-xl">
          Get in touch about software development roles or projects.
        </p>
        <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end">
          {contactLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="btn-outline group"
              {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {l.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
