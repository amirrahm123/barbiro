import { useState, useEffect } from 'react'

export default function Navbar({ booking }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'אודות', href: '#about' },
    { label: 'שירותים', href: '#services' },
    { label: 'אקדמיה', href: '#academy' },
    { label: 'גלריה', href: '#gallery' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-logo">BARBIRO</a>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href={booking} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm nav-cta">
            קבעו תור
          </a>
        </div>

        <button className={`hamburger ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="תפריט">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
