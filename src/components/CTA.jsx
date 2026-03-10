import { motion } from 'framer-motion'

export default function CTA({ booking }) {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-overlay" />
      <div className="container cta-content">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>מוכנים לתספורת הבאה?</h2>
          <p>
            קבעו תור באפליקציה תוך שניות.
            <br />אנחנו מחכים לכם בהרצל 63, נהריה.
          </p>
          <a href={booking} target="_blank" rel="noopener noreferrer" className="btn-gold btn-lg">
            ✂️ קבעו תור עכשיו
          </a>
        </motion.div>
      </div>
    </section>
  )
}
