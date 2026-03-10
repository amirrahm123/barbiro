import { motion } from 'framer-motion'

const highlights = [
  { icon: '🏆', text: 'האקדמיה הגדולה בישראל לספרות גברים' },
  { icon: '🎓', text: 'הכשרה מקצועית מקיפה — מאפס לספר מוסמך' },
  { icon: '👨‍🏫', text: 'הדרכה אישית ע״י כפיר אלקיים וצוות מומחים' },
  { icon: '📜', text: 'תעודה מקצועית בסיום הקורס' },
]

export default function Academy() {
  return (
    <section className="section academy" id="academy">
      <div className="academy-overlay" />
      <div className="container academy-content">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">אקדמיה</span>
          <h2>BARBIRO <span className="gold">ACADEMY</span></h2>
          <p className="academy-sub">
            רוצים להפוך לספרי גברים מקצועיים? הצטרפו לאקדמיה המובילה בישראל.
          </p>
        </motion.div>

        <div className="academy-grid">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              className="academy-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <span className="academy-icon">{h.icon}</span>
              <p>{h.text}</p>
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
          <a
            href="https://www.instagram.com/barbiro_thebarber/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold btn-lg"
          >
            📩 שלחו ״פרטים״ באינסטגרם
          </a>
        </motion.div>
      </div>
    </section>
  )
}
