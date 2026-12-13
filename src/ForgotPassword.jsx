import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {!submitted ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '2.5rem' }}>🔐</span>
            </div>
            <h2 style={{ textAlign: 'center' }}>Forgot Password?</h2>
            <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>
              Enter your email address and we'll send you a link to reset your password.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="login-submit-btn"
                disabled={loading}
                style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
              >
                {loading ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
              Remember your password? <Link to="/login">Back to Login</Link>
            </p>
            <p style={{ textAlign: 'center', fontSize: '0.9rem' }}>
              <Link to="/">← Back to Home</Link>
            </p>
          </>
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '3rem' }}>📧</span>
            </div>
            <h2 style={{ textAlign: 'center' }}>Check Your Email</h2>
            <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>
              If an account exists with <strong>{email}</strong>, we've sent a password reset link.
            </p>
            <p
              style={{
                textAlign: 'center',
                color: '#64748b',
                fontSize: '0.85rem',
                marginBottom: '24px',
                background: '#f8fafc',
                padding: '12px',
                borderRadius: '8px',
              }}
            >
              💡 Didn't receive it? Check your spam folder or{' '}
              <button
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#3b82f6',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                  textDecoration: 'underline',
                }}
              >
                try again
              </button>
              .
            </p>

            <Link
              to="/login"
              className="login-submit-btn"
              style={{
                display: 'block',
                textAlign: 'center',
                textDecoration: 'none',
                boxSizing: 'border-box',
              }}
            >
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;