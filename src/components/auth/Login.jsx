import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const { login, requiresMFA, verifyMFA } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [mfaCode, setMfaCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);
      if (result.success && !result.requiresMFA) {
        navigate('/');
      }
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMFAVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await verifyMFA(mfaCode);
      if (result.success) {
        navigate('/');
      }
    } catch (err) {
      setError('Invalid MFA code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'admin@fintech.com',
      password: 'demo123'
    });
  };

  if (requiresMFA) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">🔐</div>
            <h2>Multi-Factor Authentication</h2>
            <p>Enter the 6-digit code from your authenticator app</p>
          </div>

          <form onSubmit={handleMFAVerify} className="login-form">
            <div className="form-group">
              <label>MFA Code</label>
              <input
                type="text"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                placeholder="000000"
                maxLength="6"
                pattern="[0-9]{6}"
                required
                disabled={loading}
                className="mfa-input"
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading || mfaCode.length !== 6}
            >
              {loading ? 'Verifying...' : 'Verify'}
            </button>

            <div className="mfa-help">
              <p>Need help?</p>
              <button type="button" className="btn-link">
                Use backup code
              </button>
              <button type="button" className="btn-link">
                Resend code
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">🚀</div>
          <h2>FinTech Monitor</h2>
          <p>Secure transaction monitoring dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="admin@company.com"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>

          <div className="form-options">
            <label className="checkbox">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-password">
              Forgot password?
            </a>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="demo-login">
            <p>Want to try a demo?</p>
            <button 
              type="button" 
              className="btn btn-outline"
              onClick={handleDemoLogin}
            >
              Use Demo Credentials
            </button>
          </div>

          <div className="login-footer">
            <p>By continuing, you agree to our</p>
            <div className="footer-links">
              <a href="#">Terms of Service</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Security Policy</a>
            </div>
          </div>
        </form>
      </div>

      <div className="login-sidebar">
        <div className="sidebar-content">
          <h3>Secure Access Only</h3>
          <div className="security-features">
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <div>
                <h4>End-to-End Encryption</h4>
                <p>All data is encrypted in transit and at rest</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">📱</div>
              <div>
                <h4>Multi-Factor Authentication</h4>
                <p>Additional security layer required</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">📊</div>
              <div>
                <h4>Compliant Monitoring</h4>
                <p>PCI DSS, GDPR, and PSD2 compliant</p>
              </div>
            </div>
          </div>

          <div className="compliance-badges">
            <div className="badge">PCI DSS</div>
            <div className="badge">GDPR</div>
            <div className="badge">SOC 2</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;