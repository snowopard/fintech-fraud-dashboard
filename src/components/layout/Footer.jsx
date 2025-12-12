 
import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="compliance-badges">
            <div className="badge">
              <div className="badge-icon">🏦</div>
              <span className="badge-text">PCI DSS Compliant</span>
            </div>
            <div className="badge">
              <div className="badge-icon">🔒</div>
              <span className="badge-text">GDPR Compliant</span>
            </div>
            <div className="badge">
              <div className="badge-icon">🇪🇺</div>
              <span className="badge-text">PSD2 Ready</span>
            </div>
          </div>
        </div>

        <div className="footer-center">
          <div className="system-status">
            <div className="status-indicator active"></div>
            <span className="status-text">System Status: Operational</span>
          </div>
          <div className="latency">
            <span className="latency-text">API Latency: 42ms</span>
          </div>
        </div>

        <div className="footer-right">
          <div className="copyright">
            © {currentYear} FinTech Monitor v1.4.2
          </div>
          <div className="links">
            <a href="#" className="link">Privacy Policy</a>
            <a href="#" className="link">Terms of Service</a>
            <a href="#" className="link">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;