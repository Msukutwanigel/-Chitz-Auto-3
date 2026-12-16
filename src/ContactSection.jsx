import { useState } from 'react';
import toast from 'react-hot-toast';
import './ContactSection.css';

const ADMIN = {
  email: 'msukutwanigel@gmail.com',
};

const ContactSection = () => {
  const [copied, setCopied] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ADMIN.email);
    setCopied('email');
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch(
        'https://invigorating-success-production-16e44b59.up.railway.app/api/contact',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');
      toast.success('Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      toast.error(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>
            Have a question about a vehicle or need help? Send us a message and
            we'll get back to you as soon as possible.
          </p>

          <div className="contact-email">
            <span>{ADMIN.email}</span>
            <button type="button" onClick={handleCopy}>
              {copied === 'email' ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <a
            href={`mailto:${ADMIN.email}?subject=Inquiry%20from%20Chitz%20Auto%20Website`}
            className="contact-mailto-link"
          >
            Or email us directly
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message"
              rows="5"
              required
            />
          </div>

          <button type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;