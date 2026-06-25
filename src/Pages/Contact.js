import { useState } from 'react';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Call02Icon,
  Mail01Icon,
  Location01Icon,
  Clock01Icon,
  CheckmarkCircle02Icon,
  Sent02Icon,
} from '@hugeicons/core-free-icons';
import Reveal from '../components/Reveal';

const info = [
  { icon: Call02Icon, label: 'Phone', value: '+250 785 201 554', href: 'tel:+250785201554' },
  { icon: Mail01Icon, label: 'Email', value: 'uwayezu.bienvenu@gmail.com', href: 'mailto:uwayezu.bienvenu@gmail.com' },
  { icon: Location01Icon, label: 'Location', value: 'Kigali, Rwanda', href: null },
  { icon: Clock01Icon, label: 'Response time', value: 'Within 24 hours', href: null },
];

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const reset = () => {
    setForm({ name: '', email: '', phone: '', message: '' });
    setSent(false);
  };

  return (
    <div>
      <header className="page-head">
        <div className="grid-bg" />
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Get in touch</span>
            <h1 className="h1">Let&rsquo;s talk about your project</h1>
            <p className="lead">
              Tell us what you need and we&rsquo;ll get back to you within 24 hours — no
              commitment, no pressure.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <div className="contact-layout">
            {/* Left — info */}
            <Reveal>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {info.map((item) => {
                  const inner = (
                    <>
                      <span className="icon-chip" style={{ width: 46, height: 46, flexShrink: 0 }}>
                        <HugeiconsIcon icon={item.icon} size={22} strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="label" style={{ display: 'block' }}>{item.label}</span>
                        <span className="value">{item.value}</span>
                      </span>
                    </>
                  );
                  return item.href ? (
                    <a key={item.label} href={item.href} className="info-card">
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label} className="info-card">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* Right — form */}
            <Reveal delay={0.1}>
              {sent ? (
                <motion.div
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span
                    className="success-icon"
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.12, type: 'spring', stiffness: 200, damping: 14 }}
                  >
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={40} strokeWidth={2} />
                  </motion.span>
                  <h2 className="h2" style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>
                    Thank you!
                  </h2>
                  <p className="muted" style={{ marginBottom: '1.8rem' }}>
                    We&rsquo;ve received your message and will be in touch soon.
                  </p>
                  <button type="button" className="btn btn-ghost" onClick={reset}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="form-card">
                  <div className="field">
                    <label htmlFor="name">Full Name</label>
                    <input id="name" name="name" className="input" placeholder="uwayezu bienvenu" value={form.name} onChange={handle} required />
                  </div>
                  <div className="grid grid-2" style={{ gap: '1.2rem' }}>
                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input id="email" name="email" type="email" className="input" placeholder="uwayezu.bienvenu@gmail.com" value={form.email} onChange={handle} required />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone Number</label>
                      <input id="phone" name="phone" className="input" placeholder="+250 785 201 554" value={form.phone} onChange={handle} />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" className="textarea" placeholder="Tell us about your project..." value={form.message} onChange={handle} required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg btn-block">
                    Send Message
                    <HugeiconsIcon icon={Sent02Icon} size={18} strokeWidth={2} />
                  </button>
                  <p className="muted" style={{ fontSize: '0.85rem', textAlign: 'center', margin: 0 }}>
                    We respect your privacy. Your details are never shared.
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
