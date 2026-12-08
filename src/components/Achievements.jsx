import { motion } from 'framer-motion';
import { BadgeCheck, Sparkles, Terminal, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  Terminal,
  Sparkles,
  BadgeCheck,
  Trophy,
};

export function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="container">
        <SectionHeader
          id="achievements-heading"
          eyebrow="04 / Achievements & Certifications"
          title="Milestones, workshops & verified credentials."
          subtitle="Structured categories ready to showcase verified hackathons, technical workshops, certifications, and accomplishments."
        />

        <div className="achievements__grid">
          {achievements.map((item, index) => {
            const Icon = iconMap[item.icon] || Trophy;
            return (
              <motion.article
                key={item.id}
                className={`surface-card achievement-card ${
                  item.isPlaceholder ? 'achievement-card--placeholder' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="achievement-card__top">
                  <div className="achievement-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="achievement-card__badge">
                    {item.isPlaceholder ? 'To Be Updated' : item.date || 'Verified'}
                  </span>
                </div>

                <div>
                  <span className="achievement-card__category">{item.category}</span>
                  <h3 className="achievement-card__title">{item.title}</h3>
                </div>

                <p className="achievement-card__desc">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
