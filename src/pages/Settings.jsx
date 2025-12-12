import React from 'react';
import MFASetup from '../components/auth/MFASetup';
import './Settings.css';

const Settings = () => {
  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Configure your account and system preferences</p>
      </div>
      
      <div className="settings-content">
        <MFASetup />
      </div>
    </div>
  );
};

export default Settings;