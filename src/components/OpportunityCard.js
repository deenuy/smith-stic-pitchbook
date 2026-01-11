// src/components/OpportunityCard.js
import React from 'react';
import './OpportunityCard.css';

function OpportunityCard({ opportunity }) {
  return (
    <div className="opportunity-card card">
      <div className="opportunity-header">
        <div>
          <h3>{opportunity.startup}</h3>
          <span className="opportunity-posted">📅 Posted: {opportunity.postedDate}</span>
        </div>
        <span className="tag tag-green">{opportunity.type}</span>
      </div>

      <h4 className="opportunity-title">{opportunity.title}</h4>
      
      <p className="opportunity-description">{opportunity.description}</p>

      {(opportunity.location || opportunity.timeCommitment || opportunity.compensation) && (
        <div className="opportunity-meta">
          {opportunity.location && <span>📍 {opportunity.location}</span>}
          {opportunity.timeCommitment && <span>⏰ {opportunity.timeCommitment}</span>}
          {opportunity.compensation && <span>💰 {opportunity.compensation}</span>}
        </div>
      )}

      <div className="opportunity-footer">
        <div className="opportunity-tags">
          {opportunity.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="tag tag-blue">{tag}</span>
          ))}
        </div>
        <a href="#apply" className="link-arrow">View in Directory ↗</a>
      </div>
    </div>
  );
}

export default OpportunityCard;
