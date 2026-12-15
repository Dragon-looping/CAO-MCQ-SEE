import React from 'react';

interface ArchitectureWireframeProps {
  tiltX?: number;
  tiltY?: number;
}

/**
 * Restrained geometric processor datapath & pipeline wireframe SVG
 * for the Mixed Practice burgundy feature panel.
 */
export const ArchitectureWireframe: React.FC<ArchitectureWireframeProps> = ({
  tiltX = 0,
  tiltY = 0,
}) => {
  const tx = tiltX * 4;
  const ty = tiltY * 4;

  return (
    <svg
      viewBox="0 0 180 140"
      className="h-32 w-40 text-[#F5F2EA]/35 transition-transform duration-300 ease-out sm:h-36 sm:w-44"
      style={{ transform: `translate3d(${tx}px, ${ty}px, 0)` }}
      fill="none"
      aria-hidden="true"
    >
      {/* System Bus */}
      <line x1="20" y1="70" x2="160" y2="70" stroke="currentColor" strokeWidth="1.4" />
      <line
        x1="20"
        y1="74"
        x2="160"
        y2="74"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="3 3"
        opacity="0.65"
      />

      {/* Vertical Bus Connections */}
      <line x1="46" y1="32" x2="46" y2="70" stroke="currentColor" strokeWidth="1.2" />
      <line x1="90" y1="32" x2="90" y2="70" stroke="currentColor" strokeWidth="1.2" />
      <line x1="134" y1="32" x2="134" y2="70" stroke="currentColor" strokeWidth="1.2" />
      <line x1="64" y1="74" x2="64" y2="108" stroke="currentColor" strokeWidth="1.2" />
      <line x1="116" y1="74" x2="116" y2="108" stroke="currentColor" strokeWidth="1.2" />

      {/* Top Register / Cache / Pipeline Blocks */}
      <rect
        x="30"
        y="16"
        width="32"
        height="18"
        fill="#7F2923"
        stroke="#F5F2EA"
        strokeWidth="1.3"
      />
      <rect
        x="74"
        y="16"
        width="32"
        height="18"
        fill="#7F2923"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="118"
        y="16"
        width="32"
        height="18"
        fill="#7F2923"
        stroke="currentColor"
        strokeWidth="1.2"
      />

      {/* Bottom ALU & Memory Blocks */}
      <rect
        x="44"
        y="104"
        width="40"
        height="20"
        fill="#7F2923"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="96"
        y="104"
        width="40"
        height="20"
        fill="#7F2923"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
};
