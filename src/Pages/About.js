import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Target01Icon,
  EyeIcon,
  Diamond01Icon,
  Call02Icon,
  Mail01Icon,
  CheckmarkBadge02Icon,
  ArrowRight01Icon,
} from '@hugeicons/core-free-icons';
import Reveal from '../components/Reveal';
import founderPhoto from '../assets/bienvenu-uwayezu.png';

const values = [
  { icon: Target01Icon, title: 'Our Mission', desc: 'Make advanced technology accessible and reliable for every Rwandan home and business.' },
  { icon: EyeIcon, title: 'Our Vision', desc: 'A future where every space is secure, connected, energy-efficient, and intelligently automated.' },
  { icon: Diamond01Icon, title: 'Our Values', desc: 'Quality, honesty, and long-term support for every client we work with.' },
];

function About() {
  return (
    <div>
      <header className="page-head">
        <div className="grid-bg" />
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">About Hometec</span>
            <h1 className="h1">Built on expertise, driven by innovation</h1>
            <p className="lead">
              Hometec Technologies is a Kigali-based technology company delivering software
              development, network infrastructure, smart home automation, CCTV, Starlink
              installation, and ongoing IT support for homes and businesses across Rwanda.
            </p>
          </Reveal>
        </div>
      </header>

      {/* Founder */}
      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <Reveal>
            <div className="card card-pad founder" style={{ padding: '2.5rem' }}>
              <div className="founder-photo-wrap">
                <img src={founderPhoto} alt="Bienvenu Uwayezu" className="founder-photo" />
                <span className="founder-badge">
                  <HugeiconsIcon icon={CheckmarkBadge02Icon} size={16} />
                  Co-Founder
                </span>
              </div>
              <div>
                <span className="eyebrow">Meet the founder</span>
                <h2 className="h2" style={{ margin: '0.7rem 0 0.4rem', fontSize: '1.8rem' }}>
                  Bienvenu Uwayezu
                </h2>
                <p style={{ color: 'var(--blue-primary)', fontWeight: 600, margin: '0 0 1.2rem' }}>
                  Co-Founder, Hometec Technologies · Kigali, Rwanda
                </p>
                <p className="muted" style={{ lineHeight: 1.8, margin: 0 }}>
                  A versatile IT professional with over five years of experience across media,
                  telecommunications, and agriculture sectors. Proficient in network engineering,
                  data management, and software development — with a proactive approach to
                  problem-solving and strong adaptability in dynamic environments.
                </p>
                <div className="founder-contact">
                  <a href="tel:+250785201554" className="contact-chip">
                    <HugeiconsIcon icon={Call02Icon} size={17} />
                    +250 785 201 554
                  </a>
                  <a href="mailto:uwayezu.bienvenu@gmail.com" className="contact-chip">
                    <HugeiconsIcon icon={Mail01Icon} size={17} />
                    uwayezu.bienvenu@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What drives us</span>
            <h2 className="h2">Mission, vision &amp; values</h2>
          </Reveal>
          <div className="grid grid-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card card-pad card-hover feature-card" style={{ height: '100%' }}>
                  <span className="icon-chip">
                    <HugeiconsIcon icon={v.icon} size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="h3">{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="cta" style={{ marginTop: '3.5rem' }}>
              <div className="glow" style={{ bottom: -140, left: -60 }} />
              <h2 className="h2">Let&rsquo;s build something reliable</h2>
              <p>Partner with a team that treats your technology like its own.</p>
              <Link to="/contact" className="btn btn-lg" style={{ background: '#fff', color: 'var(--blue-primary)' }}>
                Get in touch
                <HugeiconsIcon icon={ArrowRight01Icon} size={19} strokeWidth={2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default About;
