// src/components/StartupCard.js
import React from 'react';
import './StartupCard.css';

function StartupCard({ startup }) {
  return (
    <div className="startup-card card">
      <h3>{startup.name}</h3>
      <p className="startup-description">{startup.description}</p>

      <div className="startup-footer">
        <div className="startup-tags">
          <span className="tag tag-blue">{startup.industry}</span>
          <span className="tag tag-gray">Launched: {startup.stage}</span>
        </div>

        {startup.affiliation && (
          <div className="startup-affiliation">
            <span>👥 {startup.affiliation}</span>
          </div>
        )}

        {startup.website && (
          <a href={startup.website} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Visit Website ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default StartupCard;
