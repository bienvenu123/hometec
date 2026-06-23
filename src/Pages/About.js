import founderPhoto from '../assets/bienvenu-uwayezu.png';

function About() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#0a0b0f', color: '#fff', minHeight: '100vh' }}>
      <div className="page-section" style={{ padding: '7rem 5% 3.5rem' }}>

        <p style={{ color: '#00d4ff', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          About Hometec
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-1px', marginBottom: '1rem' }}>
          Built on expertise, driven by innovation
        </h1>
        <p style={{ color: '#8892a4', maxWidth: '720px', lineHeight: 1.8, marginBottom: '3rem' }}>
          Hometec Technologies is a Kigali-based technology company delivering software development,
          network infrastructure, smart home automation, CCTV, Starlink installation, and ongoing IT support
          for homes and businesses across Rwanda.
        </p>

        {/* Founder */}
        <div className="founder-card" style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 280px) 1fr',
          gap: '2.5rem',
          alignItems: 'start',
          background: '#13151c',
          borderRadius: '16px',
          padding: '2rem',
          border: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '3rem',
        }}>
          <div style={{ textAlign: 'center' }}>
            <img
              src={founderPhoto}
              alt="Bienvenu Uwayezu"
              className="founder-photo"
              style={{
                width: '220px',
                height: '220px',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center top',
                border: '3px solid rgba(0,212,255,0.35)',
                marginBottom: '1rem',
              }}
            />
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 0.25rem', color: '#fff' }}>Bienvenu Uwayezu</h2>
            <p style={{ color: '#00d4ff', fontSize: '0.9rem', fontWeight: 600, margin: '0 0 0.5rem' }}>Co-Founder, Hometec Technologies</p>
            <p style={{ color: '#5a6477', fontSize: '0.8rem', margin: 0 }}>Kigali, Rwanda</p>
          </div>

          <div>
            <p style={{ color: '#8892a4', lineHeight: 1.8, marginTop: 0, marginBottom: '1.5rem' }}>
              A versatile IT professional with over five years of experience across media, telecommunications,
              and agriculture sectors. Proficient in network engineering, data management, and software development —
              with a proactive approach to problem-solving and strong adaptability in dynamic environments.
            </p>
            <div className="founder-contact" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="tel:+250785201554" style={{ color: '#00d4ff', textDecoration: 'none', fontSize: '0.9rem' }}>+250 785 201 554</a>
              <a href="mailto:uwayezu.bienvenu@gmail.com" style={{ color: '#00d4ff', textDecoration: 'none', fontSize: '0.9rem' }}>uwayezu.bienvenu@gmail.com</a>
            </div>
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className="values-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '3.5rem' }}>
          {[
            { icon: '🎯', title: 'Our Mission', desc: 'Make advanced technology accessible and reliable for every Rwandan home and business.' },
            { icon: '👁️', title: 'Our Vision', desc: 'A future where every space is secure, connected, energy-efficient, and intelligently automated.' },
            { icon: '💎', title: 'Our Values', desc: 'Quality, honesty, and long-term support for every client we work with.' },
          ].map((item) => (
            <div key={item.title} style={{ background: '#13151c', borderRadius: '12px', padding: '1.75rem', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontSize: '2rem' }}>{item.icon}</div>
              <h3 style={{ color: '#00d4ff', margin: '0.75rem 0 0.5rem', fontSize: '1rem' }}>{item.title}</h3>
              <p style={{ color: '#8892a4', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default About;
