import { Award } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { activities, certificates } from '../../content';

export function Certificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section">
      <SectionHeading id="certificates-title" index="05" label="Training & community" title="Certifications" />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((certificate, index) => (
          <Reveal
            as="li"
            key={certificate.title}
            delay={index * 0.08}
            className="rounded-[1.5rem] border border-white/10 bg-bg-2 p-6"
          >
            <Award aria-hidden="true" className="h-6 w-6 text-particle" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">{certificate.title}</h3>
            <p className="mt-2 text-text-muted">{certificate.issuer}</p>
            {certificate.detail && <p className="mt-1 text-text-muted">{certificate.detail}</p>}
          </Reveal>
        ))}
      </ul>
      <h3 className="label mt-10">Activities</h3>
      <ul className="mt-4 space-y-2 text-lg text-text-muted">
        {activities.map((activity) => <li key={activity}>{activity}</li>)}
      </ul>
    </section>
  );
}

