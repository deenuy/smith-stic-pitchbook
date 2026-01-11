// src/pages/SubmitStartup.js
import React, { useEffect } from 'react';
import './SubmitStartup.css';

// CONFIGURATION: Update this URL with your actual Microsoft Forms URL
const MICROSOFT_FORM_URL = 'https://forms.cloud.microsoft/Pages/DesignPageV2.aspx?prevorigin=Marketing&origin=NeoPortalPage&subpage=design&id=O8se1rE41UKCxO-yg4uSXM5_ILd3mMZKmnyxxrxPZEZUQTlWSDA0TFlUUFdOWUpFTUNPNEVHS0ZHRy4u&topview=Prefill';

function SubmitStartup() {
  // Auto-redirect immediately
  useEffect(() => {
    window.location.href = MICROSOFT_FORM_URL;
  }, []);

  return (
    <div className="submit-startup-page">
      <div className="redirect-container">
        <div className="spinner"></div>
        <p>Redirecting to submission form...</p>
      </div>
    </div>
  );
}

export default SubmitStartup;
