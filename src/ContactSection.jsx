import { useState } from 'react';

function ContactSection() {
  const [copied, setCopied] = useState('');

  // 🔧 CHANGE THESE TO YOUR REAL DETAILS
  const ADMIN = {
    name: 'Anesu Nigel Msukutwa',
    role: 'Dealership Tech Manager',
    phone: '+263 782 560 605',
    whatsapp: '+263 782 560 605',
    email: 'msukutwanigel@gmail.com',
    hours: 'Mon–Sat: 8:00 AM – 6:00 PM',
    responseTime: 'Usually replies within 1 hour',
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const contactItems = [
    {
      id: 'phone',
      icon: '📞',
      color: '#d1fae5',
      label: 'Call Me',
      value: ADMIN.phone,
      href: `tel:${ADMIN.phone.replace(/\s/g, '')}`,
      action: 'Call now',
    },
    {
      id: 'whatsapp',
      icon: '💬',
      color: '#dcfce7',
      label: 'WhatsApp',
      value: ADMIN.whatsapp,
      href: `https://wa.me/${ADMIN.whatsapp.replace(/[\s+]/g, '')}`,
      action: 'Message on WhatsApp',
      external: true,
    },
    {
      id: 'email',
      icon: '✉️',
      color: '#ede9fe',
      label: 'Email',
      value: ADMIN.email,
      href: `mailto:${ADMIN.email}?subject=Inquiry%20from%20Chitz%20Auto%20Website`,
      action: 'Send email',
    },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: '80px 20px',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-150px',
          left: '-100px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.2), transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(59, 130, 246, 0.2)',
              color: '#60a5fa',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginBottom: '16px',
            }}
          >
            Get in Touch
          </span>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '12px', fontWeight: 800 }}>
            Have Questions? Talk to Me Directly
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1.05rem', margin: 0 }}>
            I personally handle every inquiry — no call centers, no bots.
          </p>
        </div>

        {/* Admin Card */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            gap: '28px',
            flexWrap: 'wrap',
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.5rem',
              fontWeight: 800,
              flexShrink: 0,
              boxShadow: '0 8px 30px rgba(59, 130, 246, 0.5)',
            }}
          >
            {ADMIN.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: '200px' }}>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.5rem', fontWeight: 700 }}>
              {ADMIN.name}
            </h3>
            <p style={{ margin: '0 0 12px 0', color: '#60a5fa', fontSize: '0.95rem', fontWeight: 600 }}>
              {ADMIN.role}
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.85rem', color: '#94a3b8' }}>
              <span>🕐 {ADMIN.hours}</span>
              <span>⚡ {ADMIN.responseTime}</span>
            </div>
          </div>

          {/* Online indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#34d399',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#34d399',
                boxShadow: '0 0 10px #34d399',
              }}
            />
            Available Now
          </div>
        </div>

        {/* Contact methods */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
            marginBottom: '32px',
          }}
        >
          {contactItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '24px',
                transition: 'all 0.2s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: item.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  marginBottom: '16px',
                }}
              >
                {item.icon}
              </div>

              <p
                style={{
                  margin: '0 0 6px 0',
                  fontSize: '0.75rem',
                  color: '#94a3b8',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  margin: '0 0 16px 0',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: 'white',
                  wordBreak: 'break-all',
                }}
              >
                {item.value}
              </p>

              <div style={{ display: 'flex', gap: '8px' }}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  style={{
                    flex: 1,
                    background: '#3b82f6',
                    color: 'white',
                    padding: '10px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    transition: 'background 0.2s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = '#2563eb')}
                  onMouseOut={(e) => (e.currentTarget.style.background = '#3b82f6')}
                >
                  {item.action}
                </a>
                <button
                  onClick={() => copyToClipboard(item.value, item.id)}
                  title="Copy"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    border: 'none',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                  }}
                >
                  {copied === item.id ? '✓' : '📋'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick message form */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
          }}
        >
          <h3 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>Send Me a Quick Message</h3>
          <p style={{ margin: '0 0 20px 0', color: '#94a3b8', fontSize: '0.9rem' }}>
            I'll get back to you within 1 business day.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const name = formData.get('name');
              const email = formData.get('email');
              const message = formData.get('message');
              // Opens user's email client with prefilled content
              window.location.href = `mailto:${ADMIN.email}?subject=Inquiry%20from%20${encodeURIComponent(
                name
              )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <input
                name="name"
                placeholder="Your Name"
                required
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
            <textarea
              name="message"
              placeholder="What would you like to know? (car availability, pricing, financing, etc.)"
              required
              rows="4"
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'white',
                fontSize: '0.9rem',
                outline: 'none',
                marginBottom: '12px',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                resize: 'vertical',
              }}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
                transition: 'transform 0.2s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              📨 Send Message
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #contact form > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export default ContactSection;