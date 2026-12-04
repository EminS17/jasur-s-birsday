import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import FloatingBears from './FloatingBears.jsx'
import { ArrowIcon, HorseMark } from './Icons.jsx'

const SLIDE_MS = 3500   // смена фото: 3500 = 3.5 секунды
const MAX_SLIDES = 8    // сколько первых фото крутить на главном экране

export default function Hero({ config, photos = [] }) {
  const slides = photos.slice(0, MAX_SLIDES).map((photo) => photo.src)
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return
    const timer = setInterval(() => setActive((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => clearInterval(timer)
  }, [slides.length])

  const scrollToSurprise = () => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <header className="hero" id="top">
      {slides.length ? (
        slides.map((src, i) => (
          <div
            key={src}
            className={`hero__slide ${i === active ? 'is-active' : ''}`}
            style={{ backgroundImage: `url("${src}")` }}
            role="img"
            aria-label={`${config.name}'s birthday portrait`}
            aria-hidden={i !== active}
          />
        ))
      ) : (
        <div
          className="hero__image"
          style={{ backgroundImage: 'url("/images/birthday-hero.png")' }}
          role="img"
          aria-label="Birthday"
        />
      )}
      <div className="hero__veil" />
      <FloatingBears />
      <Navbar className="hero__nav" variant="dark" expand={false}>
        <Container fluid className="px-0">
          <Navbar.Brand className="hero__brand" href="#top">
            <HorseMark className="hero__mark" />
            <span>{config.siteName}</span>
          </Navbar.Brand>
          <span className="hero__edition">A birthday keepsake</span>
        </Container>
      </Navbar>
      <Container className="hero__content">
        <p className="eyebrow hero__eyebrow">Happy 3rd Birthday</p>
        <h1>Jasur’s<br /><em>Birthday</em></h1>
        <div className="hero__rule" />
        <p className="hero__from">A surprise from your big brother Emin</p>
        <Button className="rl-button hero__button rounded-pill" onClick={scrollToSurprise}>
          Open the surprise <ArrowIcon />
        </Button>
      </Container>
      {slides.length > 1 && (
        <div className="hero__dots" aria-hidden="true">
          {slides.map((_, i) => (
            <span key={i} className={i === active ? 'is-active' : ''} />
          ))}
        </div>
      )}
    </header>
  )
}