'use client';

import Link from 'next/link';
import { MapPin, Clock } from 'lucide-react';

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

export default function JobCard({ job }: { job: Job }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
          {job.industry}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{job.description}</p>

      <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <MapPin size={16} />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={16} />
          <span>{job.type}</span>
        </div>
      </div>

      <Link
        href={`/careers/${job.id}`}
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium text-sm transition"
      >
        View Details →
      </Link>
    </div>
  );
}
