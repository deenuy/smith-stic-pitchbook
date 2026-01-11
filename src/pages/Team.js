// src/pages/Team.js
import React from 'react';
import TeamMemberCard from '../components/TeamMemberCard';
import team from '../data/team';
import './Team.css';

function Team() {
  return (
    <div className="team-page">
      {/* Header Section */}
      <section className="section-header">
        <div className="container">
          <h1>Our Team</h1>
          <p className="lead">
            A dedicated group of Smith students working to connect the university's entrepreneurs 
            with the resources they need to succeed
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-5">
        <div className="container">
          <div className="grid grid-cols-4">
            {team.map(member => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team */}
      <section className="join-team-section py-5">
        <div className="container">
          <div className="join-team-card card">
            <h2>Join the STIC Core Board</h2>
            <p className="lead">
              We're always looking for motivated students to help shape innovation at Smith Toronto
            </p>
            <p>
              STIC Core Board roles are hands-on leadership positions ideal for students who want 
              to learn by doing and contribute meaningfully to the Smith and Queen's entrepreneurship ecosystem.
            </p>
            
            <div className="roles-grid">
              <div className="role-item">
                <h4>📊 Analysts</h4>
                <p>Assess startup ideas, drive bake & build bi-weekly cadence, accelerate ideas to products</p>
              </div>
              <div className="role-item">
                <h4>🎯 Operations Lead</h4>
                <p>Own day-to-day execution, coordinate meetings and events</p>
              </div>
              <div className="role-item">
                <h4>💬 Communications Lead</h4>
                <p>Shape STIC's voice, manage social media and storytelling</p>
              </div>
              <div className="role-item">
                <h4>🤝 Partnerships Lead</h4>
                <p>Build connections with alumni, founders, and industry</p>
              </div>
              <div className="role-item">
                <h4>💻 Tech Lead</h4>
                <p>Support technical feasibility and prototyping</p>
              </div>
              <div className="role-item">
                <h4>📈 Business/Strategy Lead</h4>
                <p>Support idea validation and go-to-market thinking</p>
              </div>
            </div>

            <div className="cta-actions mt-4">
              <a 
                href="mailto:DL-STIC-CoreOps@queensu.ca?subject=STIC Core Board Interest" 
                className="btn btn-primary"
              >
                Express Interest
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Team;
