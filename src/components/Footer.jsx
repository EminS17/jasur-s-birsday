import { HorseMark } from './Icons.jsx'

export default function Footer() {
  return (
    <footer>
      <HorseMark />
      <p className="footer__title">Jasur's Birthday</p>
      <p>Made with love by Emin <span aria-hidden="true">♥</span> {new Date().getFullYear()}</p>
      <p className="footer__small">A family keepsake · Made for year three</p>
    </footer>
  )
}
