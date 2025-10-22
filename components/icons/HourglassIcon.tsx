
import React from 'react';

const HourglassIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className || "w-6 h-6"}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 016.38 5.84h-4.82m-8.12-3.32a6 6 0 00-5.84-7.38v4.82m5.84 2.56a6 6 0 00-6.38-5.84h4.82m8.12 3.32l-4.48-4.48m0 0l-4.48 4.48m4.48-4.48l4.48 4.48m-4.48-4.48L5.637 5.637m9.924 9.924l-4.48 4.48m0 0l-4.48-4.48m4.48 4.48l4.48-4.48"
    />
  </svg>
);

export default HourglassIcon;
