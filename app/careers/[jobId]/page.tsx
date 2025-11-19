'use client';

import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import JobDetailHero from '@/components/job-detail-hero';

interface JobDetail {
  id: string;
  title: string;
  department: string;
  shortDescription: string;
  dateOpened: string;
  jobType: string;
  industry: string;
  workExperience: string;
  salary: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
  description: string;
  responsibilities: string[];
  whyChoose: string[];
}

const jobDetails: Record<string, JobDetail> = {
  'pharmacist-1': {
    id: 'pharmacist-1',
    title: 'Pharmacist',
    department: 'Healthcare',
    shortDescription: '',
    dateOpened: '22/09/2025',
    jobType: 'Full-time',
    industry: 'Healthcare',
    workExperience: 'Fresher',
    salary: '75000 - 85000',
    city: 'Sydney',
    province: 'VIC',
    country: 'Australia',
    postalCode: '2000',
    description: 'Unleashing the world\'s potential, one hire at a time.',
    responsibilities: [],
    whyChoose: [],
  },
  'panelbeater-1': {
    id: 'panelbeater-1',
    title: 'Panel Beater',
    department: 'Automotive',
    shortDescription: '',
    dateOpened: '22/09/2025',
    jobType: 'Full-time',
    industry: 'Automotive',
    workExperience: '1 Year',
    salary: '65000 - 75000',
    city: 'Melbourne',
    province: 'VIC',
    country: 'Australia',
    postalCode: '2000',
    description: 'Unleashing the world\'s potential, one hire at a time.\n\nOur Client are seeking experienced Panel Beaters to join our dynamic team. The role involves carrying out a wide range of vehicle body repairs, from minor dents to major structural work, ensuring high-quality standards of finish and safety.',
    responsibilities: [
      'Remove damaged panels, parts, upholstery, and accessories to gain access for repair.',
      'Repair dents by hammering, straightening, filing, grinding, and sanding surfaces.',
      'Replace badly damaged sections with new or second-hand panels.',
      'Cut and join replacement sections using welding equipment.',
      'Fit repaired or replacement panels and refit vehicle hardware such as locks, trims, and accessories.',
      'Fill depressions with plastic filler to achieve smooth finishes.',
      'Operate mechanical and hydraulic equipment to straighten vehicle frames and parts.',
      '(Optional) Assist in constructing/restoring custom-designed, vintage, and specialty vehicles.',
      '(Optional) Carry out spray-painting of repaired vehicles.',
    ],
    whyChoose: [
      'Trade qualification in Automotive Body Repair/Panel Beating (or equivalent experience).',
      'Minimum 1 year relevant experience (3 years for candidates requiring skills assessments for visa sponsorship).',
      'Proficiency in using repair tools, welding, and hydraulic equipment.',
      'Strong attention to detail and commitment to quality workmanship.',
      'Ability to work independently and as part of a team.',
    ],
  },
};

export default function JobDetailPage({ params }: { params: { jobId: string } }) {
  const job = jobDetails[params.jobId] || jobDetails['pharmacist-1'];
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <JobDetailHero job={job} onShare={handleShare} shareStatus={copied} />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-20">
              <h3 className="font-bold text-lg mb-6">Job Information</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-600 font-medium">Date Opened</p>
                  <p className="text-gray-900">{job.dateOpened}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Job Type</p>
                  <p className="text-gray-900">{job.jobType}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Industry</p>
                  <p className="text-gray-900">{job.industry}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Work Experience</p>
                  <p className="text-gray-900">{job.workExperience}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Salary</p>
                  <p className="text-gray-900">${job.salary}</p>
                </div>
              </div>

              <hr className="my-6" />

              <h3 className="font-bold text-lg mb-6">Location Information</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-600 font-medium">Location</p>
                  <p className="text-gray-900">{job.province}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* About Us */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">About Us</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {job.description.split('\n\n')[0]}
              </p>
            </section>

            <hr />

            {/* Job Description */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Job Description</h2>
              <div className="flex gap-8">
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {job.description.split('\n\n').slice(1).join('\n\n')}
                  </p>
                </div>
                <div className="hidden md:block flex-1">
                  <img
                    src="/professional-person-working-at-desk-with-headphone.jpg"
                    alt="Professional at work"
                    className="w-full rounded-lg"
                  />
                </div>
              </div>
            </section>

            <hr />

            {/* Key Responsibilities */}
            {job.responsibilities.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Key Responsibilities</h2>
                <div className="space-y-3">
                  {job.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex gap-3">
                      <span className="text-blue-600 font-bold mt-1">•</span>
                      <p className="text-gray-700">{resp}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {job.responsibilities.length > 0 && <hr />}

            {/* Requirements */}
            {job.whyChoose.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Requirements</h2>
                <div className="flex gap-8 flex-col-reverse md:flex-row">
                  <div className="flex-1">
                    <img
                      src="/professional-person-working-at-desk-with-headphone.jpg"
                      alt="Professional at work"
                      className="w-full rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="space-y-3">
                      {job.whyChoose.map((reason, idx) => (
                        <div key={idx} className="flex gap-3">
                          <span className="text-blue-600 font-bold mt-1">•</span>
                          <p className="text-gray-700">{reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
