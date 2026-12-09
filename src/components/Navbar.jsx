import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/theme';

const links = [['/', 'home'], ['/projects', 'projects'], ['/pricing', 'pricing'], ['/about', 'about']];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { darkMode, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  function closeMenu(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeMenu}>
      <a className="skip-link" href="#main-content">{t('studio.nav.skip')}</a>
      <div className="shell nav-inner">
        <Link className="wordmark" to="/" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">AN</span><span>Abel Nerea</span>
        </Link>
        <nav id="main-navigation" className={`site-nav${open ? ' nav-open' : ''}`} aria-label={t('studio.nav.main')}>
          {links.map(([href, key]) => (
            <NavLink key={href} to={href} end={href === '/'} onClick={() => setOpen(false)}>{t(`studio.nav.${key}`)}</NavLink>
          ))}
          <NavLink className="button button-primary nav-contact" to="/contact" onClick={() => setOpen(false)}>{t('studio.nav.contact')}</NavLink>
        </nav>
        <div className="nav-tools">
          <select aria-label={t('nav.language')} value={i18n.resolvedLanguage ?? 'en'} onChange={event => i18n.changeLanguage(event.target.value)}>
            <option value="en">EN</option><option value="pl">PL</option>
          </select>
          <button type="button" className="icon-button" aria-label={t('nav.theme')} aria-pressed={darkMode} onClick={toggleTheme}>
            {darkMode ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <button type="button" className="icon-button menu-button" ref={menuButton} aria-label={t('nav.menu')} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(value => !value)}>
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
