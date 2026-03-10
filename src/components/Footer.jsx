export default function Footer({ booking, ig, tiktok }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">BARBIRO</span>
            <p>מספרת גברים | הרצל 63, נהריה</p>
          </div>

          <div className="footer-links">
            <a href="#about">אודות</a>
            <a href="#services">שירותים</a>
            <a href="#academy">אקדמיה</a>
            <a href="#gallery">גלריה</a>
          </div>

          <div className="footer-social">
            <a href={booking} target="_blank" rel="noopener noreferrer">✂️ קביעת תור</a>
            <a href={ig} target="_blank" rel="noopener noreferrer">📸 Instagram</a>
            <a href={tiktok} target="_blank" rel="noopener noreferrer">🎵 TikTok</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BARBIRO. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  )
}
