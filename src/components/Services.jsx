import { motion } from 'framer-motion'

const services = [
  {
    icon: '✂️',
    title: 'תספורת גברים',
    desc: 'תספורת מקצועית בהתאמה אישית — קלאסית, מודרנית או פייד מדויק.',
  },
  {
    icon: '🪒',
    title: 'עיצוב זקן',
    desc: 'עיצוב וגילוח זקן בסכין ישרה, עם תשומת לב לכל פרט.',
  },
  {
    icon: '💈',
    title: 'תספורת + זקן',
    desc: 'החבילה המלאה — תספורת ועיצוב זקן בטיפול אחד.',
  },
  {
    icon: '👦',
    title: 'תספורת ילדים',
    desc: 'תספורות לילדים באווירה נעימה ומקצועית.',
  },
]

export default function Services({ booking }) {
  return (
    <section className="section services" id="services">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">שירותים</span>
          <h2>מה אנחנו מציעים</h2>
        </motion.div>

        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="service-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href={booking} target="_blank" rel="noopener noreferrer" className="btn-gold btn-lg">
            ✂️ קבעו תור
          </a>
        </motion.div>
      </div>
    </section>
  )
}
