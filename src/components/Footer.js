// src/components/Footer.js
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Smith Toronto Innovation Center</h3>
            <p>
              Student-led AI Innovation & Startup Community at the Stephen J.R. Smith School of Business, Queen's University
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/directory">Startup Directory</a></li>
              <li><a href="/opportunities">Opportunities</a></li>
              <li><a href="/submit">Submit Startup</a></li>
              <li><a href="/team">Our Team</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:DL-STIC-CoreOps@queensu.ca">DL-STIC-CoreOps@queensu.ca</a></li>
              <li><a href="https://smith.queensu.ca" target="_blank" rel="noopener noreferrer">Smith School Website</a></li>
              <li><a href="https://www.linkedin.com/school/smith-school-of-business/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Smith Toronto Innovation Center. All rights reserved.</p>
          <p className="footer-note">
            Built and maintained by STIC students | <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">Contribute on GitHub</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
