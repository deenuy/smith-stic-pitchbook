// src/pages/LaunchEvent.js
import React from 'react';
import './LaunchEvent.css';

function LaunchEvent() {
  return (
    <div className="launch-event-page">
      {/* Hero Section */}
      <section className="event-hero">
        <div className="container">
          <h1>Launch Mixer Recap</h1>
          <p className="lead">
            Celebrating the launch of STIC Pitchbook - connecting Smith innovators with 
            opportunities and resources
          </p>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-5">
        <div className="container">
          <div className="event-details-card card">
            <h2>Event Overview</h2>
            <p>
              To launch <strong>STIC Pitchbook</strong>, we held a mixer for alumni investors & 
              founders, leading VC firms, Smith entrepreneurs, and students.
            </p>
            
            <div className="event-info">
              <div className="info-item">
                <strong>📅 Date</strong>
                <p>April 3, 2025</p>
              </div>
              <div className="info-item">
                <strong>⏰ Time</strong>
                <p>8:30 PM - 10:30 PM</p>
              </div>
              <div className="info-item">
                <strong>📍 Location</strong>
                <p>Steep Café</p>
              </div>
              <div className="info-item">
                <strong>🎉 Sponsor</strong>
                <p>Xfund</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5">
        <div className="container">
          <h2 className="text-center mb-4">Event Impact</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">125+</span>
              <span className="stat-label">Attendees</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5+</span>
              <span className="stat-label">VC Firms</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25+</span>
              <span className="stat-label">Founders</span>
            </div>
          </div>
        </div>
      </section>

      {/* Event Photos Placeholder */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Event Highlights</h2>
          <div className="image-grid">
            <div className="image-placeholder">
              <p>Event Photo 1</p>
            </div>
            <div className="image-placeholder">
              <p>Event Photo 2</p>
            </div>
            <div className="image-placeholder">
              <p>Event Photo 3</p>
            </div>
          </div>
          <p className="image-note">
            📸 Event photos coming soon! Check back later or follow us on social media for updates.
          </p>
        </div>
      </section>

      {/* Thank You Section */}
      <section className="thank-you-section py-5">
        <div className="container">
          <div className="thank-you-card card">
            <h2>Thank You!</h2>
            <p className="lead">
              A huge thank you to everyone who joined us for the STIC Pitchbook launch event.
            </p>
            <p>
              Your participation and support are instrumental in building a thriving innovation 
              community at Smith School of Business. We look forward to continuing these connections 
              and fostering more opportunities for collaboration.
            </p>
            
            <h3 className="mt-4">Special Thanks To:</h3>
            <ul className="sponsors-list">
              <li>Xfund for sponsoring the event</li>
              <li>All attending VC firms and investors</li>
              <li>Smith alumni entrepreneurs</li>
              <li>Student founders and innovators</li>
              <li>Smith School of Business administration</li>
            </ul>

            <div className="cta-actions mt-4">
              <a href="/directory" className="btn btn-primary">
                View Startup Directory
              </a>
              <a href="/opportunities" className="btn btn-secondary">
                Explore Opportunities
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stay Connected */}
      <section className="stay-connected py-5">
        <div className="container text-center">
          <h2>Stay Connected</h2>
          <p className="lead">
            Don't miss future STIC events and opportunities
          </p>
          <a 
            href="mailto:DL-STIC-CoreOps@queensu.ca?subject=STIC Updates" 
            className="btn btn-primary"
          >
            Get Updates
          </a>
        </div>
      </section>
    </div>
  );
}

export default LaunchEvent;
