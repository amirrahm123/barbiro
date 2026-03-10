import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Academy from './components/Academy'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Footer from './components/Footer'

const BOOKING = 'https://eztor.io/barbiro'
const INSTAGRAM = 'https://www.instagram.com/barbiro_thebarber/'
const TIKTOK = 'https://www.tiktok.com/@barbiro_thebarber'

export default function App() {
  return (
    <>
      <Navbar booking={BOOKING} />
      <Hero booking={BOOKING} />
      <About />
      <Services booking={BOOKING} />
      <Academy />
      <Gallery ig={INSTAGRAM} />
      <CTA booking={BOOKING} />
      <Footer booking={BOOKING} ig={INSTAGRAM} tiktok={TIKTOK} />
    </>
  )
}
