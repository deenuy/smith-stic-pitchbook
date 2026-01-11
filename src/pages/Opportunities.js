// src/pages/Opportunities.js
import React, { useState, useMemo } from 'react';
import OpportunityCard from '../components/OpportunityCard';
import opportunities from '../data/opportunities';
import './Opportunities.css';

function Opportunities() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  // Get unique opportunity types
  const types = ['All', ...new Set(opportunities.map(o => o.type))];

  // Filter opportunities
  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(opportunity => {
      const matchesSearch = 
        opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opportunity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opportunity.startup.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = 
        typeFilter === 'All' || opportunity.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [searchQuery, typeFilter]);

  return (
    <div className="opportunities-page">
      {/* Header Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Startup Opportunities</h1>
          <p className="lead">
            Discover collaboration and talent opportunities with Smith startups
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-filter-container">
            {/* Search Bar */}
            <div className="search-bar">
              <svg 
                className="search-icon" 
                width="20" 
                height="20" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
              <input
                type="text"
                placeholder="Search opportunities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Type Filter */}
            <div className="filter-group">
              <div className="filter-dropdown">
                <select 
                  value={typeFilter} 
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="results-count">
            Showing {filteredOpportunities.length} of {opportunities.length} opportunities
          </p>
        </div>
      </section>

      {/* Opportunities List */}
      <section className="content-section">
        <div className="container">
          {filteredOpportunities.length > 0 ? (
            <div className="opportunities-list">
              {filteredOpportunities.map(opportunity => (
                <OpportunityCard key={opportunity.id} opportunity={opportunity} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No opportunities found matching your criteria.</p>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Opportunities;
