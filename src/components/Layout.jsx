import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Instagram, Menu, X } from './Icons';

const links = [
  { label: 'Villas', path: '/villas' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'Dining', path: '/dining' },
  { label: 'Wellness', path: '/wellness' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Our Story', path: '/about' },
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="site-shell">
     
      <header className={`site-header ${scrolled ? 'site-header--solid' : ''}`}>
        <Link className="wordmark" to="/" aria-label="AYORA home">
          <span>AYORA</span>
          <small>OCEAN RETREATS · SRI LANKA</small>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link className="reserve-link" to="/contact">
          Request your stay <ArrowUpRight size={14} strokeWidth={1.4} />
        </Link>

        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={23} strokeWidth={1.25} />
        </button>
      </header>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} aria-hidden={!open} inert={!open}>
        <div className="mobile-menu__top">
          <Link className="wordmark wordmark--dark" to="/" onClick={() => setOpen(false)}>
            <span>AYORA</span>
            <small>OCEAN RETREATS</small>
          </Link>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={27} strokeWidth={1.1} />
          </button>
        </div>

        <nav className="mobile-menu__links" aria-label="Mobile navigation">
          {links.map((link, index) => (
            <NavLink key={link.path} to={link.path}>
              <small>{String(index + 1).padStart(2, '0')}</small>
              <span>{link.label}</span>
              <ArrowUpRight size={18} strokeWidth={1.2} />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__bottom">
          <Link className="button button--dark" to="/contact">
            Request your stay <ArrowUpRight size={16} />
          </Link>
          <p>05° 57′ N · 80° 26′ E<br />Southern Coast · Sri Lanka</p>
        </div>
      </div>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer__statement" data-reveal>
          <p className="eyebrow eyebrow--light">A private edge of Sri Lanka</p>
          <h2>The island is<br /><em>waiting quietly.</em></h2>
          <Link className="text-link text-link--light" to="/contact">
            Begin your journey <ArrowUpRight size={16} strokeWidth={1.4} />
          </Link>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <div className="wordmark"><span>AYORA</span><small>OCEAN RETREATS · SRI LANKA</small></div>
            <p>Fourteen private sanctuaries between tropical canopy and the Indian Ocean.</p>
          </div>
          <div>
            <p className="footer__label">Explore</p>
            {links.map((link) => <Link key={link.path} to={link.path}>{link.label}</Link>)}
          </div>
          <div>
            <p className="footer__label">Connect</p>
            <a href="mailto:stay@ayora.example">stay@ayora.example</a>
            <a href="tel:+94000000000">+94 00 000 0000</a>
            <a href="#instagram"><Instagram size={14} strokeWidth={1.3} /> Instagram</a>
          </div>
          <div>
            <p className="footer__label">Location</p>
            <p>Southern Province<br />Sri Lanka</p>
          </div>
        </div>

        <div className="footer__base">
          <span>© 2026 AYORA Ocean Retreats</span>
          <span>A concept by ARK II</span>
        </div>
      </footer>
    </div>
  );
}
