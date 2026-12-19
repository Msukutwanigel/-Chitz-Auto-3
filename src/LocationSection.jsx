import { useState } from 'react';

function LocationSection() {
  const [copied, setCopied] = useState(false);

  // 🔧 CHANGE THESE TO YOUR REAL DETAILS
  const SHOWROOM = {
    name: 'Chitz Auto Dealership',
    address: '123 Samora Machel Avenue, Harare, Zimbabwe',
    phone: '+263 78256 0605',
    email: 'msutwanigel@gmail.com',
    hours: 'Mon–Sat: 8:00 AM – 6:00 PM | Sun: Closed',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121518.17909317803!2d30.970589832568365!3d-17.82162883921701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4ee1a8f68f9%3A0x9c19d2f4c07c6b6e!2sHarare!5e0!3m2!1sen!2szw!4v1701234567890!5m2!1sen!2szw',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Samora+Machel+Avenue+Harare+Zimbabwe',
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(SHOWROOM.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="location" style={{ padding: '80px 20px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2
            style={{
              fontSize: '2rem',
              color: '#0f172a',
              marginBottom: '8px',
              fontWeight: 800,
            }}
          >
            📍 Visit Our Showroom
          </h2>
          <p style={{ color: '#64748b', margin: 0 }}>
            Come see our cars in person — we'd love to meet you
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) 1.4fr',
            gap: '32px',
            alignItems: 'stretch',
          }}
          className="location-grid"
        >
          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <div>
              <h3 style={{ margin: '0 0 6px 0', color: '#0f172a', fontSize: '1.2rem' }}>
                {SHOWROOM.name}
              </h3>
              <p style={{ margin: 0, color: '#64748b', fontSize: '0.85rem' }}>
                Your trusted car dealership
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: '#dbeafe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  flexShrink: 0,
                }}
              >
                📍
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  Address
                </p>
                <p style={{ margin: 0, color: '#0f172a', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {SHOWROOM.address}
                </p>
                <button
                  onClick={copyAddress}
                  style={{
                    marginTop: '8px',
                    background: 'none',
                    border: 'none',
                    color: '#3b82f6',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  {copied ? '✓ Copied!' : '📋 Copy address'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: '#d1fae5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  flexShrink: 0,
                }}
              >
                📞
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  Phone
                </p>
                <a
                  href={`tel:${SHOWROOM.phone.replace(/\s/g, '')}`}
                  style={{
                    color: '#0f172a',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  {SHOWROOM.phone}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: '#ede9fe',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  flexShrink: 0,
                }}
              >
                ✉️
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  Email
                </p>
                <a
                  href={`mailto:${SHOWROOM.email}`}
                  style={{
                    color: '#0f172a',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  {SHOWROOM.email}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: '#fef3c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  flexShrink: 0,
                }}
              >
                🕐
              </div>
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    margin: '0 0 4px 0',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  Business Hours
                </p>
                <p style={{ margin: 0, color: '#0f172a', fontSize: '0.85rem', lineHeight: 1.5 }}>
                  {SHOWROOM.hours}
                </p>
              </div>
            </div>

            <a
              href={SHOWROOM.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px 20px',
                background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                color: 'white',
                borderRadius: '10px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.95rem',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                transition: 'transform 0.2s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              🧭 Get Directions
            </a>
          </div>

          <div
            style={{
              background: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              minHeight: '450px',
              position: 'relative',
            }}
          >
            <iframe
              title="Showroom Location"
              src={SHOWROOM.mapEmbed}
              width="100%"
              height="100%"
              style={{
                border: 0,
                minHeight: '450px',
                display: 'block',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .location-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export default LocationSection;