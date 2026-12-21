import React from 'react';
import { VehicleCategoryId } from '../data/mockData';

export const GoShareLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; stacked?: boolean }> = ({
  size = 'md',
  stacked = false,
}) => {
  const height = stacked
    ? size === 'lg'
      ? 150
      : 110
    : size === 'sm'
    ? 40
    : size === 'lg'
    ? 72
    : 56;

  return (
    <img
      src="/images/goshare-logo.png"
      alt="GoShare — Shared Vehicle Ride Platform"
      style={{
        height,
        width: 'auto',
        display: 'block',
        margin: stacked ? '0 auto' : undefined,
        objectFit: 'contain',
        filter: 'drop-shadow(0 2px 8px rgba(26, 0, 56, 0.3))',
      }}
    />
  );
};

export const VehicleIllustration: React.FC<{
  category: VehicleCategoryId;
  width?: number;
  height?: number;
  onDark?: boolean;
}> = ({ category, width = 76, height = 52, onDark = false }) => {
  const srcMap: Record<VehicleCategoryId, string> = {
    bike: '/images/vehicle-bike.png',
    auto: '/images/vehicle-auto.png',
    car: '/images/vehicle-car.png',
    'mini-truck': '/images/vehicle-truck.png',
  };

  return (
    <img
      src={srcMap[category]}
      alt={category}
      style={{
        width,
        height,
        objectFit: 'contain',
        display: 'block',
        mixBlendMode: onDark ? 'normal' : 'multiply',
        borderRadius: onDark ? 8 : 0,
      }}
    />
  );
};

export const SkylineVehiclesBanner: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        marginTop: compact ? -10 : 0,
      }}
    >
      <img
        src="/images/goshare-hero-bg.png"
        alt="GoShare Hyderabad Skyline and Vehicles"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
        }}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
};

export const AvatarBadge: React.FC<{
  name: string;
  variant?: 'priya' | 'ravi' | 'arjun' | 'neha' | 'suresh' | 'ramesh' | string;
  size?: number;
}> = ({ name, variant = 'priya', size = 46 }) => {
  const avatarMap: Record<string, string> = {
    priya: '/images/avatar-priya.png',
    neha: '/images/avatar-neha.png',
    ravi: '/images/avatar-ravi.png',
    arjun: '/images/avatar-arjun.png',
    suresh: '/images/avatar-ravi.png',
    ramesh: '/images/avatar-arjun.png',
  };

  const src = avatarMap[variant] || avatarMap.priya;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: '#EFEAF7',
        overflow: 'hidden',
        flexShrink: 0,
        border: '2px solid rgba(255,255,255,0.9)',
        boxShadow: '0 2px 8px rgba(35,21,60,0.14)',
      }}
      title={name}
    >
      <img
        src={src}
        alt={name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
};

export const WalletGraphic: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M14 22 L38 8 L46 22 Z" fill="#22C55E" />
    <path d="M24 22 L46 12 L52 24 Z" fill="#65E619" />
    <rect x="8" y="20" width="44" height="32" rx="8" fill="#C4B5FD" stroke="#FFFFFF" strokeWidth="2" />
    <rect x="34" y="30" width="20" height="12" rx="6" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="41" cy="36" r="2.5" fill="#FFFFFF" />
  </svg>
);
