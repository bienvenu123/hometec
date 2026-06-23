const services = [
  { icon: '💻', title: 'Software Development', desc: 'Custom software solutions built for your business needs — desktop, web, and enterprise systems.' },
  { icon: '🌐', title: 'Web Development', desc: 'Modern, fast, and responsive websites and web apps tailored to your brand and goals.' },
  { icon: '📱', title: 'App Development', desc: 'iOS and Android mobile apps designed for performance, usability, and scale.' },
  { icon: '🔌', title: 'Network Setup & Installation', desc: 'Professional LAN/WAN setup, Wi-Fi configuration, and structured cabling for homes and offices.' },
  { icon: '🛠️', title: 'Maintenance & Support', desc: 'Ongoing technical support, system updates, and troubleshooting to keep everything running smoothly.' },
  { icon: '📷', title: 'CCTV Installation', desc: 'HD surveillance camera systems for homes, offices, and commercial properties — monitored remotely.' },
  { icon: '🛰️', title: 'Starlink Installation', desc: 'Official Starlink satellite internet setup and configuration for fast connectivity anywhere.' },
  { icon: '🏠', title: 'Smart Home Automation', desc: 'Lighting, climate, security, and entertainment — all controlled from your phone or voice.' },
  { icon: '⚡', title: 'Energy Management', desc: 'Smart meters, solar integration, and power automation to cut costs and go green.' },
];

function Services() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#0a0b0f', minHeight: '100vh' }}>

      {/* Content */}
      <div className="page-section" style={{ background: '#0a0b0f', padding: '7rem 5% 3.5rem' }}>
        <p style={{ color: '#00d4ff', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Our services</p>
        <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-1px', marginBottom: '0.75rem' }}>Everything tech, under one roof</h1>
        <p style={{ color: '#8892a4', maxWidth: '620px', lineHeight: 1.75, marginTop: 0, marginBottom: '2.5rem' }}>
          From software and web development to smart home automation, CCTV, Starlink, and network setup, Hometec Technologies handles your complete technology needs.
        </p>

        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.25rem' }}>
          {services.map((s) => (
            <div
              className="service-card"
              key={s.title}
              style={{
                background: '#13151c',
                borderRadius: '14px',
                padding: '1.75rem',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.2s, transform 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{s.icon}</div>
              <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, margin: '0 0 0.5rem' }}>{s.title}</h3>
              <p style={{ color: '#8892a4', fontSize: '0.875rem', lineHeight: '1.7' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Services;