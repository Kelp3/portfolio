import React from 'react';

interface NetiumLogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

/**
 * Abstract geometric shield integrated with connected digital defense nodes.
 */
export function NetiumLogo({ className = '', size = 40, animated = true }: NetiumLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="netium-shield-stroke" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="netium-shield-fill" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Outer Protective Shield Frame */}
      <path
        d="M32 5L53 13.5V30.5C53 43.8 44.1 54.4 32 59C19.9 54.4 11 43.8 11 30.5V13.5L32 5Z"
        fill="url(#netium-shield-fill)"
        stroke="url(#netium-shield-stroke)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Inner Architectural Defense Hex */}
      <path
        d="M32 14L44 20.8V33.2C44 40.8 38.9 47.4 32 50.2C25.1 47.4 20 40.8 20 33.2V20.8L32 14Z"
        stroke="#22D3EE"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Network Topology Links forming stylized N / protection core */}
      <path
        d="M24 39V25L40 39V25"
        stroke="#F8FAFC"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crosslink Signals */}
      <path
        d="M24 25L32 20L40 25"
        stroke="#22D3EE"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        className={animated ? 'animate-data-flow' : undefined}
      />

      {/* Connected Cyber Nodes */}
      <circle cx="24" cy="25" r="2.7" fill="#22D3EE" />
      <circle cx="40" cy="25" r="2.7" fill="#3B82F6" />
      <circle cx="24" cy="39" r="2.7" fill="#3B82F6" />
      <circle cx="40" cy="39" r="2.7" fill="#7C3AED" />
      <circle cx="32" cy="32" r="2.3" fill="#F8FAFC" />
    </svg>
  );
}
