type LogoMarkProps = {
  /** Rendered width/height in px. */
  size?: number;
  /** "light" for white backgrounds, "dark" adds a subtle outline so the mark stands out on dark backgrounds. */
  tone?: 'light' | 'dark';
  className?: string;
};

/**
 * QRPayHub mark: a brand-blue rounded square with a simplified QR pattern
 * (three finder squares + a few data modules) in white.
 */
export default function LogoMark({ size = 28, tone = 'light', className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className ?? ''}`}
    >
      <rect
        x="0.5"
        y="0.5"
        width="27"
        height="27"
        rx="7"
        fill="#1E40AF"
        stroke={tone === 'dark' ? 'rgba(255,255,255,0.28)' : '#1E40AF'}
      />
      {/* Finder patterns */}
      <g fill="none" stroke="#fff" strokeWidth="1.6">
        <rect x="5.3" y="5.3" width="6.4" height="6.4" rx="1.4" />
        <rect x="16.3" y="5.3" width="6.4" height="6.4" rx="1.4" />
        <rect x="5.3" y="16.3" width="6.4" height="6.4" rx="1.4" />
      </g>
      <g fill="#fff">
        <rect x="7.6" y="7.6" width="1.8" height="1.8" rx="0.4" />
        <rect x="18.6" y="7.6" width="1.8" height="1.8" rx="0.4" />
        <rect x="7.6" y="18.6" width="1.8" height="1.8" rx="0.4" />
        {/* Data modules */}
        <rect x="16" y="16" width="2.6" height="2.6" rx="0.6" />
        <rect x="20.2" y="16" width="2.6" height="2.6" rx="0.6" />
        <rect x="18.1" y="20.2" width="2.6" height="2.6" rx="0.6" />
      </g>
    </svg>
  );
}
