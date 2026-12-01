import { useState, useEffect } from 'react';
import { Link } from '../ui/Link';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';
import { business } from '../../config/business';
import { mainNav } from '../../config/navigation';
import { getCurrentPath } from '../../utils/router';

export function Header() {
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPop = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  const visibleNav = mainNav.filter((n) => !n.hidden);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link to="/" className="logo" aria-label={`${business.name} home`}>
          <span className="logo-mark" aria-hidden="true"><img src="/images/plumbing-logo.png" alt="" /></span>
          <span className="logo-text">{business.name}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul>
            {visibleNav.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={path === item.path || (item.path !== '/' && path.startsWith(item.path)) ? 'active' : ''}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href={business.phone.tel} className="header-phone" aria-label={`Call ${business.phone.display}`}>
            <Icon name="phone" size={18} decorative />
            <span className="phone-text">{business.phone.display}</span>
          </a>
          <Button to="/request-quote" size="sm" className="header-cta">
            Get a Quote
          </Button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} decorative />
          </button>
        </div>
      </div>

      
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${open ? 'open' : ''}`}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav aria-label="Mobile primary">
          <ul>
            {visibleNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/request-quote">Request a Quote</Link>
            </li>
            <li>
              <a href={business.whatsapp.url} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {open && <div className="drawer-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  );
}
