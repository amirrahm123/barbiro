import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-img-placeholder">
              <span>✂️</span>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="section-label">אודות</span>
            <h2>הסיפור של <span className="gold">ברבירו</span></h2>
            <p>
              ברבירו נוסדה על ידי <strong>כפיר אלקיים</strong>, ספר גברים מוביל
              עם ניסיון רב שנים בתעשייה. מה שהתחיל כתשוקה לאומנות הספרות
              הפך לאחת המספרות המוערכות בצפון הארץ.
            </p>
            <p>
              אנחנו מאמינים שתספורת טובה היא לא רק שינוי במראה — היא שינוי
              בתחושה. כל לקוח מקבל טיפול אישי, ייעוץ מקצועי, וחוויה שמותאמת
              בדיוק אליו.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-num">19K+</span>
                <span className="stat-label">עוקבים</span>
              </div>
              <div className="stat">
                <span className="stat-num">50K+</span>
                <span className="stat-label">טיקטוק</span>
              </div>
              <div className="stat">
                <span className="stat-num">נהריה</span>
                <span className="stat-label">הרצל 63</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
