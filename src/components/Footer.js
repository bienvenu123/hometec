import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Linkedin01Icon,
  Facebook01Icon,
  WhatsappIcon,
  Call02Icon,
  Mail01Icon,
  Location01Icon,
} from '@hugeicons/core-free-icons';
import logo from '../assets/hometec-logo.png';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/contact', 'Contact'],
];

const services = [
  'Software Development',
  'Web & App Development',
  'CCTV & Security',
  'Starlink Installation',
  'Smart Home Automation',
];

function Footer() {
  return (
    <>
    <a
      href="https://wa.me/250785201554"
      target="_blank"
      rel="noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="wa-pulse" aria-hidden="true" />
      <HugeiconsIcon icon={WhatsappIcon} size={30} />
    </a>
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <Link to="/" className="brand" style={{ marginBottom: '1.1rem' }}>
              <img src={logo} alt="" />
              <span className="brand-text">
                <span className="name">Hometec</span>
                <span className="sub">Technologies</span>
              </span>
            </Link>
            <p>
              Trusted technology systems for Kigali homes and offices — from
              networking and CCTV to web and application development.
            </p>
            <div className="footer-socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <HugeiconsIcon icon={Linkedin01Icon} size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <HugeiconsIcon icon={Facebook01Icon} size={20} />
              </a>
              <a href="https://wa.me/250785201554" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <HugeiconsIcon icon={WhatsappIcon} size={20} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {links.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {services.map((s) => (
              <Link key={s} to="/services">
                {s}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:hello@hometec.rw">
              <HugeiconsIcon icon={Mail01Icon} size={16} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
              uwayezu.bienvenu@gmail.com
            </a>
            <a href="tel:+250785201554">
              <HugeiconsIcon icon={Call02Icon} size={16} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
              +250 785 201 554
            </a>
            <p>
              <HugeiconsIcon icon={Location01Icon} size={16} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
              Kigali, Rwanda
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Hometec Technologies. All rights reserved.</span>
          <span>Built in Kigali, Rwanda 🇷🇼</span>
        </div>
      </div>
    </footer>
    </>
  );
}

export default Footer;
