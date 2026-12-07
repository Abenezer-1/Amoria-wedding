import type { DecorativeElement } from '@/types/wedding';

interface DecorativeOrnamentProps {
  variant: DecorativeElement;
  primaryColor: string;
  secondaryColor: string;
  className?: string;
}

export function DecorativeDivider({
  variant,
  primaryColor,
  secondaryColor,
  className = '',
}: DecorativeOrnamentProps) {
  if (variant === 'none') return null;

  if (variant === 'minimal-lines') {
    return (
      <div className={`flex items-center justify-center gap-4 ${className}`}>
        <span className="h-px w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
        <span
          className="h-1.5 w-1.5 rotate-45 opacity-70"
          style={{ backgroundColor: primaryColor }}
        />
        <span className="h-px w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
      </div>
    );
  }

  if (variant === 'celestial-gold') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px w-16 opacity-40" style={{ backgroundColor: primaryColor }} />
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 2L16.5 11.5L26 14L16.5 16.5L14 26L11.5 16.5L2 14L11.5 11.5L14 2Z"
            stroke={primaryColor}
            strokeWidth="1.2"
            fill={primaryColor}
            fillOpacity="0.14"
          />
          <circle cx="14" cy="14" r="2.2" fill={primaryColor} />
        </svg>
        <span className="h-px w-16 opacity-40" style={{ backgroundColor: primaryColor }} />
      </div>
    );
  }

  // floral-gold & rose-botanical
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-12 sm:w-20 opacity-35" style={{ backgroundColor: primaryColor }} />
      <svg width="52" height="24" viewBox="0 0 52 24" fill="none" aria-hidden="true">
        <path
          d="M26 12C22 7 15 6 10 9C14 13 20 14 26 12Z"
          stroke={secondaryColor}
          strokeWidth="1.2"
          fill={secondaryColor}
          fillOpacity="0.16"
        />
        <path
          d="M26 12C30 7 37 6 42 9C38 13 32 14 26 12Z"
          stroke={secondaryColor}
          strokeWidth="1.2"
          fill={secondaryColor}
          fillOpacity="0.16"
        />
        <path
          d="M26 3C28.2 6.8 28.2 10.2 26 13C23.8 10.2 23.8 6.8 26 3Z"
          stroke={primaryColor}
          strokeWidth="1.2"
          fill={primaryColor}
          fillOpacity="0.22"
        />
        <circle cx="26" cy="14" r="2.5" fill={primaryColor} />
        <path
          d="M16 17C20 19 32 19 36 17"
          stroke={primaryColor}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
      <span className="h-px w-12 sm:w-20 opacity-35" style={{ backgroundColor: primaryColor }} />
    </div>
  );
}

export function CornerFloral({
  variant,
  primaryColor,
  secondaryColor,
  position,
}: DecorativeOrnamentProps & { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  if (variant === 'none' || variant === 'minimal-lines') return null;

  const transformMap = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posClassMap = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'bottom-right': 'bottom-3 right-3',
  };

  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${posClassMap[position]} opacity-45`}
      style={{ transform: transformMap[position] }}
    >
      <path
        d="M6 72C6 36 36 6 72 6"
        stroke={primaryColor}
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <path
        d="M12 46C18 32 28 22 46 14"
        stroke={secondaryColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M18 34C10 30 8 22 14 16C20 20 22 27 18 34Z"
        stroke={primaryColor}
        strokeWidth="1.1"
        fill={primaryColor}
        fillOpacity="0.16"
      />
      <path
        d="M34 18C30 10 22 8 16 14C20 20 27 22 34 18Z"
        stroke={secondaryColor}
        strokeWidth="1.1"
        fill={secondaryColor}
        fillOpacity="0.18"
      />
      <circle cx="14" cy="14" r="3" fill={primaryColor} fillOpacity="0.65" />
    </svg>
  );
}
