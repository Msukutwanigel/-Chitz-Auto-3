import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { USE_MOCK, API_BASE } from './config';
import { MOCK_ADMIN, MOCK_USER } from './mockData';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSavedPassword, setIsSavedPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('savedCredentials'));
      if (saved && saved.email && saved.password) {
        setEmail(saved.email);
        setPassword(saved.password);
        setRememberMe(true);
        setIsSavedPassword(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const clearSavedPassword = () => {
    localStorage.removeItem('savedCredentials');
    setPassword('');
    setIsSavedPassword(false);
    setRememberMe(false);
    toast.success('Saved password cleared');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (USE_MOCK) {
      const userObj = email.toLowerCase().includes('admin') ? MOCK_ADMIN : MOCK_USER;
      const loggedIn = { ...userObj, email, name: userObj.name };
      localStorage.setItem('loggedInUser', JSON.stringify(loggedIn));
      localStorage.setItem('token', 'mock-token-' + Date.now());

      if (rememberMe) {
        localStorage.setItem('savedCredentials', JSON.stringify({ email, password }));
      } else {
        localStorage.removeItem('savedCredentials');
      }

      toast.success(`Welcome back, ${loggedIn.name}!`);
      navigate(userObj.role === 'admin' ? '/admin' : '/dashboard');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('loggedInUser', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);

        if (rememberMe) {
          localStorage.setItem('savedCredentials', JSON.stringify({ email, password }));
        } else {
          localStorage.removeItem('savedCredentials');
        }

        toast.success(`Welcome back, ${data.user.name}!`);
        if (data.user.role === 'admin') navigate('/admin');
        else navigate('/dashboard');
      } else {
        toast.error(data.message || 'Login failed');
      }
    } catch {
      toast.error('Could not connect to server.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p>Login to your account</p>

        {USE_MOCK && (
          <p style={{ textAlign: 'center', color: '#10b981', fontSize: '0.85rem', marginBottom: '15px' }}>
            Mock mode: use any email. <br />
            Email containing "admin" → admin dashboard. <br />
            Any other email → user dashboard.
          </p>
        )}

        {isSavedPassword && (
          <div
            style={{
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              padding: '10px 14px',
              borderRadius: '8px',
              marginBottom: '16px',
            }}
          >
            <span style={{ fontSize: '0.85rem', color: '#1e40af', fontWeight: 500 }}>
              🔒 Password saved —{' '}
              <button
                onClick={clearSavedPassword}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#dc2626',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  padding: 0,
                  textDecoration: 'underline',
                }}
              >
                Forget it
              </button>
            </span>
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" className="toggle-password-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', marginTop: '-8px', flexWrap: 'wrap', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#334155', cursor: 'pointer', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: '#3b82f6' }}
              />
              Remember my password
            </label>
            <Link to="/forgot-password" style={{ color: '#3b82f6', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="login-submit-btn">Login</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
        <p style={{ textAlign: 'center' }}>
          <Link to="/">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;