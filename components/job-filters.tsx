'use client';

import { Dispatch, SetStateAction } from 'react';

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
}

const locations = ['All', 'Sydney', 'Melbourne', 'Brisbane', 'Perth'];
const industries = ['All', 'Construction', 'Hospitality', 'IT', 'Transportation', 'Corporate', 'Healthcare'];
const experienceLevels = ['Fresher', '6 Months', '1 Year', '3 Years', '5 Years'];

export default function JobFilters({ filters, setFilters, onClearFilters, setCurrentPage }: JobFiltersProps) {
  const handleLocationChange = (location: string) => {
    setFilters((prev) => ({
      ...prev,
      locations: prev.locations.includes(location)
        ? prev.locations.filter((l) => l !== location)
        : [...prev.locations, location],
    }));
    setCurrentPage(1);
  };

  const handleIndustryChange = (industry: string) => {
    setFilters((prev) => ({
      ...prev,
      industries: prev.industries.includes(industry)
        ? prev.industries.filter((i) => i !== industry)
        : [industry],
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

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({
      ...prev,
      salary: [prev.salary[0], parseInt(e.target.value)],
    }));
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg">Filters</h3>
        <button onClick={onClearFilters} className="text-blue-600 text-sm hover:underline">
          Clear all
        </button>
      </div>

      {/* Location Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Location</h4>
        <div className="space-y-2">
          {locations.map((location) => (
            <label key={location} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.locations.includes(location)}
                onChange={() => handleLocationChange(location)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-600">{location}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Industry Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Industry</h4>
        <div className="space-y-2">
          {industries.map((industry) => (
            <label key={industry} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="industry"
                checked={filters.industries.includes(industry)}
                onChange={() => handleIndustryChange(industry)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-600">{industry}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Job Type Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Job Type</h4>
        <div className="flex gap-2 flex-wrap">
          {['Full-time', 'Part-time', 'Contract'].map((type) => (
            <button
              key={type}
              onClick={() => handleJobTypeChange(type)}
              className={`px-3 py-1 rounded text-sm font-medium transition ${
                filters.jobTypes.includes(type)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Experience</h4>
        <div className="flex gap-2 flex-wrap">
          {experienceLevels.map((exp) => (
            <button
              key={exp}
              onClick={() => handleExperienceChange(exp)}
              className={`px-3 py-1 rounded text-sm font-medium transition ${
                filters.experience.includes(exp)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </div>

      {/* Keywords Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Keywords</h4>
        <input
          type="text"
          placeholder="Enter keywords"
          value={filters.keywords}
          onChange={(e) => {
            setFilters((prev) => ({ ...prev, keywords: e.target.value }));
            setCurrentPage(1);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Salary Filter */}
      <div>
        <h4 className="font-semibold mb-3 text-gray-700">Salary</h4>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-600">$0</span>
          <span className="text-sm font-semibold text-gray-700">${filters.salary[1]},000</span>
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          step="5000"
          value={filters.salary[1]}
          onChange={handleSalaryChange}
          className="w-full"
        />
      </div>
    </div>
  );
}
