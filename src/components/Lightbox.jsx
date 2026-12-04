import { useEffect, useRef } from 'react'
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal'
import { ArrowIcon, CloseIcon } from './Icons.jsx'

export default function Lightbox({ photos, index, onClose, onChange }) {
  const touchStart = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onChange(index - 1)
      if (event.key === 'ArrowRight') onChange(index + 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, onChange, onClose])

  const photo = photos[index]
  if (!photo) return null

  return (
    <Modal
      show
      onHide={onClose}
      centered
      fullscreen
      className="lightbox"
      contentClassName="lightbox__content"
      aria-label="Photo viewer"
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        if (Math.abs(distance) > 45) onChange(distance > 0 ? index - 1 : index + 1)
        touchStart.current = null
      }}
    >
      <Modal.Header className="lightbox__top">
        <span>{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
        <Button className="lightbox__close rounded-pill" onClick={onClose} aria-label="Close photo viewer"><CloseIcon /></Button>
      </Modal.Header>
      <Modal.Body className="lightbox__body">
        <Button className="lightbox__arrow lightbox__arrow--left rounded-pill" onClick={() => onChange(index - 1)} aria-label="Previous photo">
          <ArrowIcon direction="left" />
        </Button>
        <figure>
          <img src={photo.src} alt={photo.caption} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
        <Button className="lightbox__arrow lightbox__arrow--right rounded-pill" onClick={() => onChange(index + 1)} aria-label="Next photo">
          <ArrowIcon />
        </Button>
      </Modal.Body>
    </Modal>
  )
}
