import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { personal, navigation, socials } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <a href="#home" className="navbar__brand">
            {personal.brand}
            <span className="navbar__brand-dot">.</span>
          </a>
          <p className="footer__copy">
            &copy; {year} {personal.name}. Built with React, Vite &amp; Framer Motion.
          </p>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {navigation.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="social-row">
          <motion.a
            href={socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--icon social-icon-btn"
            aria-label="Visit Teja Thanusha on GitHub"
            title="GitHub"
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            <Github size={18} aria-hidden="true" />
          </motion.a>
          <motion.a
            href={socials.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--icon social-icon-btn"
            aria-label="Visit Teja Thanusha on LinkedIn"
            title="LinkedIn"
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            <Linkedin size={18} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
