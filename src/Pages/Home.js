import { Link } from 'react-router-dom';

const whyUs = [
  { icon: '🏆', title: 'Expert Team', desc: 'Certified technicians with years of hands-on experience across all tech domains.' },
  { icon: '⚡', title: 'Fast Turnaround', desc: 'We work efficiently without cutting corners — most installs completed in one visit.' },
  { icon: '🔒', title: '5-Year Warranty', desc: 'All our installations come with a 5-year warranty and dedicated after-sales support.' },
  { icon: '💰', title: 'Affordable Pricing', desc: 'Competitive rates with flexible payment options to suit every budget.' },
];

const stats = [
  ['200+', 'Installations'],
  ['98%', 'Client Satisfaction'],
  ['5yr', 'Warranty'],
  ['50+', 'Business Clients'],
];

function Home() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: 'var(--bg)', color: 'var(--text)' }}>

      {/* Hero */}
      <div className="hero-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '5.25rem 5% 2.5rem' }}>
        <div style={{ display: 'inline-block', background: 'var(--hero-tag)', border: '1px solid rgba(10,126,234,0.22)', borderRadius: '100px', padding: '0.4rem 1rem', fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>
          Kigali’s trusted technology partner
        </div>

        <h1 className="hero-title" style={{ fontWeight: 900, lineHeight: 1.05, letterSpacing: '-1px', marginBottom: '1.35rem' }}>
          <span style={{ display: 'block', fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)', color: 'var(--text)' }}>Your Complete</span>
          <span style={{ display: 'block', fontSize: 'clamp(3rem, 5vw, 4.8rem)', color: 'var(--accent)' }}>Technology Partner</span>
        </h1>

        <p style={{ fontSize: '1.05rem', color: 'var(--muted)', maxWidth: '640px', lineHeight: 1.85, marginBottom: '2.5rem' }}>
          From software and web development to smart home automation, CCTV, Starlink, and network setup — we handle every technology need for your home and business.
        </p>

        <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link className="button-link primary" to="/contact" style={{ padding: '0.95rem 2rem', color: '#ffffff', fontWeight: 700 }}>
            Book a Free Consultation
          </Link>
          <Link className="button-link outline" to="/services" style={{ padding: '0.95rem 2rem', color: 'var(--text)', fontWeight: 700 }}>
            View All Services
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ background: 'var(--surface-3)', border: '1px solid var(--border)', borderRadius: '24px', boxShadow: 'var(--panel-shadow)', margin: '0 5% 2.5rem', padding: '1rem 0', display: 'flex', justifyContent: 'center', gap: 0, flexWrap: 'wrap' }}>
        {stats.map(([num, lbl], i) => (
          <div className="stat-card" key={lbl} style={{ textAlign: 'center', padding: '1.75rem 2.4rem', borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--accent)' }}>{num}</div>
            <div style={{ color: 'var(--muted-2)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.16em', marginTop: '0.35rem' }}>{lbl}</div>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div style={{ background: 'var(--surface-2)', padding: '4rem 5%', borderTop: '1px solid var(--border)', boxShadow: 'var(--panel-shadow)', borderRadius: '28px', marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.9rem' }}>Why choose us</p>
        <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '2rem', color: 'var(--text)' }}>
          The Hometec difference
        </h2>
        <div className="why-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.75rem' }}>
          {whyUs.map((w) => (
            <div key={w.title} style={{ background: 'var(--surface)', border: '1px solid var(--card-border)', borderRadius: '20px', padding: '1.6rem', boxShadow: 'var(--panel-shadow)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.85rem' }}>{w.icon}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.55rem', color: 'var(--text)' }}>{w.title}</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.75 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: '4rem 5%', marginBottom: '2.5rem' }}>
        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.9rem' }}>Client reviews</p>
        <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '2rem', color: 'var(--text)' }}>
          What our clients say
        </h2>
        <div className="testimonials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.5rem' }}>
          {[
            { name: 'Jean-Marie N.', role: 'Homeowner, Kimihurura', text: 'Hometec installed our CCTV, smart lighting, and set up our entire office network. Everything works perfectly.' },
            { name: 'Amina K.', role: 'Property Developer', text: 'They built our company website and mobile app. Fast delivery, great communication, and top quality.' },
            { name: 'David U.', role: 'CEO, Kigali Tech Office', text: 'Starlink installation was done in under 2 hours. Internet speed is incredible. Highly recommend!' },
          ].map((t) => (
            <div key={t.name} style={{ background: 'var(--surface-3)', borderRadius: '18px', padding: '1.9rem', border: '1px solid var(--card-border)', boxShadow: 'var(--panel-shadow)' }}>
              <div style={{ color: '#ffcc55', letterSpacing: '3px', marginBottom: '1.1rem' }}>★★★★★</div>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '1.35rem' }}>&quot;{t.text}&quot;</p>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{t.name}</div>
                <div style={{ color: 'var(--muted-2)', fontSize: '0.82rem', marginTop: '0.2rem' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="cta-banner" style={{ background: 'var(--surface-2)', margin: '0 5% 3.5rem', borderRadius: '22px', padding: '3rem', textAlign: 'center', border: '1px solid var(--card-border)' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-1px', color: 'var(--text)' }}>
          Ready to get started?
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '1rem', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto' }}>
          Contact us today for a free consultation — no commitment required.
        </p>
        <Link className="button-link primary" to="/contact" style={{ padding: '0.95rem 2.5rem', color: '#ffffff', fontWeight: 700 }}>
          Get a Free Quote
        </Link>
      </div>

      {/* Footer */}
      <footer className="site-footer" style={{ borderTop: '1px solid var(--border)', padding: '4rem 5% 3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', background: 'var(--surface)', boxShadow: 'var(--panel-shadow)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '1.05rem' }}>Hometec</span>
          </div>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, maxWidth: '420px' }}>
            Trusted technology systems for Kigali homes and offices — from networking and CCTV to web and application development.
          </p>
        </div>

        <div>
          <div style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Quick links
          </div>
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, label]) => (
              <Link key={label} to={to} style={{ color: 'var(--text)', textDecoration: 'none', fontSize: '0.95rem' }}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Contact
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.9, margin: 0 }}>
            hello@hometec.rw<br />
            +250 785 201 554<br />
            Kigali, Rwanda
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
            <span>LinkedIn</span>
            <span>Facebook</span>
            <span>WhatsApp</span>
          </div>
        </div>

        <div style={{ gridColumn: '1/-1', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', color: 'var(--muted-2)', fontSize: '0.88rem', textAlign: 'center' }}>
          © 2026 Hometec Technologies. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default Home;
