'use client';

import Link from 'next/link';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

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
    <div 
      style={{
        width: '440px',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      {/* Job Title Section */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '16px',
        }}
      >
        <h3 
          style={{
            fontSize: '24px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 700,
            color: '#000000',
            lineHeight: '1.4',
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            flex: 1,
          }}
        >
          {job.title}
        </h3>
        <span 
          style={{
            backgroundColor: '#eeeeee',
            borderRadius: '2px',
            padding: '8px 4px',
            fontSize: '14px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 600,
            color: '#000000',
            lineHeight: '1.5',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {job.industry}
        </span>
      </div>

      {/* Job Content */}
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <p 
          style={{
            fontSize: '16px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 400,
            color: '#000000',
            lineHeight: '1.5',
            margin: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {job.description}
        </p>

        {/* Divider */}
        <div 
          style={{
            width: '100%',
            height: '1px',
            backgroundColor: '#000000',
          }}
        />
      </div>

      {/* Info Section (Location + Time) */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <MapPin size={24} color="#000000" />
          <span 
            style={{
              fontSize: '18px',
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 400,
              color: '#000000',
              lineHeight: '1.5',
            }}
          >
            {job.location}
          </span>
        </div>
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Clock size={24} color="#000000" />
          <span 
            style={{
              fontSize: '18px',
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 400,
              color: '#000000',
              lineHeight: '1.5',
            }}
          >
            {job.type}
          </span>
        </div>
      </div>

      {/* View Details Button */}
      <Link
        href={`/careers/${job.id}`}
        style={{
          backgroundColor: '#2e6cbc',
          borderRadius: '10px',
          padding: '12px 24px',
          width: '100%',
          height: '48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          textDecoration: 'none',
          transition: 'opacity 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.9';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1';
        }}
      >
        <span 
          style={{
            fontSize: '16px',
            fontFamily: 'Roboto, sans-serif',
            fontWeight: 700,
            color: '#f9f9f9',
          }}
        >
          View Details
        </span>
        <ArrowRight size={24} color="#f9f9f9" />
      </Link>
    </div>
  );
}
