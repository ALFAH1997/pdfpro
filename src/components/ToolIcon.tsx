import type { ReactElement } from 'react';

interface ToolIconProps {
  icon: string;
  color: string;
  size?: number;
}

export default function ToolIcon({ icon, color, size = 32 }: ToolIconProps) {
  const s = size;

  const icons: Record<string, ReactElement> = {
    'pdf-to-word': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="3" y="2" width="16" height="20" rx="2" fill={color} opacity="0.9"/>
        <path d="M14 2l5 5h-3a2 2 0 01-2-2V2z" fill={color} opacity="0.5"/>
        <path d="M7 9h8M7 12h6M7 15h7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="16" y="16" width="13" height="14" rx="2" fill={color}/>
        <text x="22.5" y="26" textAnchor="middle" fontSize="7" fontWeight="bold" fill="white">W</text>
        <path d="M20 21l1.5 5 1.5-3 1.5 3 1.5-5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'word-to-pdf': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="3" y="2" width="14" height="18" rx="2" fill={color} opacity="0.9"/>
        <path d="M12 2l5 5h-3a2 2 0 01-2-2V2z" fill={color} opacity="0.5"/>
        <path d="M7 10l1.5 5L10 11l1.5 4L13 10" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 13l4 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M19 11l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="19" y="16" width="11" height="14" rx="2" fill={color}/>
        <text x="24.5" y="24.5" textAnchor="middle" fontSize="7" fontWeight="bold" fill="white">PDF</text>
      </svg>
    ),
    'compress': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="2" width="18" height="22" rx="2" fill={color} opacity="0.15"/>
        <rect x="4" y="2" width="18" height="22" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M8 7h10M8 11h8M8 15h9" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 22l6-6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24 22h-4v-4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M26 16h-4v4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="6" fill={color}/>
        <path d="M21 24l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'merge': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="2" y="3" width="12" height="15" rx="2" fill={color} opacity="0.7"/>
        <rect x="18" y="3" width="12" height="15" rx="2" fill={color} opacity="0.9"/>
        <path d="M5 12h22" stroke={color} strokeWidth="0.5" strokeDasharray="2 1"/>
        <path d="M8 20c0 0 6 0 8 4 2-4 8-4 8-4" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <rect x="11" y="24" width="10" height="5" rx="1.5" fill={color}/>
      </svg>
    ),
    'split': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="8" y="2" width="16" height="20" rx="2" fill={color} opacity="0.15"/>
        <rect x="8" y="2" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <line x1="16" y1="2" x2="16" y2="22" stroke={color} strokeWidth="2" strokeDasharray="3 2"/>
        <path d="M4 12l4 0M24 12l4 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M6 10l-2 2 2 2M26 10l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="24" width="12" height="6" rx="1.5" fill={color} opacity="0.7"/>
        <rect x="18" y="24" width="12" height="6" rx="1.5" fill={color}/>
      </svg>
    ),
    'edit': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="18" height="22" rx="2" fill={color} opacity="0.12"/>
        <rect x="3" y="3" width="18" height="22" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M7 9h10M7 13h8M7 17h6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 18l6-6a2 2 0 10-3-3l-6 6v3h3z" fill={color}/>
        <path d="M25 9l-2 2" stroke="white" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    'pdf-to-jpg': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="2" y="3" width="16" height="20" rx="2" fill={color} opacity="0.15"/>
        <rect x="2" y="3" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <text x="10" y="16" textAnchor="middle" fontSize="7" fontWeight="bold" fill={color}>PDF</text>
        <path d="M19 13l5 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 11l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="22" y="16" width="10" height="14" rx="2" fill={color}/>
        <circle cx="25" cy="21" r="1.5" fill="white" opacity="0.8"/>
        <path d="M22 28l3-4 2 2 1.5-2 1.5 4z" fill="white" opacity="0.9"/>
      </svg>
    ),
    'jpg-to-pdf': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="2" y="3" width="12" height="16" rx="2" fill={color} opacity="0.8"/>
        <circle cx="6" cy="8" r="2" fill="white" opacity="0.8"/>
        <path d="M2 15l4-5 3 3 2-2.5L14 15" fill="white" opacity="0.7"/>
        <path d="M15 10l5 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 8l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="18" y="12" width="12" height="16" rx="2" fill={color}/>
        <text x="24" y="23" textAnchor="middle" fontSize="6" fontWeight="bold" fill="white">PDF</text>
      </svg>
    ),
    'protect': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="3" width="16" height="20" rx="2" fill={color} opacity="0.12"/>
        <rect x="4" y="3" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M8 9h8M8 13h6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24 14C24 14 26 13 28 14v7c0 2-2 4-4 5-2-1-4-3-4-5v-7c2-1 4 0 4 0z" fill={color}/>
        <path d="M22 19l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'unlock': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="3" width="16" height="20" rx="2" fill={color} opacity="0.12"/>
        <rect x="4" y="3" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M8 9h8M8 13h6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="20" y="16" width="10" height="12" rx="2" fill={color} opacity="0.15"/>
        <rect x="20" y="16" width="10" height="12" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M23 16v-3a2 2 0 014 0" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <circle cx="25" cy="22" r="1.5" fill={color}/>
        <line x1="25" y1="23.5" x2="25" y2="26" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    'esign': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="20" height="24" rx="2" fill={color} opacity="0.1"/>
        <rect x="3" y="3" width="20" height="24" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M7 10h12M7 14h8" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 21C9 19 11 17 13 19c2 2 0 4 2 4s3-2 5-3" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="27" cy="9" r="4" fill={color}/>
        <path d="M25 9l1.5 1.5 3-3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'rotate': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="8" y="6" width="18" height="22" rx="2" fill={color} opacity="0.15"/>
        <rect x="8" y="6" width="18" height="22" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M12 12h10M12 16h8M12 20h9" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.6"/>
        <path d="M6 10a8 8 0 010 12" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <path d="M4 8l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'page-numbers': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="2" width="20" height="26" rx="2" fill={color} opacity="0.12"/>
        <rect x="4" y="2" width="20" height="26" rx="2" stroke={color} strokeWidth="1.5"/>
        <path d="M8 8h12M8 12h10M8 16h11M8 20h8" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.6"/>
        <rect x="10" y="24" width="8" height="4" rx="1" fill={color}/>
        <text x="14" y="27.2" textAnchor="middle" fontSize="3.5" fontWeight="bold" fill="white">1/5</text>
      </svg>
    ),
    'watermark': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="20" height="24" rx="2" fill={color} opacity="0.1"/>
        <rect x="3" y="3" width="20" height="24" rx="2" stroke={color} strokeWidth="1.5"/>
        <text x="13" y="17" textAnchor="middle" fontSize="10" fontWeight="bold" fill={color} opacity="0.35" transform="rotate(-20, 13, 17)">WM</text>
        <path d="M8 9h10M8 13h8" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.5"/>
        <circle cx="25" cy="25" r="5" fill={color}/>
        <path d="M22 25h6M25 22v6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    'pdf-to-ppt': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="2" y="4" width="16" height="20" rx="2" fill={color} opacity="0.15"/>
        <rect x="2" y="4" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <text x="10" y="17" textAnchor="middle" fontSize="7" fontWeight="bold" fill={color}>PDF</text>
        <path d="M19 14l4 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M21 12l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="21" y="14" width="11" height="14" rx="2" fill={color}/>
        <rect x="23" y="17" width="7" height="5" rx="1" fill="white" opacity="0.8"/>
        <line x1="26.5" y1="22" x2="26.5" y2="26" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    'excel-to-pdf': (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="2" y="3" width="16" height="20" rx="2" fill={color} opacity="0.15"/>
        <rect x="2" y="3" width="16" height="20" rx="2" stroke={color} strokeWidth="1.5"/>
        <line x1="10" y1="3" x2="10" y2="23" stroke={color} strokeWidth="1" opacity="0.4"/>
        <line x1="2" y1="11" x2="18" y2="11" stroke={color} strokeWidth="1" opacity="0.4"/>
        <line x1="2" y1="17" x2="18" y2="17" stroke={color} strokeWidth="1" opacity="0.4"/>
        <path d="M5 8l2 2-2 2" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
        <path d="M19 13l4 0" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M21 11l2 2-2 2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="21" y="13" width="11" height="16" rx="2" fill={color}/>
        <text x="26.5" y="24" textAnchor="middle" fontSize="6" fontWeight="bold" fill="white">PDF</text>
      </svg>
    ),
  };

  return icons[icon] || (
    <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
      <rect width={s} height={s} rx="6" fill={color} opacity="0.2"/>
      <text x="16" y="20" textAnchor="middle" fontSize="10" fill={color} fontWeight="bold">PDF</text>
    </svg>
  );
}
