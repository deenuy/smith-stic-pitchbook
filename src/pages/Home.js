// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Smith Toronto Innovation Center</h1>
          <p className="lead">
            Discover and connect with innovative startups from the Smith School of Business ecosystem
          </p>
          <p className="lead">
            Student-Led AI Innovation & Startup Community
          </p>
          <div className="hero-actions">
            <Link to="/directory" className="btn btn-primary">
              Explore Startups
            </Link>
            <Link to="/submit" className="btn btn-secondary">
              Submit Your Startup
            </Link>
          </div>
        </div>
      </section>

      {/* About STIC */}
      <section className="py-5">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2>About STIC</h2>
              <p className="lead">
                The Smith Toronto Innovation Center (STIC) exists to foster entrepreneurship, 
                innovation, and venture creation among Smith Toronto students, with a focus on 
                applied AI and technology-driven solutions.
              </p>
              <p>
                STIC provides a structured, student-led platform for exploring and validating 
                startup ideas, forming interdisciplinary teams, connecting students to Queen's 
                and Smith entrepreneurship resources, and engaging with industry, alumni, and 
                venture partners.
              </p>
            </div>

            <div className="mission-box">
              <h3>Our Mission</h3>
              <p>
                To develop a new generation of Smith entrepreneurs and innovation leaders by 
                enabling students to move from idea to execution through peer-driven 
                collaboration, industry exposure, and experiential learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Core Values</h2>
          <div className="grid grid-cols-3">
            <div className="value-card card">
              <h3>🚀 Builder Mindset</h3>
              <p>We operate like a startup. We experiment, learn, iterate, and improve continuously.</p>
            </div>
            <div className="value-card card">
              <h3>🤝 Peer-Driven Community</h3>
              <p>Built on trust, collaboration, and mutual support. Learning from one another is central to our success.</p>
            </div>
            <div className="value-card card">
              <h3>🎯 Execution Over Perfection</h3>
              <p>Progress matters more than polish. Ideas move forward through action.</p>
            </div>
            <div className="value-card card">
              <h3>💡 Curiosity & Critical Thinking</h3>
              <p>We challenge assumptions, ask difficult questions, and value thoughtful debate.</p>
            </div>
            <div className="value-card card">
              <h3>🌍 Diversity of Thought</h3>
              <p>Innovation thrives on varied perspectives, industries, and lived experiences.</p>
            </div>
            <div className="value-card card">
              <h3>📊 Data-Driven Decisions</h3>
              <p>We use evidence and metrics to guide our choices and measure our impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container text-center">
          <h2>Ready to Get Started?</h2>
          <p className="lead mb-4">
            Join STIC and be part of the next generation of innovation leaders
          </p>
          <div className="cta-actions">
            <Link to="/directory" className="btn btn-primary">
              Browse Startups
            </Link>
            <Link to="/opportunities" className="btn btn-secondary">
              View Opportunities
            </Link>
            <Link to="/team" className="btn btn-secondary">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
