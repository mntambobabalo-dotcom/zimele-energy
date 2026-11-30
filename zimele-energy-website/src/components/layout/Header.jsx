import logo from '../../assets/images/logo.png';
import { navigation } from '../../data/siteContent.js';
import './Header.css';

export default function Header({ onMenu, onContact }) {
  return (
    <header className="header container">
      <a href="#top" className="brand" aria-label="Zimele Energy Group home">
        <img src={logo} width="737" height="240" alt="Zimele Energy" />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <button type="button" className="header__contact" onClick={onContact}>
        Get in touch
      </button>
      <button
        type="button"
        className="icon-button header__menu"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        onClick={onMenu}
      >
        <span className="menu-mark" />
      </button>
    </header>
  );
}
