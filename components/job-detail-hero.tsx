'use client';

import Link from 'next/link';
import { Share2 } from 'lucide-react';

interface JobDetailHeroProps {
  job: {
    title: string;
    shortDescription: string;
  };
  onShare: () => void;
  shareStatus: boolean;
}

export default function JobDetailHero({ job, onShare, shareStatus }: JobDetailHeroProps) {
  return (
    <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: 'url(/placeholder.svg?height=256&width=1400&query=office workspace team collaboration)' }}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          {job.title}
        </h1>
        {job.shortDescription && (
          <p className="text-white text-center max-w-2xl text-sm md:text-base mb-6">
            {job.shortDescription}
          </p>
        )}
        <div className="flex gap-4">
          <Link
            href="#"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium transition inline-flex items-center gap-2"
          >
            Apply Job
          </Link>
          <button
            onClick={onShare}
            className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded font-medium transition inline-flex items-center gap-2"
          >
            <Share2 size={18} />
            {shareStatus ? 'Copied!' : 'Share Job'}
          </button>
        </div>
      </div>
    </div>
  );
}
