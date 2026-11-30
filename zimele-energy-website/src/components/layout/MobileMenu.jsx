import Dialog from '../ui/Dialog.jsx';
import Icon from '../ui/Icon.jsx';
import logo from '../../assets/images/logo.png';
import { navigation } from '../../data/siteContent.js';
import './Header.css';

export default function MobileMenu({ open, onClose, onContact, onFuel }) {
  return (
    <Dialog open={open} onClose={onClose} title="Explore Zimele" className="mobile-menu">
      <div className="mobile-menu__strip">Diesel access. Shared progress.</div>
      <a href="#top" className="mobile-menu__brand" onClick={onClose}>
        <img src={logo} width="137" height="45" alt="Zimele Energy home" />
      </a>
      <nav className="mobile-menu__nav" aria-label="Mobile navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={onClose}>
            <Icon name={item.icon} size={26} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <button type="button" className="button mobile-menu__contact" onClick={onContact}>
        Get in touch
        <Icon name="mail" />
      </button>
      <div className="mobile-menu__fuel">
        <span className="eyebrow">Fuel information</span>
        <button type="button" onClick={onFuel}>
          Latest diesel prices
          <Icon name="local_gas_station" />
        </button>
      </div>
      <span className="mobile-menu__country">South Africa</span>
    </Dialog>
  );
}
