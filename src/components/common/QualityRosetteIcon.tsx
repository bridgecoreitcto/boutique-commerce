import React from "react";

export interface QualityRosetteIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

/**
 * Authentic 8-pointed floral craft rosette matching the "PREMIUM QUALITY" icon on the Swarna poster.
 */
export function QualityRosetteIcon({
  size = 32,
  className = "",
  ...props
}: QualityRosetteIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* 4 Cardinal Rounded Petals with inner vein slits */}
      {/* Top Petal */}
      <path
        d="M18 14C15.5 14 14.5 9 18 3C21.5 9 20.5 14 18 14Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom Petal */}
      <path
        d="M18 22C15.5 22 14.5 27 18 33C21.5 27 20.5 22 18 22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left Petal */}
      <path
        d="M14 18C14 15.5 9 14.5 3 18C9 21.5 14 20.5 14 18Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Petal */}
      <path
        d="M22 18C22 15.5 27 14.5 33 18C27 21.5 22 20.5 22 18Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 4 Diagonal Diamond / Spear Points */}
      {/* Top-Right */}
      <path
        d="M21 15L27 9L23 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-Right */}
      <path
        d="M21 21L27 27L23 23"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom-Left */}
      <path
        d="M15 21L9 27L13 23"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top-Left */}
      <path
        d="M15 15L9 9L13 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Center Circle Hub */}
      <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
