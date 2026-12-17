import React, { useState } from 'react';
import { EventCategory } from '../types/events';

interface EventImageProps {
  imageUrl?: string;
  alt: string;
  category: EventCategory;
  className?: string;
}

export const EventImage: React.FC<EventImageProps> = ({
  imageUrl,
  alt,
  category,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0F19] ${className}`}
      aria-label={alt}
    >
      <svg
        viewBox="0 0 400 260"
        className="h-full w-full opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${category}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148, 163, 184, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#grid-${category})`} />
        <line
          x1="200"
          y1="16"
          x2="200"
          y2="244"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeDasharray="3 4"
        />
        <line
          x1="24"
          y1="130"
          x2="376"
          y2="130"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeDasharray="3 4"
        />
        <circle
          cx="200"
          cy="130"
          r="84"
          stroke="rgba(245, 158, 11, 0.25)"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="130"
          r="52"
          stroke="rgba(6, 182, 212, 0.3)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="200"
          cy="130"
          rx="126"
          ry="44"
          transform="rotate(-14 200 130)"
          stroke="rgba(245, 158, 11, 0.45)"
          strokeWidth="1.25"
        />
        <circle cx="200" cy="130" r="8" fill="#F59E0B" />
        <circle cx="298" cy="103" r="4" fill="#06B6D4" />
        <circle cx="118" cy="166" r="3" fill="#E2E8F0" />
      </svg>
    </div>
  );
};
