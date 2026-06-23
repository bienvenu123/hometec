import { Link } from 'react-router-dom';
import logo from '../assets/hometec-logo.png';

function Navbar({ theme, toggleTheme }) {
  return (
    <nav
      className="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'var(--navbar-bg)',
        backdropFilter: 'blur(14px)',
        padding: '0 5%',
        height: '80px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--navbar-border)',
      }}
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', textDecoration: 'none' }}>
        <img
          src={logo}
          alt="Hometec Technologies"
          style={{ width: '60px', height: '60px', objectFit: 'contain', display: 'block' }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '1.05rem' }}>Hometec</span>
          <span style={{ color: 'var(--navbar-text)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Technologies</span>
        </div>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div className="navbar-links" style={{ display: 'flex', gap: '2rem' }}>
          {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, label]) => (
            <Link key={label} to={to} style={{ color: 'var(--navbar-text)', textDecoration: 'none', fontSize: '0.95rem' }}>
              {label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="button-link outline"
          style={{ padding: '0.65rem 1rem', fontSize: '0.88rem', borderRadius: '10px', cursor: 'pointer' }}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>

        <Link className="navbar-cta button-link primary" to="/contact" style={{ fontSize: '0.92rem', padding: '0.75rem 1.4rem', color: '#ffffff', fontWeight: 700 }}>
          Get a Free Quote
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
