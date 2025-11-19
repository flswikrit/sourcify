'use client';

import { Dispatch, SetStateAction, useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

interface Filters {
  locations: string[];
  industries: string[];
  jobTypes: string[];
  experience: string[];
  keywords: string;
  salary: [number, number];
}

interface JobFiltersProps {
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  onClearFilters: () => void;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  totalJobs: number;
  filteredCount: number;
}

const locations = ['View All', 'Sydney', 'Melbourne', 'Darwin', 'Perth', 'Brisbane'];
const industries = ['All', 'Construction', 'Hospitality', 'IT', 'Transportation', 'Corporate', 'Healthcare'];
const jobTypes = ['Full-time', 'Part-time', 'Contract'];
const experienceLevels = ['Fresher', '6 Months', '1 Year', '3 Years', '5 Years'];

export default function JobFilters({ 
  filters, 
  setFilters, 
  onClearFilters, 
  setCurrentPage,
  totalJobs,
  filteredCount 
}: JobFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    location: true,
    industry: true,
    jobType: true,
    experience: true,
    keywords: true,
    salary: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleLocationChange = (location: string) => {
    if (location === 'View All') {
      const allLocations = locations.slice(1); // All except "View All"
      const isAllSelected = allLocations.every(loc => filters.locations.includes(loc));
      setFilters((prev) => ({
        ...prev,
        locations: isAllSelected ? [] : allLocations,
      }));
    } else {
      setFilters((prev) => {
        const newLocations = prev.locations.includes(location)
          ? prev.locations.filter((l) => l !== location)
          : [...prev.locations, location];
        // If all locations are selected, we could optionally check "View All"
        return {
          ...prev,
          locations: newLocations,
        };
      });
    }
    setCurrentPage(1);
  };

  const handleIndustryChange = (industry: string) => {
    setFilters((prev) => ({
      ...prev,
      industries: industry === 'All' ? [] : [industry],
    }));
    setCurrentPage(1);
  };

  const handleJobTypeChange = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      jobTypes: prev.jobTypes.includes(type)
        ? prev.jobTypes.filter((t) => t !== type)
        : [...prev.jobTypes, type],
    }));
    setCurrentPage(1);
  };

  const handleExperienceChange = (exp: string) => {
    setFilters((prev) => ({
      ...prev,
      experience: prev.experience.includes(exp)
        ? prev.experience.filter((e) => e !== exp)
        : [...prev.experience, exp],
    }));
    setCurrentPage(1);
  };

  const handleSalaryMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = parseInt(e.target.value);
    setFilters((prev) => ({
      ...prev,
      salary: [newMin, Math.max(newMin, prev.salary[1])],
    }));
    setCurrentPage(1);
  };

  const handleSalaryMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = parseInt(e.target.value);
    setFilters((prev) => ({
      ...prev,
      salary: [Math.min(prev.salary[0], newMax), newMax],
    }));
    setCurrentPage(1);
  };

  return (
    <div 
      className="flex flex-col"
      style={{
        width: '288px',
        gap: '24px',
      }}
    >
      {/* Header Row */}
      <div className="flex justify-between items-center">
        <h3 
          style={{
            fontSize: '24px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 700,
            color: '#000000',
            lineHeight: '1.4',
            margin: 0,
          }}
        >
          Filters
        </h3>
        <button 
          onClick={onClearFilters}
          style={{
            fontSize: '16px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 400,
            color: '#000000',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          Clear all
        </button>
      </div>

      {/* Counter */}
      <p 
        style={{
          fontSize: '14px',
          fontFamily: 'Roboto, sans-serif',
          fontWeight: 400,
          color: '#000000',
          lineHeight: '1.5',
          margin: 0,
        }}
      >
        Showing {filteredCount} of {totalJobs}
      </p>

      {/* Filter Sections */}
      <div 
        className="flex flex-col"
        style={{ gap: '20px' }}
      >
        {/* Location Filter - Checkboxes */}
        <div>
          <button
            onClick={() => toggleSection('location')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Location
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.location ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.location && (
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '8px 0',
              }}
            >
              {locations.map((location) => {
                const allLocations = locations.slice(1);
                const isChecked = location === 'View All' 
                  ? allLocations.every(loc => filters.locations.includes(loc))
                  : filters.locations.includes(location);
                
                return (
                  <label 
                    key={location}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 0',
                      cursor: 'pointer',
                      position: 'relative',
                    }}
                  >
                    <div style={{ position: 'relative', width: '18px', height: '18px' }}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleLocationChange(location)}
                        style={{
                          width: '18px',
                          height: '18px',
                          backgroundColor: isChecked ? '#000000' : '#ffffff',
                          border: '1px solid #000000',
                          borderRadius: '0',
                          cursor: 'pointer',
                          margin: 0,
                          appearance: 'none',
                          position: 'absolute',
                        }}
                      />
                      {isChecked && (
                        <span
                          style={{
                            position: 'absolute',
                            left: '2px',
                            top: '-1px',
                            color: '#ffffff',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            pointerEvents: 'none',
                          }}
                        >
                          ✓
                        </span>
                      )}
                    </div>
                    <span 
                      style={{
                        fontSize: '16px',
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 400,
                        color: '#000000',
                        lineHeight: '1.5',
                      }}
                    >
                      {location}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* Industry Filter - Radio Buttons */}
        <div>
          <button
            onClick={() => toggleSection('industry')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Industry
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.industry ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.industry && (
            <div 
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '8px 0',
              }}
            >
              {industries.map((industry) => {
                const isSelected = industry === 'All' 
                  ? filters.industries.length === 0
                  : filters.industries.includes(industry);
                
                return (
                  <label 
                    key={industry}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '8px 0',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ position: 'relative', width: '18px', height: '18px' }}>
                      <input
                        type="radio"
                        name="industry"
                        checked={isSelected}
                        onChange={() => handleIndustryChange(industry)}
                        style={{
                          width: '18px',
                          height: '18px',
                          backgroundColor: '#ffffff',
                          border: '1px solid #000000',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          margin: 0,
                          appearance: 'none',
                          position: 'absolute',
                        }}
                      />
                      {isSelected && (
                        <div
                          style={{
                            position: 'absolute',
                            left: '5px',
                            top: '5px',
                            width: '8px',
                            height: '8px',
                            backgroundColor: '#000000',
                            borderRadius: '50%',
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </div>
                    <span 
                      style={{
                        fontSize: '16px',
                        fontFamily: 'Roboto, sans-serif',
                        fontWeight: 400,
                        color: '#000000',
                      }}
                    >
                      {industry}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* Job Type Filter - Toggle Buttons */}
        <div>
          <button
            onClick={() => toggleSection('jobType')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Job Type
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.jobType ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.jobType && (
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '8px 0',
              }}
            >
              {jobTypes.map((type) => {
                const isSelected = filters.jobTypes.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => handleJobTypeChange(type)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: '10px',
                      border: isSelected ? 'none' : '1px solid #000000',
                      backgroundColor: isSelected ? '#2e6cbc' : '#f9f9f9',
                      color: isSelected ? '#ffffff' : '#0f1115',
                      fontSize: '16px',
                      fontFamily: 'Roboto, sans-serif',
                      fontWeight: isSelected ? 700 : 400,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Experience Filter - Toggle Buttons */}
        <div>
          <button
            onClick={() => toggleSection('experience')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Experience
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.experience ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.experience && (
            <div 
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '8px 0',
              }}
            >
              {experienceLevels.map((exp) => {
                const isSelected = filters.experience.includes(exp);
                return (
                  <button
                    key={exp}
                    onClick={() => handleExperienceChange(exp)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: '10px',
                      border: isSelected ? 'none' : '1px solid #000000',
                      backgroundColor: isSelected ? '#2e6cbc' : '#f9f9f9',
                      color: isSelected ? '#ffffff' : '#0f1115',
                      fontSize: '16px',
                      fontFamily: 'Roboto, sans-serif',
                      fontWeight: isSelected ? 700 : 400,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {exp}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Keywords Search Input */}
        <div>
          <button
            onClick={() => toggleSection('keywords')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Keywords
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.keywords ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.keywords && (
            <div 
              style={{
                padding: '8px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Search size={24} color="#000000" />
              <input
                type="text"
                placeholder="Entry Keywords"
                value={filters.keywords}
                onChange={(e) => {
                  setFilters((prev) => ({ ...prev, keywords: e.target.value }));
                  setCurrentPage(1);
                }}
                style={{
                  flex: 1,
                  height: '48px',
                  backgroundColor: '#f9f9f9',
                  border: '1px solid #000000',
                  borderRadius: '11px',
                  padding: '16px 24px',
                  fontSize: '16px',
                  fontFamily: 'Roboto, sans-serif',
                  fontWeight: 400,
                  color: '#000000',
                  outline: 'none',
                }}
                className="placeholder:text-gray-700"
              />
            </div>
          )}
        </div>

        {/* Salary Range Slider */}
        <div>
          <button
            onClick={() => toggleSection('salary')}
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 0',
              borderTop: '1px solid #000000',
              borderBottom: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              background: 'none',
              cursor: 'pointer',
            }}
          >
            <h4 
              style={{
                fontSize: '18px',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: 600,
                color: '#000000',
                lineHeight: '1.5',
                margin: 0,
              }}
            >
              Salary
            </h4>
            <ChevronDown 
              size={16}
              style={{
                transform: expandedSections.salary ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s',
                color: '#000000',
              }}
            />
          </button>
          {expandedSections.salary && (
            <div 
              style={{
                padding: '12px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                position: 'relative',
              }}
            >
              {/* Slider Track Container */}
              <div 
                style={{
                  width: '264px',
                  height: '4px',
                  backgroundColor: '#eeeeee',
                  position: 'relative',
                  borderRadius: '2px',
                  marginBottom: '8px',
                }}
              >
                {/* Progress Bar - Black segment between min and max */}
                <div
                  style={{
                    width: `${Math.max(0, ((filters.salary[1] - filters.salary[0]) / 100000) * 264)}px`,
                    height: '4px',
                    backgroundColor: '#000000',
                    position: 'absolute',
                    left: `${(filters.salary[0] / 100000) * 264}px`,
                    top: 0,
                    borderRadius: '2px',
                    zIndex: 1,
                  }}
                />
                {/* Min Handle */}
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    backgroundColor: '#ffffff',
                    border: '2px solid #000000',
                    borderRadius: '50%',
                    position: 'absolute',
                    left: `${Math.max(0, Math.min((filters.salary[0] / 100000) * 264 - 10, 254))}px`,
                    top: '-8px',
                    cursor: 'grab',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    zIndex: 3,
                  }}
                />
                {/* Max Handle */}
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    backgroundColor: '#ffffff',
                    border: '2px solid #000000',
                    borderRadius: '50%',
                    position: 'absolute',
                    left: `${Math.max(0, Math.min((filters.salary[1] / 100000) * 264 - 10, 254))}px`,
                    top: '-8px',
                    cursor: 'grab',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    zIndex: 4,
                  }}
                />
              </div>
              {/* Labels */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span 
                  style={{
                    fontSize: '18px',
                    fontFamily: 'Roboto, sans-serif',
                    fontWeight: 400,
                    color: '#000000',
                  }}
                >
                  {filters.salary[0] === 0 ? '0' : `$${filters.salary[0].toLocaleString()}`}
                </span>
                <span 
                  style={{
                    fontSize: '18px',
                    fontFamily: 'Roboto, sans-serif',
                    fontWeight: 400,
                    color: '#000000',
                  }}
                >
                  ${filters.salary[1].toLocaleString()}
                </span>
              </div>
              {/* Min Range Input - Hidden thumb, only track for interaction */}
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={filters.salary[0]}
                onChange={handleSalaryMinChange}
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: '16px',
                  width: '264px',
                  height: '4px',
                  margin: 0,
                  padding: 0,
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  zIndex: 5,
                  opacity: 0,
                }}
              />
              {/* Max Range Input - Hidden thumb, only track for interaction */}
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={filters.salary[1]}
                onChange={handleSalaryMaxChange}
                style={{
                  position: 'absolute',
                  top: '4px',
                  left: '16px',
                  width: '264px',
                  height: '4px',
                  margin: 0,
                  padding: 0,
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  zIndex: 6,
                  opacity: 0,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Divider */}
      <div 
        style={{
          width: '288px',
          height: '1px',
          backgroundColor: '#000000',
        }}
      />
    </div>
  );
}
