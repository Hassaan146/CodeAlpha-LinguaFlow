import { motion } from 'framer-motion'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

const features = [
  { icon: '🌍', title: '100+ Languages', desc: 'Translate between over a hundred languages worldwide' },
  { icon: '⚡', title: 'Instant Results', desc: 'Get translations in under a second' },
  { icon: '📋', title: 'Copy to Clipboard', desc: 'One-click copy for easy paste anywhere' },
  { icon: '🔒', title: 'Free & Private', desc: 'No sign-up needed, your data stays yours' },
]

const techStack = [
  '⚛️ React',
  '🐍 FastAPI',
  '🌐 Google Translate',
  '🎨 Framer Motion',
  '🧊 Three.js',
  '⚡ Vite',
]

/**
 * About — App info page with tech stack badges and feature cards.
 */
function About() {
  return (
    <motion.div
      className="about-page page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="about-content">
        <motion.div className="about-icon" custom={0} variants={itemVariants} initial="initial" animate="animate">
          🌐
        </motion.div>

        <motion.h1 custom={1} variants={itemVariants} initial="initial" animate="animate">
          About LinguaFlow
        </motion.h1>

        <motion.p custom={2} variants={itemVariants} initial="initial" animate="animate">
          LinguaFlow is a modern, open-source translator built with cutting-edge web
          technologies. It connects to Google Translate through a lightweight FastAPI
          backend, delivering instant translations with a premium user experience.
        </motion.p>

        <motion.p custom={3} variants={itemVariants} initial="initial" animate="animate">
          Designed with a focus on aesthetics, speed, and simplicity — no accounts,
          no rate limits, no hassle. Just paste, translate, and copy.
        </motion.p>

        {/* Tech stack badges */}
        <motion.div className="tech-stack" custom={4} variants={itemVariants} initial="initial" animate="animate">
          {techStack.map((tech) => (
            <span className="tech-badge" key={tech}>{tech}</span>
          ))}
        </motion.div>

        {/* Feature cards */}
        <motion.div className="about-features" custom={5} variants={itemVariants} initial="initial" animate="animate">
          {features.map((f, i) => (
            <motion.div
              className="feature-card"
              key={f.title}
              custom={6 + i}
              variants={itemVariants}
              initial="initial"
              animate="animate"
            >
              <div className="feature-card-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default About
