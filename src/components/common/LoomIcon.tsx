import React from "react";

export interface LoomIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

/**
 * Authentic traditional pitloom / handloom icon matching the "TRADITIONAL WEAVES" icon on the Swarna poster.
 */
export function LoomIcon({ size = 32, className = "", ...props }: LoomIconProps) {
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
      {/* Top Horizontal Beam with notched ends */}
      <path
        d="M4 8H32M4 11H32"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Bottom Horizontal Beam with notched ends */}
      <path
        d="M4 27H32M4 30H32"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Left Vertical Post */}
      <path
        d="M9 4V34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Right Vertical Post */}
      <path
        d="M27 4V34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Vertical Warp Threads */}
      <path
        d="M13 11V27M17 11V27M21 11V27M25 11V27"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Central Weaver Shuttle / Reed Crossbar */}
      <path
        d="M7 19H29"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Center Shuttle Notch Point */}
      <circle cx="18" cy="19" r="1.5" fill="currentColor" />
    </svg>
  );
}
