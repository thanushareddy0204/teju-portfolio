import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section section--alt" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          id="education-heading"
          eyebrow="05 / Education"
          title="Academic foundation."
          subtitle="Undergraduate computer science program specializing in Artificial Intelligence & Machine Learning."
        />

        <ol className="timeline">
          {education.map((entry) => (
            <motion.li
              key={entry.id}
              className="timeline__item"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="timeline__node" aria-hidden="true" />

              <article className="surface-card timeline__card">
                <div className="timeline__header">
                  <div>
                    <h3 className="timeline__degree">{entry.degree}</h3>
                    <p className="timeline__institution">{entry.institution}</p>
                  </div>

                  <div className="timeline__badges">
                    <span className="timeline__pill">
                      <Award size={14} aria-hidden="true" />
                      <span>{entry.cgpa}</span>
                    </span>
                  </div>
                </div>

                <div className="timeline__meta-row">
                  <span className="timeline__meta-item">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{entry.status}</span>
                  </span>
                  <span className="timeline__meta-item">
                    <MapPin size={15} aria-hidden="true" />
                    <span>{entry.location}</span>
                  </span>
                  <span className="timeline__meta-item">
                    <GraduationCap size={15} aria-hidden="true" />
                    <span>Undergraduate Engineering</span>
                  </span>
                </div>

                <p className="timeline__summary">{entry.summary}</p>

                {entry.focusAreas?.length > 0 && (
                  <ul className="timeline__coursework" aria-label="Core academic focus areas">
                    {entry.focusAreas.map((area) => (
                      <li key={area} className="tech-badge">
                        {area}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
