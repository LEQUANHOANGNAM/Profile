import React, { useId } from 'react';

/**
 * Custom geometric isometric prism brand mark (mirrors public/favicon.svg).
 * Designed with clean architectural facets so it stays razor-sharp at any size.
 */
export default function BrandMark({ className = 'h-9 w-9', withFrame = true }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `bm-bg-${uid}`;
  const borderId = `bm-border-${uid}`;
  const topId = `bm-top-${uid}`;
  const leftId = `bm-left-${uid}`;
  const rightTopId = `bm-rt-${uid}`;
  const rightBottomId = `bm-rb-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#111C38" />
          <stop offset="55%" stopColor="#080F22" />
          <stop offset="100%" stopColor="#040712" />
        </linearGradient>
        <linearGradient id={borderId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#6366F1" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={topId} x1="16" y1="13" x2="48" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="55%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={leftId} x1="15" y1="25" x2="31" y2="51" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={rightTopId} x1="34" y1="25" x2="50" y2="41" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id={rightBottomId} x1="34" y1="35" x2="50" y2="51" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {withFrame && (
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="16"
          fill={`url(#${bgId})`}
          stroke={`url(#${borderId})`}
          strokeWidth="2"
        />
      )}

      {/* Top Diamond Plane */}
      <path d="M32 12.5L48.5 22L32 31.5L15.5 22L32 12.5Z" fill={`url(#${topId})`} />
      {/* Left Foundation Pillar */}
      <path d="M14.5 24.8L30.5 34V51.5L14.5 42.3V24.8Z" fill={`url(#${leftId})`} />
      {/* Right Upper Modular Layer */}
      <path d="M33.5 34L49.5 24.8V32L33.5 41.2V34Z" fill={`url(#${rightTopId})`} />
      {/* Right Lower Modular Layer */}
      <path d="M33.5 44.3L49.5 35.1V42.3L33.5 51.5V44.3Z" fill={`url(#${rightBottomId})`} />
    </svg>
  );
}
