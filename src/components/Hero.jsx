import { motion } from 'framer-motion'

export default function Hero({ booking }) {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-badge">EST. NAHARIYA</span>
          <h1>
            <span className="hero-accent">BARBIRO</span>
            <br />מספרת גברים
          </h1>
          <p className="hero-sub">
            תספורות ברמה הגבוהה ביותר. עיצוב זקן מדויק.
            <br />החוויה שכל גבר מגיע לה.
          </p>
          <div className="hero-btns">
            <a href={booking} target="_blank" rel="noopener noreferrer" className="btn-gold btn-lg">
              ✂️ קבעו תור עכשיו
            </a>
            <a href="#services" className="btn-outline-gold btn-lg">
              השירותים שלנו
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
