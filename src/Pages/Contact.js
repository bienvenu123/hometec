import { useState } from 'react';

function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent]   = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = {
    width: '100%', padding: '0.85rem 1rem', borderRadius: '8px',
    background: '#181b22', border: '1px solid rgba(255,255,255,0.12)',
    color: '#fff', fontSize: '0.95rem', marginTop: '0.4rem', boxSizing: 'border-box',
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>

      {/* Content */}
      <div style={{ background: '#0a0b0f', padding: '5rem 10%', color: '#fff' }}>
        <h1 style={{ color: '#00d4ff', fontSize: '2.5rem' }}>Contact Us</h1>
        <p style={{ color: '#8892a4', marginBottom: '2.5rem' }}>We'll get back to you within 24 hours.</p>

        {sent ? (
          <div style={{ background: 'rgba(0,229,160,0.08)', border: '1px solid rgba(0,229,160,0.25)', borderRadius: '12px', padding: '2rem', color: '#00e5a0', fontSize: '1.1rem' }}>
            ✅ Thank you! We'll be in touch soon.
          </div>
        ) : (
          <form onSubmit={submit} style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ color: '#8892a4', fontSize: '0.85rem' }}>Full Name</label>
              <input name="name"    style={inputStyle} placeholder="John Doe"           onChange={handle} required />
            </div>
            <div>
              <label style={{ color: '#8892a4', fontSize: '0.85rem' }}>Email</label>
              <input name="email"   style={inputStyle} placeholder="john@example.com"   onChange={handle} required type="email" />
            </div>
            <div>
              <label style={{ color: '#8892a4', fontSize: '0.85rem' }}>Phone Number</label>
              <input name="phone"   style={inputStyle} placeholder="+250 7XX XXX XXX"   onChange={handle} />
            </div>
            <div>
              <label style={{ color: '#8892a4', fontSize: '0.85rem' }}>Message</label>
              <textarea name="message" style={{ ...inputStyle, height: '140px', resize: 'vertical' }} placeholder="Tell us about your project..." onChange={handle} required />
            </div>
            <button type="submit" style={{ background: '#00d4ff', color: '#000', padding: '0.9rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', border: 'none', cursor: 'pointer' }}>
              Send Message
            </button>
          </form>
        )}
      </div>

    </div>
  );
}

export default Contact;