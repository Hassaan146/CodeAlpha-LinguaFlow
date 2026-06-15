import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Globe3D from '../components/Globe3D'

/**
 * Welcome — Hero landing page with 3D globe and animated text.
 */

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

const textVariants = {
  initial: { opacity: 0, y: 30 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

function Welcome() {
  return (
    <motion.div
      className="welcome-page page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* 3D Globe background */}
      <div className="welcome-canvas">
        <Globe3D />
      </div>

      {/* Content overlay */}
      <div className="welcome-content">
        <motion.div className="welcome-badge" custom={0} variants={textVariants} initial="initial" animate="animate">
          <span className="welcome-badge-dot" />
          Powered by AI Translation
        </motion.div>

        <motion.h1 className="welcome-title" custom={1} variants={textVariants} initial="initial" animate="animate">
          Break Language{' '}
          <span className="gradient-text">Barriers</span>{' '}
          Instantly
        </motion.h1>

        <motion.p className="welcome-subtitle" custom={2} variants={textVariants} initial="initial" animate="animate">
          Translate text between 100+ languages with lightning-fast AI.
          Beautiful, simple, and free.
        </motion.p>

        <motion.div custom={3} variants={textVariants} initial="initial" animate="animate">
          <Link to="/translate" className="welcome-cta" id="start-translating-btn">
            Start Translating
            <span className="welcome-cta-arrow">→</span>
          </Link>
        </motion.div>

        <motion.div className="welcome-stats" custom={4} variants={textVariants} initial="initial" animate="animate">
          <div className="welcome-stat">
            <div className="welcome-stat-number">100+</div>
            <div className="welcome-stat-label">Languages</div>
          </div>
          <div className="welcome-stat">
            <div className="welcome-stat-number">Free</div>
            <div className="welcome-stat-label">No API Key</div>
          </div>
          <div className="welcome-stat">
            <div className="welcome-stat-number">&lt;1s</div>
            <div className="welcome-stat-label">Response Time</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Welcome
