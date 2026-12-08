import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Download, Github, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const floatingParticles = [
  { id: 1, top: '20%', left: '9%', size: 4, duration: 8, delay: 0 },
  { id: 2, top: '36%', left: '47%', size: 4, duration: 10, delay: 0.9 },
  { id: 3, top: '74%', left: '16%', size: 3, duration: 9, delay: 1.4 },
  { id: 4, top: '26%', right: '11%', size: 4, duration: 10.5, delay: 0.5 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const { personal, socials } = portfolioData;
  const [photoFailed, setPhotoFailed] = useState(false);

  const hasResume = Boolean(personal.resume?.available && personal.resume?.url);

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__particles" aria-hidden="true">
        {floatingParticles.map((p) => (
          <motion.span
            key={p.id}
            className="hero__particle"
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-8, 8, -8],
              opacity: [0.14, 0.38, 0.14],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="availability-pill">
            <span className="availability-pill__dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </motion.div>

          <motion.h1 id="hero-heading" variants={itemVariants} className="hero__title">
            Hi, I&apos;m <span className="hero__title-accent">{personal.name}.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero__subtitle">
            {personal.heroSubtitle}
          </motion.p>

          <motion.p variants={itemVariants} className="hero__description">
            {personal.heroDescription}
          </motion.p>

          <motion.div variants={itemVariants} className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            {hasResume && (
              <a
                href={personal.resume.url}
                download={personal.resume.downloadName}
                className="btn btn--secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            )}
          </motion.div>

          <motion.div variants={itemVariants} className="social-row">
            <span className="social-row__label">PROFILES</span>
            <motion.a
              href={socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Visit Teja Thanusha on GitHub"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Visit Teja Thanusha on LinkedIn"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-stage">
            <div className="portrait-stage__glow" aria-hidden="true" />

            <motion.div
              className="portrait-chip portrait-chip--top"
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Cpu size={18} className="portrait-chip__icon" aria-hidden="true" />
              <div>
                <span className="portrait-chip__label">SPECIALIZATION</span>
                <span className="portrait-chip__value">CSE · AI &amp; ML</span>
              </div>
            </motion.div>

            <div className="portrait-frame">
              <div className="portrait-frame__inner">
                {!photoFailed && personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={`Portrait of ${personal.name}`}
                    className="portrait-frame__img"
                    width="380"
                    height="442"
                    decoding="async"
                    onError={() => setPhotoFailed(true)}
                  />
                ) : (
                  <div className="portrait-placeholder">
                    <span className="portrait-placeholder__corner portrait-placeholder__corner--tl" aria-hidden="true" />
                    <span className="portrait-placeholder__corner portrait-placeholder__corner--tr" aria-hidden="true" />
                    <span className="portrait-placeholder__corner portrait-placeholder__corner--bl" aria-hidden="true" />
                    <span className="portrait-placeholder__corner portrait-placeholder__corner--br" aria-hidden="true" />

                    <div className="portrait-placeholder__rings" aria-hidden="true">
                      <span className="portrait-placeholder__ring" />
                      <span className="portrait-placeholder__ring portrait-placeholder__ring--inner" />
                      <span className="portrait-placeholder__monogram">{personal.initials}</span>
                    </div>
                    <p className="portrait-placeholder__name">{personal.name}</p>
                    <p className="portrait-placeholder__role">{personal.shortRole}</p>
                    <span className="portrait-placeholder__meta">
                      <MapPin size={12} aria-hidden="true" />
                      <span>Chennai, Tamil Nadu</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            <motion.div
              className="portrait-chip portrait-chip--bottom"
              animate={{ y: [3, -3, 3] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <GraduationCap size={18} className="portrait-chip__icon" aria-hidden="true" />
              <div>
                <span className="portrait-chip__label">AVIT · CHENNAI</span>
                <span className="portrait-chip__value">CGPA {personal.cgpa} · 3rd Year</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
