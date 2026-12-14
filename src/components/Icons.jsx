import React from 'react';

export function LeafIcon({ size = 16, strokeWidth = 1.4, color = 'currentColor', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 4C12 4 6 8.5 5 17c5.5-.3 11.5-2.8 14-13Z" />
      <path d="M4 20c2.5-3.5 6.2-6.8 11-10" />
    </svg>
  );
}

export function ShieldCheckIcon({ size = 16, strokeWidth = 1.4, color = 'currentColor', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3l7 3v5.5c0 4.6-2.9 8.4-7 9.8-4.1-1.4-7-5.2-7-9.8V6l7-3z" />
      <path d="M9.2 12.2l1.9 1.9 3.8-3.8" />
    </svg>
  );
}

export function InfinityIcon({ size = 24, strokeWidth = 1.5, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18.2 16a4 4 0 0 0 0-8c-2.8 0-4.7 2.2-6.2 4-1.5 1.8-3.4 4-6.2 4a4 4 0 0 1 0-8c2.8 0 4.7 2.2 6.2 4 1.5 1.8 3.4 4 6.2 4Z" />
    </svg>
  );
}

export function TricolorWaveIcon({ width = 56, height = 16 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 64 20" fill="none">
      <path d="M4 7.5C15 2 25 12 36 8.5C45 5.5 53 3.5 60 5.5C53 6 45 9 36 11.5C25 14.5 15 5 4 9.5Z" fill="#FF7F11" />
      <path d="M4 10.5C15 5 25 15 36 11.5C45 8.5 53 6.5 60 8.5C53 9 45 12 36 14.5C25 17.5 15 8 4 12.5Z" fill="#FFFFFF" />
      <path d="M4 13.5C15 8 25 18 36 14.5C45 11.5 53 9.5 60 11.5C53 12 45 15 36 17.5C25 20.5 15 11 4 15.5Z" fill="#1F8A38" />
    </svg>
  );
}

export function SearchIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.6-3.6" />
    </svg>
  );
}

export function MicIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <path d="M12 17v4" />
      <path d="M9 21h6" />
    </svg>
  );
}

export function AccountIcon({ size = 21, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M4.5 20c0-3.8 3.4-6 7.5-6s7.5 2.2 7.5 6" />
    </svg>
  );
}

export function HeartIcon({ size = 20, filled = false, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20.4s-7.4-4.7-9.2-9.2C1.5 7.9 3.7 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.7 1.1-1.6 2.8-2.7 4.8-2.7 3.5 0 5.7 3.4 4.4 6.7-1.8 4.5-9.2 9.2-9.2 9.2z" />
    </svg>
  );
}

export function CartBagIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8h12l1 12H5L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function TrackOrderIcon({ size = 21, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3L4.5 7v8L12 19l7.5-4V7L12 3z" />
      <path d="M4.5 7L12 11l7.5-4" />
      <path d="M12 11v8" />
      <circle cx="17.5" cy="17.5" r="3.6" fill="#fbfaf8" stroke={color} strokeWidth="1.3" />
      <path d="M17.5 16v1.6l1 .8" strokeWidth="1.2" />
    </svg>
  );
}

export function MapPinIcon({ size = 16, color = '#1c1e16' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, strokeWidth = 1.5, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15" />
      <path d="M13.5 6.5L19 12l-5.5 5.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, strokeWidth = 1.5, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12H5" />
      <path d="M10.5 6.5L5 12l5.5 5.5" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function ChairOutlineIcon({ size = 19, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 5h8l1.2 7H6.8L8 5z" />
      <path d="M6 12h12v3H6v-3z" />
      <path d="M7.5 15l-1.5 5" />
      <path d="M16.5 15l1.5 5" />
    </svg>
  );
}

export function LayersIcon({ size = 19, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3L3 8l9 5 9-5-9-5z" />
      <path d="M3 12.5l9 5 9-5" />
      <path d="M3 17l9 5 9-5" />
    </svg>
  );
}

export function SofaOutlineIcon({ size = 19, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 11V7.5A1.5 1.5 0 0 1 6.5 6h11A1.5 1.5 0 0 1 19 7.5V11" />
      <path d="M3 11.5A1.5 1.5 0 0 1 4.5 10h1A1.5 1.5 0 0 1 7 11.5V14h10v-2.5A1.5 1.5 0 0 1 18.5 10h1a1.5 1.5 0 0 1 1.5 1.5V17H3v-5.5z" />
      <path d="M5 17v2" />
      <path d="M19 17v2" />
    </svg>
  );
}

export function RosetteIcon({ size = 19, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5l2.2 1.6 2.7-.2 1.2 2.5 2.4 1.3-.4 2.7 1.5 2.2-1.5 2.2.4 2.7-2.4 1.3-1.2 2.5-2.7-.2L12 21.5l-2.2-1.6-2.7.2-1.2-2.5-2.4-1.3.4-2.7L2.4 12l1.5-2.2-.4-2.7 2.4-1.3 1.2-2.5 2.7.2L12 2.5z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function TagIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 3H4v7l9.5 9.5a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8L11 3z" />
      <circle cx="7.5" cy="7.5" r="1.2" fill={color} />
    </svg>
  );
}

export function GiftIcon({ size = 21, color = '#c85f12' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5v7.5h14v-7.5" />
      <path d="M12 8.5V20" />
      <path d="M12 8.5H8.2a2.2 2.2 0 1 1 0-4.4c2.1 0 3.8 4.4 3.8 4.4z" />
      <path d="M12 8.5h3.8a2.2 2.2 0 1 0 0-4.4c-2.1 0-3.8 4.4-3.8 4.4z" />
    </svg>
  );
}

export function RulerPencilIcon({ size = 21, color = '#c85f12' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3l5 5-11 11H5v-5L16 3z" />
      <path d="M4.5 7.5l3-3 12 12-3 3-12-12z" opacity="0.9" />
      <path d="M7.5 10.5l1.2-1.2" />
      <path d="M10.5 13.5l1.2-1.2" />
    </svg>
  );
}

export function TruckIcon({ size = 21, color = '#c85f12' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="6.5" width="12.5" height="9.5" rx="1" />
      <path d="M15 9.5h4l2.5 3.2V16H15V9.5z" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
      <path d="M1 10.5h3.5" />
      <path d="M1 13h2.5" />
    </svg>
  );
}

export function TreeRingsIcon({ size = 22, color = '#343f14' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.25">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="4.9" />
      <circle cx="12" cy="12" r="2.6" />
      <circle cx="12" cy="12" r="0.8" fill={color} />
    </svg>
  );
}

export function CloseIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
