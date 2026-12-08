import { motion } from 'framer-motion';
import { Award, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  GraduationCap,
  Award,
  Cpu,
  MapPin,
};

export function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          id="about-heading"
          eyebrow="01 / About Me"
          title="Engineering thoughtful software powered by AI & ML fundamentals."
          subtitle="Combining computer science rigor with curiosity for intelligent systems and real-world problem solving."
        />

        <div className="about__grid">
          <motion.div
            className="about__story"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about__focus-list" aria-label="Areas of interest">
              {about.interests.map((interest) => (
                <span key={interest} className="focus-pill">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="about__cards">
            {about.infoCards.map((card, index) => {
              const Icon = iconMap[card.icon] || Cpu;
              return (
                <motion.article
                  key={card.id}
                  className="surface-card info-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="info-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="info-card__label">{card.label}</span>
                  <h3 className="info-card__value">{card.value}</h3>
                  <p className="info-card__meta">{card.meta}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
