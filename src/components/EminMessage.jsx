import { HorseMark } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function EminMessage({ name }) {
  return (
    <section className="letter-section section">
      <Reveal className="letter">
        <div className="letter__seal"><HorseMark /></div>
        <p className="eyebrow">A note from your big brother</p>
        <div className="letter__body">
          <p>To my little brother {name},</p>
          <p>You make our home brighter every single day.</p>
          <p>Happy birthday!</p>
          <p className="letter__signoff">Love,<br /><span>Emin</span></p>
        </div>
      </Reveal>
    </section>
  )
}
