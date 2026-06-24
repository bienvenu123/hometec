import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  SourceCodeIcon,
  GlobeIcon,
  SmartPhone01Icon,
  Wifi01Icon,
  Wrench01Icon,
  CctvIcon,
  Satellite02Icon,
  Home01Icon,
  EnergyIcon,
  ArrowRight01Icon,
} from '@hugeicons/core-free-icons';
import Reveal from '../components/Reveal';

const services = [
  { icon: SourceCodeIcon, title: 'Software Development', desc: 'Custom software solutions built for your business needs — desktop, web, and enterprise systems.' },
  { icon: GlobeIcon, title: 'Web Development', desc: 'Modern, fast, and responsive websites and web apps tailored to your brand and goals.' },
  { icon: SmartPhone01Icon, title: 'App Development', desc: 'iOS and Android mobile apps designed for performance, usability, and scale.' },
  { icon: Wifi01Icon, title: 'Network Setup & Installation', desc: 'Professional LAN/WAN setup, Wi-Fi configuration, and structured cabling for homes and offices.' },
  { icon: Wrench01Icon, title: 'Maintenance & Support', desc: 'Ongoing technical support, system updates, and troubleshooting to keep everything running smoothly.' },
  { icon: CctvIcon, title: 'CCTV Installation', desc: 'HD surveillance camera systems for homes, offices, and commercial properties — monitored remotely.' },
  { icon: Satellite02Icon, title: 'Starlink Installation', desc: 'Official Starlink satellite internet setup and configuration for fast connectivity anywhere.' },
  { icon: Home01Icon, title: 'Smart Home Automation', desc: 'Lighting, climate, security, and entertainment — all controlled from your phone or voice.' },
  { icon: EnergyIcon, title: 'Energy Management', desc: 'Smart meters, solar integration, and power automation to cut costs and go green.' },
];

function Services() {
  return (
    <div>
      <header className="page-head">
        <div className="grid-bg" />
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our services</span>
            <h1 className="h1">Everything tech, under one roof</h1>
            <p className="lead">
              From software and web development to smart home automation, CCTV, Starlink,
              and network setup — Hometec Technologies handles your complete technology needs.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '3.5rem' }}>
        <div className="container">
          <div className="grid grid-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.07}>
                <div className="card card-pad card-hover feature-card" style={{ height: '100%' }}>
                  <span className="icon-chip">
                    <HugeiconsIcon icon={s.icon} size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link to="/contact" className="arrow" style={{ textDecoration: 'none' }}>
                    Request this service
                    <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="cta" style={{ marginTop: '3.5rem' }}>
              <div className="glow" style={{ top: -120, right: -80 }} />
              <h2 className="h2">Not sure what you need?</h2>
              <p>Tell us about your project and we&rsquo;ll recommend the right solution — free of charge.</p>
              <Link to="/contact" className="btn btn-lg" style={{ background: '#fff', color: 'var(--blue-primary)' }}>
                Talk to an expert
                <HugeiconsIcon icon={ArrowRight01Icon} size={19} strokeWidth={2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Services;
