import { useCallback, useMemo, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import { FILTERS, QUOTES } from '../config.js'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

function QuoteBreak({ quote, index }) {
  return (
    <Reveal variant={index % 2 ? 'right' : 'up'}>
      <section className={`quote-break quote-break--${(index % 3) + 1}`}>
        <div className="quote-break__line" />
        <p className="eyebrow">A little wish · {String(index + 1).padStart(2, '0')}</p>
        <blockquote>“{quote}”</blockquote>
        <div className="quote-break__crest">J · III</div>
      </section>
    </Reveal>
  )
}

export default function Gallery({ photos, name }) {
  const [filter, setFilter] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return photos
    return photos.filter((photo) => photo.category === filter)
  }, [filter, photos])

  const groups = useMemo(() => {
    const result = []
    for (let index = 0; index < filteredPhotos.length; index += 2) result.push(filteredPhotos.slice(index, index + 2))
    return result
  }, [filteredPhotos])

  const changeLightbox = useCallback(
    (nextIndex) => setLightboxIndex((nextIndex + filteredPhotos.length) % filteredPhotos.length),
    [filteredPhotos.length],
  )

  return (
    <section className="gallery-section" id="gallery">
      <Container>
        <Reveal className="section-heading gallery-heading">
          <p className="eyebrow">A life in pictures</p>
          <h2>{name}’s first three years.</h2>
          <p className="section-intro">The tiny moments, the loud laughs, and all the love in between.</p>
        </Reveal>
      </Container>

      <Nav variant="pills" className="filters" activeKey={filter} onSelect={(key) => setFilter(key)} aria-label="Filter photos by moment">
        {FILTERS.map((item) => (
          <Nav.Item key={item.category}>
            <Nav.Link eventKey={item.category} className="rounded-pill">{item.label}</Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {filteredPhotos.length ? (
        groups.map((group, groupIndex) => (
          <div key={`${filter}-${groupIndex}`}>
            <Container className="photo-grid">
              {group.map((photo, index) => {
                const absoluteIndex = groupIndex * 2 + index
                const variants = ['up', 'zoom', 'left', 'rotate', 'right']
                return (
                  <Reveal
                    className={`photo-card photo-card--${(absoluteIndex % 5) + 1}`}
                    delay={(index % 4) * 80}
                    variant={variants[absoluteIndex % variants.length]}
                    key={photo.src}
                  >
                    <Button className="photo-card__button" onClick={() => setLightboxIndex(absoluteIndex)} aria-label={`Open ${photo.caption}`}>
                      <span className="photo-card__number">{String(absoluteIndex + 1).padStart(2, '0')}</span>
                      <img src={photo.src} alt={photo.caption} loading="lazy" />
                    </Button>
                    <p>{photo.caption}</p>
                  </Reveal>
                )
              })}
            </Container>
            {groupIndex < QUOTES.length && <QuoteBreak quote={QUOTES[groupIndex]} index={groupIndex} />}
          </div>
        ))
      ) : (
        <p className="empty-filter">No photographs carry this caption yet. Choose another moment above.</p>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={filteredPhotos}
          index={lightboxIndex}
          onChange={changeLightbox}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  )
}
