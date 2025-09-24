'use client';

import React from 'react';

interface MasterIconProps {
  size?: number;
  className?: string;
  variant?: 'full' | 'minimal' | 'monochrome';
}

export function MasterIcon({ size = 1024, className = '', variant = 'full' }: MasterIconProps) {
  const iconId = `swipemarket-icon-${Math.random().toString(36).substr(2, 9)}`;

  // Color schemes based on variant
  const colors = {
    full: {
      primary: '#2563eb',
      secondary: '#16a34a',
      accent: '#9333ea',
      background: '#ffffff',
      shadow: 'rgba(37, 99, 235, 0.2)'
    },
    minimal: {
      primary: '#1e40af',
      secondary: '#059669',
      accent: '#7c3aed',
      background: '#f8fafc',
      shadow: 'rgba(30, 64, 175, 0.15)'
    },
    monochrome: {
      primary: '#1f2937',
      secondary: '#374151',
      accent: '#6b7280',
      background: '#ffffff',
      shadow: 'rgba(31, 41, 55, 0.1)'
    }
  };

  const theme = colors[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gradients */}
        <linearGradient id={`${iconId}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: theme.primary, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: theme.secondary, stopOpacity: 1 }} />
        </linearGradient>

        <linearGradient id={`${iconId}-house`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: theme.background, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: theme.background, stopOpacity: 0.9 }} />
        </linearGradient>

        <linearGradient id={`${iconId}-heart`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#dc2626', stopOpacity: 1 }} />
        </linearGradient>

        {/* Drop Shadow Filter */}
        <filter id={`${iconId}-shadow`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor={theme.shadow} />
        </filter>

        {/* Inner Shadow Filter */}
        <filter id={`${iconId}-inner-shadow`}>
          <feOffset dx="0" dy="2" />
          <feGaussianBlur stdDeviation="4" result="offset-blur" />
          <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
          <feFlood floodColor="rgba(0,0,0,0.1)" result="color" />
          <feComposite operator="in" in="color" in2="inverse" result="shadow" />
          <feComposite operator="over" in="shadow" in2="SourceGraphic" />
        </filter>
      </defs>

      {/* Background Circle with Gradient */}
      <circle
        cx="512"
        cy="512"
        r="460"
        fill={`url(#${iconId}-bg)`}
        filter={`url(#${iconId}-shadow)`}
      />

      {/* Main Content Container */}
      <g transform="translate(512, 512)">

        {/* House Icon (Real Estate) */}
        <g transform="translate(-120, -80)">
          {/* House Base */}
          <rect
            x="0"
            y="40"
            width="120"
            height="80"
            rx="8"
            fill={`url(#${iconId}-house)`}
            filter={`url(#${iconId}-inner-shadow)`}
          />

          {/* House Roof */}
          <path
            d="M -20 40 L 60 -20 L 140 40 Z"
            fill={`url(#${iconId}-house)`}
            filter={`url(#${iconId}-inner-shadow)`}
          />

          {/* Door */}
          <rect
            x="35"
            y="80"
            width="24"
            height="40"
            rx="4"
            fill={theme.primary}
          />

          {/* Windows */}
          <rect x="15" y="60" width="16" height="16" rx="2" fill={theme.primary} />
          <rect x="89" y="60" width="16" height="16" rx="2" fill={theme.primary} />

          {/* Chimney */}
          <rect x="85" y="10" width="12" height="30" rx="2" fill={`url(#${iconId}-house)`} />
        </g>

        {/* Car Icon (Vehicles) */}
        <g transform="translate(20, -20)">
          {/* Car Body */}
          <ellipse
            cx="40"
            cy="0"
            rx="50"
            ry="20"
            fill={`url(#${iconId}-house)`}
            filter={`url(#${iconId}-inner-shadow)`}
          />

          {/* Car Top */}
          <path
            d="M 15 -15 Q 20 -25 40 -25 Q 60 -25 65 -15 L 65 5 L 15 5 Z"
            fill={`url(#${iconId}-house)`}
          />

          {/* Wheels */}
          <circle cx="20" cy="15" r="8" fill={theme.primary} />
          <circle cx="60" cy="15" r="8" fill={theme.primary} />

          {/* Windows */}
          <rect x="25" y="-20" width="30" height="15" rx="3" fill={theme.primary} />
        </g>

        {/* Diamond Icon (Valuables) */}
        <g transform="translate(-60, 60)">
          <path
            d="M 0 -25 L 20 -15 L 15 15 L -15 15 L -20 -15 Z"
            fill={`url(#${iconId}-house)`}
            filter={`url(#${iconId}-inner-shadow)`}
          />
          <path
            d="M 0 -25 L 0 15"
            stroke={theme.primary}
            strokeWidth="2"
          />
          <path
            d="M -20 -15 L 20 -15"
            stroke={theme.primary}
            strokeWidth="2"
          />
        </g>

        {/* Heart Icon (Matching/Liking) */}
        <g transform="translate(60, 80)">
          <path
            d="M 0 15 C -15 0, -30 -15, -15 -30 C 0 -15, 15 -30, 30 -15 C 15 0, 0 15, 0 15 Z"
            fill={`url(#${iconId}-heart)`}
            filter={`url(#${iconId}-inner-shadow)`}
          />
        </g>

        {/* Swipe Gesture Indicators */}
        <g transform="translate(0, 160)" opacity="0.7">
          {/* Left Arrow (Swipe Left) */}
          <g transform="translate(-80, 0)">
            <path
              d="M -10 0 L 10 -15 L 10 -5 L 25 -5 L 25 5 L 10 5 L 10 15 Z"
              fill={theme.background}
            />
          </g>

          {/* Right Arrow (Swipe Right) */}
          <g transform="translate(80, 0)">
            <path
              d="M 10 0 L -10 -15 L -10 -5 L -25 -5 L -25 5 L -10 5 L -10 15 Z"
              fill={theme.background}
            />
          </g>

          {/* Center Dots */}
          <circle cx="-20" cy="0" r="3" fill={theme.background} />
          <circle cx="0" cy="0" r="3" fill={theme.background} />
          <circle cx="20" cy="0" r="3" fill={theme.background} />
        </g>

        {/* App Name (for larger icons) */}
        {size >= 256 && (
          <g transform="translate(0, -200)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="48"
              fontFamily="SF Pro Display, -apple-system, BlinkMacSystemFont, Roboto, sans-serif"
              fontWeight="bold"
              fill={theme.background}
            >
              SwipeMarket
            </text>
          </g>
        )}
      </g>

      {/* Highlight/Shine Effect */}
      <defs>
        <linearGradient id={`${iconId}-shine`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'rgba(255,255,255,0.3)', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: 'rgba(255,255,255,0.1)', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'rgba(255,255,255,0)', stopOpacity: 0 }} />
        </linearGradient>
      </defs>

      <circle
        cx="512"
        cy="512"
        r="460"
        fill={`url(#${iconId}-shine)`}
        pointerEvents="none"
      />
    </svg>
  );
}

// Export für verschiedene Größen
export function AppIcon16() { return <MasterIcon size={16} />; }
export function AppIcon32() { return <MasterIcon size={32} />; }
export function AppIcon48() { return <MasterIcon size={48} />; }
export function AppIcon96() { return <MasterIcon size={96} />; }
export function AppIcon192() { return <MasterIcon size={192} />; }
export function AppIcon512() { return <MasterIcon size={512} />; }
export function AppIcon1024() { return <MasterIcon size={1024} />; }

// Icon Preview Component für Testing
export function IconPreview() {
  const sizes = [48, 96, 192, 512];
  const variants: Array<'full' | 'minimal' | 'monochrome'> = ['full', 'minimal', 'monochrome'];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">SwipeMarket App Icons</h1>

      {variants.map(variant => (
        <div key={variant} className="mb-12">
          <h2 className="text-xl font-semibold mb-4 capitalize">{variant} Variant</h2>
          <div className="flex flex-wrap gap-8 items-center">
            {sizes.map(size => (
              <div key={size} className="text-center">
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <MasterIcon size={size} variant={variant} />
                </div>
                <p className="mt-2 text-sm text-gray-600">{size}x{size}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Dark Background Test */}
      <div className="bg-gray-900 p-8 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-white">Dark Background Test</h2>
        <div className="flex flex-wrap gap-8 items-center">
          {sizes.map(size => (
            <div key={size} className="text-center">
              <MasterIcon size={size} variant="full" />
              <p className="mt-2 text-sm text-gray-300">{size}x{size}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
