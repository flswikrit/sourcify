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
    shortDescription: 'Work closely with the managing pharmacist and benefit from the support of our experienced pharmacy team. Assist in developing our offer of health services and programs.',
    dateOpened: '22/09/2025',
    jobType: 'Full-time',
    industry: 'Automotive',
    workExperience: '9844600005858',
    salary: '75000 - 85000',
    city: 'Australia',
    province: 'New South Wales',
    country: 'Australia',
    postalCode: '2000',
    description: 'Our Labour Market Testing Services provides comprehensive talent solutions across Australia. We work with leading employers to identify, assess, and place qualified professionals.',
    responsibilities: [
      'Customised LMT Strategies: Tailored testing plans designed to align with your specific recruitment needs and industry requirements.',
      'Market Analysis: In-depth analysis of the local labour market to identify qualified candidates and assess talent availability.',
      'Regulatory Compliance: Ensuring that all testing procedures comply with relevant employment laws and immigration requirements.',
      'Reporting and Documentation: Providing detailed reports and documentation to support your LMT process and demonstrate compliance.',
    ],
    whyChoose: [
      'Customised LMT Strategies: Tailored testing plans designed to align with your specific recruitment needs and industry requirements.',
      'Market Analysis: In-depth analysis of the local labour market to identify qualified candidates and assess talent availability.',
      'Regulatory Compliance: Ensuring that all testing procedures comply with relevant employment laws and immigration requirements.',
      'Reporting and Documentation: Providing detailed reports and documentation to support your LMT process and demonstrate compliance.',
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
                  <p className="text-gray-600 font-medium">City</p>
                  <p className="text-gray-900">{job.city}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Province</p>
                  <p className="text-gray-900">{job.province}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Country</p>
                  <p className="text-gray-900">{job.country}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Postal Code</p>
                  <p className="text-gray-900">{job.postalCode}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Job Description */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our {job.department} Services</h2>
              <div className="flex gap-8">
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>
                  <div className="space-y-3">
                    {job.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex gap-3">
                        <span className="text-blue-600 font-bold mt-1">•</span>
                        <p className="text-gray-700">{resp}</p>
                      </div>
                    ))}
                  </div>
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

            {/* Why Choose Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Why Choose {job.department}?</h2>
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
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
