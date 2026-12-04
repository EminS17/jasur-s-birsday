import EminMessage from './components/EminMessage.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import Hero from './components/Hero.jsx'
import { BIRTHDAY_CONFIG } from './config.js'
import photos from './data/photos.js'

export default function App() {
  return (
    <main>
      <Hero config={BIRTHDAY_CONFIG} photos={photos} />
      <Gallery photos={photos} name={BIRTHDAY_CONFIG.name} />
      <EminMessage name={BIRTHDAY_CONFIG.name} />
      <Footer />
    </main>
  )
}