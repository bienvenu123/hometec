import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight01Icon,
  Award01Icon,
  FlashIcon,
  Shield01Icon,
  Money01Icon,
  SourceCodeIcon,
  GlobeIcon,
  CctvIcon,
  Satellite02Icon,
  Home01Icon,
  StarIcon,
  CheckmarkBadge02Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons';
import Reveal from '../components/Reveal';
import Counter from '../components/Counter';

const whyUs = [
  { icon: Award01Icon, title: 'Expert Team', desc: 'Certified technicians with years of hands-on experience across all tech domains.' },
  { icon: FlashIcon, title: 'Fast Turnaround', desc: 'We work efficiently without cutting corners — most installs completed in one visit.' },
  { icon: Shield01Icon, title: '5-Year Warranty', desc: 'All our installations come with a 5-year warranty and dedicated after-sales support.' },
  { icon: Money01Icon, title: 'Affordable Pricing', desc: 'Competitive rates with flexible payment options to suit every budget.' },
];

const stats = [
  ['200+', 'Installations'],
  ['98%', 'Client Satisfaction'],
  ['5yr', 'Warranty'],
  ['50+', 'Business Clients'],
];

const servicesPreview = [
  { icon: SourceCodeIcon, title: 'Software Development', desc: 'Custom desktop, web, and enterprise systems built for your business.' },
  { icon: GlobeIcon, title: 'Web & App Development', desc: 'Fast, modern websites and mobile apps tailored to your brand.' },
  { icon: CctvIcon, title: 'CCTV & Security', desc: 'HD surveillance systems for homes and offices, monitored remotely.' },
  { icon: Satellite02Icon, title: 'Starlink Installation', desc: 'Official Starlink setup for fast satellite internet anywhere.' },
  { icon: Home01Icon, title: 'Smart Home Automation', desc: 'Lighting, climate, and security controlled from your phone.' },
  { icon: FlashIcon, title: 'Networking & Energy', desc: 'Structured cabling, Wi-Fi, and smart energy management.' },
];

const testimonials = [
  { name: 'Jean-Marie N.', role: 'Homeowner, Kimihurura', text: 'Hometec installed our CCTV, smart lighting, and set up our entire office network. Everything works perfectly.' },
  { name: 'Amina K.', role: 'Property Developer', text: 'They built our company website and mobile app. Fast delivery, great communication, and top quality.' },
  { name: 'David U.', role: 'CEO, Kigali Tech Office', text: 'Starlink installation was done in under 2 hours. Internet speed is incredible. Highly recommend!' },
];

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="grid-bg" />
        <div className="glow" style={{ background: 'rgba(59,130,246,0.18)', width: 520, height: 520, top: -160, left: '50%', transform: 'translateX(-50%)' }} />
        <div className="container">
          <motion.span
            className="pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="dot" />
            Kigali&rsquo;s trusted technology partner
          </motion.span>

          <motion.h1
            className="h1"
            style={{ marginTop: '1.5rem' }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            Your Complete <br />
            <span className="text-grad">Technology Partner</span>
          </motion.h1>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            From software and web development to smart home automation, CCTV, Starlink,
            and network setup — we handle every technology need for your home and business.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/contact" className="btn btn-primary btn-lg">
              Book a Free Consultation
              <HugeiconsIcon icon={ArrowRight01Icon} size={19} strokeWidth={2} />
            </Link>
            <Link to="/services" className="btn btn-ghost btn-lg">
              View All Services
            </Link>
          </motion.div>

          <motion.div
            className="hero-trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
          >
            <span className="item">
              <HugeiconsIcon icon={CheckmarkBadge02Icon} size={18} /> 5-Year Warranty
            </span>
            <span className="sep" />
            <span className="item">
              <HugeiconsIcon icon={SparklesIcon} size={18} /> 98% Satisfaction
            </span>
            <span className="sep" />
            <span className="item">
              <HugeiconsIcon icon={Shield01Icon} size={18} /> Certified Technicians
            </span>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-sm">
        <div className="container">
          <div className="stats">
            {stats.map(([num, lbl], i) => (
              <Reveal key={lbl} delay={i * 0.08} className="stat">
                <div className="num">
                  <Counter value={num} />
                </div>
                <div className="lbl">{lbl}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Why choose us</span>
            <h2 className="h2">The Hometec difference</h2>
            <p className="lead">
              We combine technical expertise with genuine care, delivering systems that
              are reliable, secure, and built to last.
            </p>
          </Reveal>

          <div className="grid grid-4">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="card card-pad card-hover feature-card" style={{ height: '100%' }}>
                  <span className="icon-chip">
                    <HugeiconsIcon icon={w.icon} size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="h3">{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What we do</span>
            <h2 className="h2">Everything tech, under one roof</h2>
            <p className="lead">
              Nine specialized services covering software, connectivity, security, and
              smart living — delivered by one trusted team.
            </p>
          </Reveal>

          <div className="grid grid-3">
            {servicesPreview.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <Link to="/services" className="card card-pad card-hover feature-card" style={{ display: 'block', height: '100%' }}>
                  <span className="icon-chip">
                    <HugeiconsIcon icon={s.icon} size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="arrow">
                    Learn more <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div style={{ textAlign: 'center', marginTop: '2.6rem' }}>
              <Link to="/services" className="btn btn-soft btn-lg">
                Explore all services
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Client reviews</span>
            <h2 className="h2">What our clients say</h2>
            <p className="lead">
              Homes and businesses across Kigali trust Hometec for technology that simply works.
            </p>
          </Reveal>

          <div className="grid grid-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div className="card card-pad quote-card">
                  <span className="stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <HugeiconsIcon key={s} icon={StarIcon} size={16} fill="currentColor" />
                    ))}
                  </span>
                  <p>&ldquo;{t.text}&rdquo;</p>
                  <div className="quote-author">
                    <span className="avatar">{t.name.charAt(0)}</span>
                    <span>
                      <span className="who" style={{ display: 'block' }}>{t.name}</span>
                      <span className="role">{t.role}</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container">
          <Reveal>
            <div className="cta">
              <div className="glow" style={{ top: -120, right: -80 }} />
              <div className="glow" style={{ bottom: -160, left: -60 }} />
              <h2 className="h2">Ready to get started?</h2>
              <p>Contact us today for a free consultation — no commitment required.</p>
              <Link to="/contact" className="btn btn-lg" style={{ background: '#fff', color: 'var(--blue-primary)' }}>
                Get a Free Quote
                <HugeiconsIcon icon={ArrowRight01Icon} size={19} strokeWidth={2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Home;
