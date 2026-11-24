import React from 'react';

export function MciIcon({ name, size = 18, color = 'currentColor', style = {} }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    style: { flexShrink: 0, display: 'inline-block', verticalAlign: 'middle', ...style },
    xmlns: 'http://www.w3.org/2000/svg',
  };

  switch (name) {
    case 'view-grid':
      return (
        <svg {...commonProps} fill={color}>
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
          <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
      );

    case 'truck-delivery-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h11v9H3z" />
          <path d="M14 9h4l3 3v3h-7V9z" />
          <circle cx="7.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="17.5" r="2" />
        </svg>
      );

    case 'office-building-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" />
        </svg>
      );

    case 'alert-triangle-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );

    case 'check-circle-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.5l2.3 2.3 4.7-5" />
        </svg>
      );

    case 'block-helper':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <line x1="5.7" y1="5.7" x2="18.3" y2="18.3" />
        </svg>
      );

    case 'card-account-details-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="8.5" cy="11" r="2" />
          <path d="M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2" />
          <line x1="14" y1="9.5" x2="18.5" y2="9.5" />
          <line x1="14" y1="13" x2="17.5" y2="13" />
        </svg>
      );

    case 'card-account-details':
      return (
        <svg {...commonProps} fill={color}>
          <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4.5 4.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM5 16.5h7c-.4-1.6-1.8-2.6-3.5-2.6S5.4 14.9 5 16.5zm9-6.5v1.6h5V10h-5zm0 3.4V15h4v-1.6h-4z" />
        </svg>
      );

    case 'car-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" />
          <rect x="3" y="11" width="18" height="6" rx="2" />
          <line x1="6" y1="17" x2="6" y2="19" />
          <line x1="18" y1="17" x2="18" y2="19" />
          <circle cx="7.5" cy="14" r="1" fill={color} />
          <circle cx="16.5" cy="14" r="1" fill={color} />
        </svg>
      );

    case 'shield-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" />
        </svg>
      );

    case 'shield-check-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );

    case 'file-document-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6z" />
          <polyline points="14 3 14 9 20 9" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      );

    case 'account-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 19.5c1.5-3 4-4.5 7-4.5s5.5 1.5 7 4.5" />
        </svg>
      );

    case 'lock-outline':
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps} stroke={color} strokeWidth="1.8">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
