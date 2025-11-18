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
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div>
            <JobFilters
              filters={filters}
              setFilters={setFilters}
              onClearFilters={handleClearFilters}
              setCurrentPage={setCurrentPage}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {paginatedJobs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No jobs found matching your filters.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo(0, 0);
                    }}
                    className={`w-8 h-8 rounded flex items-center justify-center ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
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
