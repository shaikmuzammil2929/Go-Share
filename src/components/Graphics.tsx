import React from 'react';
import { VehicleCategoryId } from '../data/mockData';

export const GoShareLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; stacked?: boolean }> = ({
  size = 'md',
  stacked = false,
}) => {
  const scale = size === 'lg' ? 1.35 : size === 'sm' ? 0.78 : 1;
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: stacked ? 'column' : 'row',
        alignItems: 'center',
        gap: stacked ? 4 : 8 * scale,
        lineHeight: 1,
      }}
    >
      <svg
        width={stacked ? 88 : 42 * scale}
        height={stacked ? 54 : 30 * scale}
        viewBox="0 0 80 54"
        fill="none"
      >
        {/* Curved road */}
        <path
          d="M10 49 C14 33, 30 27, 45 25 C55 23, 62 19, 68 15"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M16 49 C22 36, 36 30, 50 28"
          stroke="#7029C9"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        {/* Green curved path */}
        <path
          d="M28 49 C33 37, 45 31, 60 28"
          stroke="#55F028"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Green Pin */}
        <path
          d="M52 4 C44.2 4 38 10.2 38 18 C38 27.8 52 40 52 40 C52 40 66 27.8 66 18 C66 10.2 59.8 4 52 4 Z"
          fill="#55F028"
          stroke="#329F16"
          strokeWidth="1.5"
        />
        <circle cx="52" cy="17.5" r="5.5" fill="#3B107A" />
      </svg>
      <div style={{ textAlign: stacked ? 'center' : 'left' }}>
        <div
          style={{
            fontSize: (stacked ? 38 : 22) * scale,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.02,
          }}
        >
          <span style={{ color: '#FFFFFF' }}>Go</span>
          <span style={{ color: '#5DF22E' }}>Share</span>
        </div>
        <div
          style={{
            fontSize: (stacked ? 12.5 : 8.8) * scale,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.92)',
            marginTop: 2,
            letterSpacing: '0.01em',
          }}
        >
          Shared Vehicle Ride Platform
        </div>
      </div>
    </div>
  );
};

export const VehicleIllustration: React.FC<{
  category: VehicleCategoryId;
  width?: number;
  height?: number;
}> = ({ category, width = 76, height = 52 }) => {
  if (category === 'bike') {
    return (
      <svg width={width} height={height} viewBox="0 0 96 64" fill="none">
        <ellipse cx="48" cy="57" rx="34" ry="4" fill="rgba(45,19,92,0.12)" />
        {/* Wheels */}
        <circle cx="24" cy="44" r="12" fill="#231F20" />
        <circle cx="24" cy="44" r="6.5" fill="#D4D7DD" />
        <circle cx="24" cy="44" r="2.5" fill="#231F20" />
        <circle cx="72" cy="44" r="12" fill="#231F20" />
        <circle cx="72" cy="44" r="6.5" fill="#D4D7DD" />
        <circle cx="72" cy="44" r="2.5" fill="#231F20" />
        {/* Frame & engine */}
        <path d="M24 44 L42 32 L58 34 L72 44" stroke="#393D47" strokeWidth="4" strokeLinecap="round" />
        <rect x="37" y="34" width="16" height="12" rx="3" fill="#68707E" />
        {/* Tank & seat */}
        <path d="M28 28 Q37 26 44 30 L32 33 Z" fill="#1F242C" />
        <path d="M43 27 Q55 21 63 28 L57 34 L43 32 Z" fill="#E5E7EB" />
        {/* Handlebar & headlight */}
        <path d="M60 22 L66 17 L72 19" stroke="#2D3138" strokeWidth="3" strokeLinecap="round" />
        <path d="M67 22 L75 24 L73 29 L66 28 Z" fill="#374151" />
        <ellipse cx="75" cy="26" rx="2.5" ry="3.5" fill="#FEF08A" />
      </svg>
    );
  }

  if (category === 'auto') {
    return (
      <svg width={width} height={height} viewBox="0 0 96 64" fill="none">
        <ellipse cx="48" cy="57" rx="36" ry="4" fill="rgba(45,19,92,0.14)" />
        {/* Back & front wheels */}
        <circle cx="24" cy="48" r="8.5" fill="#1E2022" />
        <circle cx="24" cy="48" r="4" fill="#CBD5E1" />
        <circle cx="72" cy="49" r="8" fill="#1E2022" />
        <circle cx="72" cy="49" r="3.8" fill="#CBD5E1" />
        {/* Green lower body */}
        <path
          d="M16 32 L54 32 L74 34 Q80 35 80 42 L78 49 L18 49 Q14 48 14 42 Z"
          fill="#0FA938"
        />
        {/* Yellow canopy */}
        <path
          d="M16 32 L20 14 Q24 10 40 10 L62 12 Q67 13 69 20 L71 33 L56 33 L56 16 L36 16 L36 33 Z"
          fill="#FACC15"
        />
        {/* Windshield */}
        <path d="M58 15 L67 16 L69 31 L58 31 Z" fill="#BAE6FD" opacity="0.85" />
        {/* Interior seat */}
        <rect x="21" y="29" width="14" height="5" rx="2" fill="#1F2937" />
        {/* Headlight */}
        <circle cx="78" cy="39" r="3" fill="#FEF08A" />
        {/* Fender */}
        <path d="M64 44 Q72 38 80 44" stroke="#0B7D29" strokeWidth="3" fill="none" />
      </svg>
    );
  }

  if (category === 'car') {
    return (
      <svg width={width} height={height} viewBox="0 0 104 64" fill="none">
        <ellipse cx="52" cy="56" rx="42" ry="4" fill="rgba(45,19,92,0.14)" />
        {/* Car body */}
        <path
          d="M10 38 Q12 31 24 29 L36 17 Q42 13 58 13 L73 16 Q82 22 88 29 L95 33 Q97 38 95 44 L11 44 Q8 42 10 38 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {/* Windows */}
        <path d="M38 18 L55 17 L55 28 L29 28 Z" fill="#334155" />
        <path d="M58 17 L71 19 L81 28 L58 28 Z" fill="#334155" />
        {/* Grille & headlight */}
        <path d="M87 33 L95 34 L94 38 L86 37 Z" fill="#FEF08A" />
        <rect x="10" y="34" width="5" height="4" rx="1" fill="#EF4444" />
        {/* Wheels */}
        <circle cx="27" cy="45" r="9" fill="#1E293B" />
        <circle cx="27" cy="45" r="4.5" fill="#E2E8F0" />
        <circle cx="77" cy="45" r="9" fill="#1E293B" />
        <circle cx="77" cy="45" r="4.5" fill="#E2E8F0" />
      </svg>
    );
  }

  return (
    <svg width={width} height={height} viewBox="0 0 104 64" fill="none">
      <ellipse cx="52" cy="56" rx="42" ry="4" fill="rgba(45,19,92,0.14)" />
      {/* Cargo box */}
      <rect x="10" y="13" width="50" height="30" rx="3" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="26" y1="13" x2="26" y2="43" stroke="#E2E8F0" strokeWidth="1.5" />
      <line x1="43" y1="13" x2="43" y2="43" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Cabin */}
      <path
        d="M62 18 L80 18 Q87 18 90 27 L93 36 L93 44 L62 44 Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      {/* Cabin windshield */}
      <path d="M68 21 L80 21 Q84 21 86 29 L68 29 Z" fill="#334155" />
      {/* Chassis */}
      <rect x="12" y="42" width="79" height="4" rx="1" fill="#334155" />
      {/* Wheels */}
      <circle cx="26" cy="47" r="8" fill="#1E293B" />
      <circle cx="26" cy="47" r="3.8" fill="#CBD5E1" />
      <circle cx="78" cy="47" r="8" fill="#1E293B" />
      <circle cx="78" cy="47" r="3.8" fill="#CBD5E1" />
    </svg>
  );
};

export const SkylineVehiclesBanner: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
      <svg
        viewBox={compact ? '0 0 400 120' : '0 0 400 185'}
        width="100%"
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="skyGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(139,61,240,0)" />
            <stop offset="100%" stopColor="rgba(48,9,102,0.75)" />
          </linearGradient>
        </defs>
        {/* City skyline & Charminar */}
        <g opacity="0.55" fill="#C9A7FF">
          <rect x="15" y={compact ? 38 : 78} width="18" height="45" rx="2" />
          <rect x="38" y={compact ? 30 : 65} width="22" height="58" rx="2" />
          {/* Charminar */}
          <rect x="78" y={compact ? 25 : 54} width="6" height="62" />
          <rect x="128" y={compact ? 25 : 54} width="6" height="62" />
          <rect x="84" y={compact ? 42 : 76} width="44" height="40" />
          <path d="M98 116 L98 92 Q106 82 114 92 L114 116 Z" fill="#4A148C" opacity="0.7" />
          <circle cx="81" cy={compact ? 23 : 51} r="4.5" />
          <circle cx="131" cy={compact ? 23 : 51} r="4.5" />
          {/* City buildings */}
          <rect x="152" y={compact ? 40 : 80} width="28" height="40" rx="2" />
          <rect x="186" y={compact ? 28 : 62} width="24" height="58" rx="2" />
          <rect x="216" y={compact ? 36 : 74} width="32" height="46" rx="2" />
          {/* Buddha statue silhouette */}
          <ellipse cx="348" cy={compact ? 64 : 108} rx="22" ry="6" />
          <rect x="342" y={compact ? 28 : 62} width="12" height="42" rx="6" />
          <circle cx="348" cy={compact ? 23 : 56} r="6" />
        </g>

        {/* Water / Road reflection */}
        <rect x="0" y={compact ? 70 : 114} width="400" height="80" fill="url(#skyGlow)" />

        {/* 4 Vehicles lined up */}
        <g transform={compact ? 'translate(10, 56) scale(0.85)' : 'translate(12, 102) scale(0.92)'}>
          <g transform="translate(0, 12)">
            <VehicleIllustration category="bike" width={78} height={54} />
          </g>
          <g transform="translate(80, 6)">
            <VehicleIllustration category="auto" width={88} height={60} />
          </g>
          <g transform="translate(172, 6)">
            <VehicleIllustration category="car" width={108} height={62} />
          </g>
          <g transform="translate(284, 2)">
            <VehicleIllustration category="mini-truck" width={112} height={66} />
          </g>
        </g>
      </svg>
    </div>
  );
};

export const AvatarBadge: React.FC<{
  name: string;
  variant?: 'priya' | 'ravi' | 'arjun' | 'neha' | 'suresh' | 'ramesh' | string;
  size?: number;
}> = ({ name, variant = 'priya', size = 46 }) => {
  const palette: Record<string, { bg: string; skin: string; hair: string; shirt: string }> = {
    priya: { bg: '#E9D5FF', skin: '#E5B493', hair: '#1F1826', shirt: '#7C3AED' },
    neha: { bg: '#FCE7F3', skin: '#E8B899', hair: '#271C2E', shirt: '#DB2777' },
    ravi: { bg: '#FEF3C7', skin: '#C98A63', hair: '#1C1917', shirt: '#A8A29E' },
    arjun: { bg: '#DBEAFE', skin: '#D49A73', hair: '#1E293B', shirt: '#3B82F6' },
    suresh: { bg: '#DCFCE7', skin: '#C68860', hair: '#1F2937', shirt: '#16A34A' },
    ramesh: { bg: '#F3E8FF', skin: '#BD7E58', hair: '#18181B', shirt: '#6B21A8' },
  };
  const p = palette[variant] || palette.priya;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: p.bg,
        overflow: 'hidden',
        flexShrink: 0,
        border: '2px solid rgba(255,255,255,0.85)',
        boxShadow: '0 2px 8px rgba(35,21,60,0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      title={name}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" fill={p.bg} />
        <path d="M12 64 C14 48, 50 48, 52 64 Z" fill={p.shirt} />
        <circle cx="32" cy="27" r="12" fill={p.skin} />
        <path
          d={
            variant === 'priya' || variant === 'neha'
              ? 'M18 28 C18 14, 46 14, 46 28 L46 42 C43 38, 41 26, 32 24 C23 26, 21 38, 18 42 Z'
              : 'M20 25 C20 14, 44 14, 44 25 C42 20, 22 20, 20 25 Z'
          }
          fill={p.hair}
        />
        <circle cx="27.5" cy="27.5" r="1.5" fill="#1E1B2E" />
        <circle cx="36.5" cy="27.5" r="1.5" fill="#1E1B2E" />
        <path d="M28 33 Q32 36 36 33" stroke="#8C4A3A" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
};

export const WalletGraphic: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M14 22 L38 8 L46 22 Z" fill="#22C55E" />
    <path d="M24 22 L46 12 L52 24 Z" fill="#4ADE80" />
    <rect x="8" y="20" width="44" height="32" rx="8" fill="#C4B5FD" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="34" y="30" width="20" height="12" rx="6" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="41" cy="36" r="2.5" fill="#FFFFFF" />
  </svg>
);
