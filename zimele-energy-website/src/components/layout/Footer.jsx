import logo from '../../assets/images/logo.png';
import Button from '../ui/Button.jsx';
import './Footer.css';

export default function Footer({ onContact }) {
  return (
    <footer className="footer section--charcoal">
      <div className="container">
        <div className="footer__top">
          <a href="#top" aria-label="Back to Zimele Energy home">
            <img src={logo} width="170" height="55" alt="Zimele Energy" />
          </a>
          <div className="footer__contact">
            <p>Diesel access for South African mining and transport.</p>
            <Button onClick={onContact} aria-describedby="footer-form-hint">Contact us</Button>
            <p id="footer-form-hint" className="footer__form-hint">Click to view the enquiry form.</p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>Zimele Energy Group</span>
        </div>
      </div>
    </footer>
  );
}
