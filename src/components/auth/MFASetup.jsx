import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode.react';
import { useAuth } from '../../context/AuthContext';
import './MFASetup.css';

const MFASetup = () => {
  const { setupMFA } = useAuth();
  const [step, setStep] = useState(1);
  const [mfaSecret, setMfaSecret] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    generateMFA();
  }, []);

  const generateMFA = async () => {
    try {
      const result = await setupMFA();
      if (result.success) {
        setMfaSecret(result.secret);
      }
    } catch (err) {
      setError('Failed to generate MFA setup. Please try again.');
    }
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(mfaSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateBackupCodes = () => {
    const codes = [];
    for (let i = 0; i < 10; i++) {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      codes.push(code);
    }
    setBackupCodes(codes);
  };

  const handleVerify = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      setStep(3);
      generateBackupCodes();
    }, 1000);
  };

  const handleDownloadBackupCodes = () => {
    const codesText = backupCodes.join('\n');
    const blob = new Blob([codesText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mfa-backup-codes.txt';
    a.click();
  };

  const handleCopyBackupCodes = () => {
    const codesText = backupCodes.join('\n');
    navigator.clipboard.writeText(codesText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleComplete = () => {
    window.location.reload(); // Reload to trigger MFA verification
  };

  return (
    <div className="mfa-setup">
      <div className="setup-header">
        <h2>Multi-Factor Authentication Setup</h2>
        <p>Add an extra layer of security to your account</p>
      </div>

      <div className="setup-progress">
        <div className="progress-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Scan QR Code</div>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Verify Code</div>
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Backup Codes</div>
          </div>
        </div>
      </div>

      <div className="setup-content">
        {step === 1 && (
          <div className="setup-step">
            <div className="step-header">
              <h3>Step 1: Set up authenticator app</h3>
              <p>Scan the QR code with your authenticator app</p>
            </div>

            <div className="qr-container">
              <div className="qr-code">
                <QRCode 
                  value={`otpauth://totp/FinTechMonitor:admin?secret=${mfaSecret}&issuer=FinTechMonitor`}
                  size={200}
                />
              </div>
              
              <div className="qr-instructions">
                <h4>Instructions:</h4>
                <ol>
                  <li>Install an authenticator app like Google Authenticator, Authy, or Microsoft Authenticator</li>
                  <li>Open the app and tap "Add account"</li>
                  <li>Scan the QR code with your phone's camera</li>
                  <li>Or enter this secret key manually:</li>
                </ol>
                
                <div className="secret-key">
                  <code>{mfaSecret}</code>
                  <button 
                    className="copy-btn"
                    onClick={handleCopySecret}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            <div className="step-actions">
              <button 
                className="btn btn-primary"
                onClick={() => setStep(2)}
              >
                I've scanned the QR code
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="setup-step">
            <div className="step-header">
              <h3>Step 2: Verify setup</h3>
              <p>Enter the 6-digit code from your authenticator app</p>
            </div>

            <div className="verification-form">
              <div className="form-group">
                <label>Verification Code</label>
                <input
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder="000000"
                  maxLength="6"
                  pattern="[0-9]{6}"
                  className="verification-input"
                />
                <div className="input-hint">
                  Enter the 6-digit code displayed in your authenticator app
                </div>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="verification-actions">
                <button 
                  className="btn btn-outline"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleVerify}
                  disabled={loading || verificationCode.length !== 6}
                >
                  {loading ? 'Verifying...' : 'Verify'}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="setup-step">
            <div className="step-header">
              <h3>Step 3: Save backup codes</h3>
              <p>Keep these backup codes in a safe place</p>
            </div>

            <div className="backup-codes">
              <div className="codes-warning">
                <div className="warning-icon">⚠️</div>
                <div className="warning-content">
                  <h4>Important!</h4>
                  <p>These codes can be used to access your account if you lose your authenticator app. Save them in a secure location.</p>
                  <p><strong>Each code can only be used once.</strong></p>
                </div>
              </div>

              <div className="codes-grid">
                {backupCodes.map((code, index) => (
                  <div key={index} className="code-item">
                    <span className="code-number">{index + 1}.</span>
                    <span className="code-value">{code}</span>
                    <span className="code-status">unused</span>
                  </div>
                ))}
              </div>

              <div className="codes-actions">
                <button 
                  className="btn btn-outline"
                  onClick={handleCopyBackupCodes}
                >
                  {copied ? 'Copied!' : 'Copy Codes'}
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleDownloadBackupCodes}
                >
                  Download Codes
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleComplete}
                >
                  Complete Setup
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MFASetup;