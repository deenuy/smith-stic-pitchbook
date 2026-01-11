// src/pages/Directory.js
import React, { useState, useMemo } from 'react';
import StartupCard from '../components/StartupCard';
import startups from '../data/startups';
import './Directory.css';

function Directory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [stageFilter, setStageFilter] = useState('All');

  // Get unique industries and stages
  const industries = ['All', ...new Set(startups.map(s => s.industry))];
  const stages = ['All', ...new Set(startups.map(s => s.stage))];

  // Filter startups based on search and filters
  const filteredStartups = useMemo(() => {
    return startups.filter(startup => {
      const matchesSearch = 
        startup.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        startup.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        startup.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesIndustry = 
        industryFilter === 'All' || startup.industry === industryFilter;

      const matchesStage = 
        stageFilter === 'All' || startup.stage === stageFilter;

      return matchesSearch && matchesIndustry && matchesStage;
    });
  }, [searchQuery, industryFilter, stageFilter]);

  return (
    <div className="directory-page">
      {/* Header Section */}
      <section className="page-hero">
        <div className="container">
          <h1>Smith Startup Directory</h1>
          <p className="lead">
            Discover and connect with innovative startups from the Smith ecosystem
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
                placeholder="Search startups..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="filter-group">
              <div className="filter-dropdown">
                <select 
                  value={industryFilter} 
                  onChange={(e) => setIndustryFilter(e.target.value)}
                >
                  {industries.map(industry => (
                    <option key={industry} value={industry}>{industry}</option>
                  ))}
                </select>
              </div>

              <div className="filter-dropdown">
                <select 
                  value={stageFilter} 
                  onChange={(e) => setStageFilter(e.target.value)}
                >
                  {stages.map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="results-count">
            Showing {filteredStartups.length} of {startups.length} startups
          </p>
        </div>
      </section>

      {/* Startups Grid */}
      <section className="content-section">
        <div className="container">
          {filteredStartups.length > 0 ? (
            <div className="grid grid-cols-3">
              {filteredStartups.map(startup => (
                <StartupCard key={startup.id} startup={startup} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No startups found matching your criteria.</p>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setIndustryFilter('All');
                  setStageFilter('All');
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

export default Directory;
