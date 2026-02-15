import React from "react";

// Petit ensemble d'icônes SVG réutilisables pour le thème football
export function BallIcon({ size = 18, className = "icon" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="#0b3b66" strokeWidth="1" fill="#fff" />
      <path d="M12 3.5l1.2 3.1 3.4.2-2.6 2.1.9 3.2L12 11.4 8.1 12.1l.9-3.2L6.4 6.8l3.4-.2L12 3.5z" fill="#0b3b66" opacity="0.9" />
    </svg>
  );
}

export function TeamIcon({ size = 16, className = "icon" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 2l7 4v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-4z" fill="#ff6b35" />
      <circle cx="12" cy="11" r="2" fill="#fff" />
    </svg>
  );
}

export function FlagIcon({ size = 16, className = "icon" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M6 3v18" stroke="#0b3b66" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 4c3-1 6-1 9 0v6c-3-1-6-1-9 0V4z" fill="#1e90ff" />
    </svg>
  );
}

export function NumberIcon({ size = 16, className = "icon" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#0b3b66" />
      <text x="12" y="16" textAnchor="middle" fontSize="10" fill="#fff" fontFamily="Arial, Helvetica, sans-serif">#</text>
    </svg>
  );
}

export function AgeIcon({ size = 16, className = "icon" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="9" fill="#ffd166" />
      <path d="M12 7v6l4 2" stroke="#6a4c93" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default null;
