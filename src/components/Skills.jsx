import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Layout, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  Code2,
  Layout,
  Wrench,
  BrainCircuit,
};

export function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          id="skills-heading"
          eyebrow="02 / Technical Skills"
          title="Core stack & engineering foundations."
          subtitle="Technologies, tools, and computer science concepts I use to design and build dependable applications."
        />

        <div className="skills__grid">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="surface-card skill-group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-group__header">
                  <div className="skill-group__icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="skill-group__title">{category.title}</h3>
                    <p className="skill-group__caption">{category.caption}</p>
                  </div>
                </div>

                <ul className="skill-tags" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-tag">
                      <span className="skill-tag__dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
