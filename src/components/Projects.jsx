import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ExternalLink, Github, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section section--alt" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          id="projects-heading"
          eyebrow="03 / Featured Projects"
          title="Selected builds & active engineering work."
          subtitle="Practical web and AI-oriented applications focused on real workflows, structured cleanly so new projects can be added over time."
        />

        <div className="projects__grid">
          {projects.map((project, index) => {
            const isInDevelopment = project.status === 'in-development';
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                className="surface-card project-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="project-card__media">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-card__img"
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-card__index" aria-hidden="true">
                    {indexLabel}
                  </span>
                  <span
                    className={`project-card__status ${
                      isInDevelopment
                        ? 'project-card__status--dev'
                        : 'project-card__status--featured'
                    }`}
                  >
                    {isInDevelopment ? (
                      <Clock size={13} aria-hidden="true" />
                    ) : (
                      <Sparkles size={13} aria-hidden="true" />
                    )}
                    <span>{project.statusLabel}</span>
                  </span>
                </div>

                <div className="project-card__body">
                  <div>
                    <span className="project-card__eyebrow">{project.tagline}</span>
                    <h3 className="project-card__title">{project.title}</h3>
                  </div>

                  <p className="project-card__desc">{project.description}</p>

                  {project.highlights?.length > 0 && (
                    <ul className="project-card__highlights">
                      {project.highlights.map((item) => (
                        <li key={item} className="project-card__highlight">
                          <CheckCircle2
                            size={15}
                            className="project-card__highlight-icon"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="project-card__tech" aria-label={`Technologies for ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tech-badge">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__actions">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <Github size={16} aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span className="project-card__dev-note">
                        <Clock size={14} aria-hidden="true" />
                        <span>Currently in development — repository link coming soon</span>
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
