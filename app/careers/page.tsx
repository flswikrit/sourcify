'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import CareersHero from '@/components/careers-hero';
import JobFilters from '@/components/job-filters';
import JobCard from '@/components/job-card';

interface Job {
  id: string;
  title: string;
  industry: string;
  description: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  experience: string;
  salary: [number, number];
}

const allJobs: Job[] = [
  {
    id: 'pharmacist-1',
    title: 'Pharmacist',
    industry: 'Healthcare',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Sydney, Australia',
    type: 'Full-time',
    experience: 'Fresher',
    salary: [75000, 85000],
  },
  {
    id: 'panelbeater-1',
    title: 'Panelbeater',
    industry: 'Hospitality',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Sydney, Australia',
    type: 'Full-time',
    experience: '6 Months',
    salary: [65000, 75000],
  },
  {
    id: 'painter-1',
    title: 'Painter',
    industry: 'Automotive',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Melbourne, Australia',
    type: 'Full-time',
    experience: '1 Year',
    salary: [60000, 70000],
  },
  {
    id: 'builder-1',
    title: 'Builder',
    industry: 'Construction',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Sydney, Australia',
    type: 'Full-time',
    experience: '3 Years',
    salary: [85000, 100000],
  },
  {
    id: 'pharmacist-2',
    title: 'Pharmacist',
    industry: 'Construction',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Brisbane, Australia',
    type: 'Part-time',
    experience: 'Fresher',
    salary: [50000, 60000],
  },
  {
    id: 'pharmacist-3',
    title: 'Pharmacist',
    industry: 'Construction',
    description: 'Our client is among Australia\'s leading pharmacy groups, known for innovation and progressiveness. Their spacious stores provide customers with an ex...',
    location: 'Perth, Australia',
    type: 'Full-time',
    experience: '5 Years',
    salary: [90000, 110000],
  },
];

export default function CareersPage() {
  const [filters, setFilters] = useState({
    locations: [] as string[],
    industries: [] as string[],
    jobTypes: [] as string[],
    experience: [] as string[],
    keywords: '',
    salary: [0, 100000] as [number, number],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      if (filters.locations.length > 0 && !filters.locations.some(loc => job.location.includes(loc))) {
        return false;
      }
      if (filters.industries.length > 0 && !filters.industries.includes(job.industry)) {
        return false;
      }
      if (filters.jobTypes.length > 0 && !filters.jobTypes.includes(job.type)) {
        return false;
      }
      if (filters.experience.length > 0 && !filters.experience.includes(job.experience)) {
        return false;
      }
      if (filters.keywords && !job.title.toLowerCase().includes(filters.keywords.toLowerCase())) {
        return false;
      }
      if (job.salary[0] < filters.salary[0] || job.salary[1] > filters.salary[1]) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleClearFilters = () => {
    setFilters({
      locations: [],
      industries: [],
      jobTypes: [],
      experience: [],
      keywords: '',
      salary: [0, 100000],
    });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CareersHero />
      
      {/* Job Listings Container: Background #f2f2f2, Padding 64px × 112px, Max Width 1280px, Column Gap 80px */}
      <div 
        className="max-w-7xl mx-auto"
        style={{
          backgroundColor: '#f2f2f2',
          padding: '112px 64px',
        }}
      >
        <div className="flex gap-20">
          {/* Left Sidebar - Filters (288px fixed width) */}
          <div style={{ width: '288px', flexShrink: 0 }}>
            <JobFilters
              filters={filters}
              setFilters={setFilters}
              onClearFilters={handleClearFilters}
              setCurrentPage={setCurrentPage}
              totalJobs={allJobs.length}
              filteredCount={filteredJobs.length}
            />
          </div>

          {/* Right Column - Job Cards Grid: 2 columns, 48px gap, 440px card width */}
          <div className="flex-1">
            <div className="job-cards-grid">
              {paginatedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {paginatedJobs.length === 0 && (
              <div 
                style={{
                  textAlign: 'center',
                  padding: '48px 0',
                }}
              >
                <p 
                  style={{
                    fontSize: '16px',
                    fontFamily: 'Roboto, sans-serif',
                    color: '#666666',
                  }}
                >
                  No jobs found matching your filters.
                </p>
              </div>
            )}

            {/* Pagination: Horizontal flex, center aligned */}
            {totalPages > 1 && (
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '48px',
                }}
              >
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo(0, 0);
                    }}
                    style={{
                      padding: '12px',
                      borderRadius: '4px',
                      fontSize: '16px',
                      fontFamily: 'Roboto, sans-serif',
                      fontWeight: currentPage === page ? 700 : 400,
                      color: currentPage === page ? '#ffffff' : '#000000',
                      backgroundColor: currentPage === page ? '#2e6cbc' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      if (currentPage !== page) {
                        e.currentTarget.style.opacity = '0.7';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1';
                    }}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
