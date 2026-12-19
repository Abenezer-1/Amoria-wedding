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

  if (variant === 'habesha-tilet') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px w-10 sm:w-16 opacity-40" style={{ backgroundColor: primaryColor }} />
        <svg width="72" height="24" viewBox="0 0 72 24" fill="none" aria-hidden="true">
          <path
            d="M8 12L14 6L20 12L14 18Z"
            stroke={secondaryColor}
            strokeWidth="1.2"
            fill={secondaryColor}
            fillOpacity="0.18"
          />
          <path
            d="M22 12L28 6L34 12L28 18Z"
            stroke={primaryColor}
            strokeWidth="1.2"
            fill={primaryColor}
            fillOpacity="0.18"
          />
          <path
            d="M36 3L45 12L36 21L27 12Z"
            stroke={primaryColor}
            strokeWidth="1.4"
            fill={primaryColor}
            fillOpacity="0.14"
          />
          <circle cx="36" cy="12" r="2.4" fill={secondaryColor} />
          <path
            d="M38 12L44 6L50 12L44 18Z"
            stroke={primaryColor}
            strokeWidth="1.2"
            fill={primaryColor}
            fillOpacity="0.18"
          />
          <path
            d="M52 12L58 6L64 12L58 18Z"
            stroke={secondaryColor}
            strokeWidth="1.2"
            fill={secondaryColor}
            fillOpacity="0.18"
          />
        </svg>
        <span className="h-px w-10 sm:w-16 opacity-40" style={{ backgroundColor: primaryColor }} />
      </div>
    );
  }

  if (variant === 'olive-wreath') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px w-10 sm:w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
        <svg width="64" height="24" viewBox="0 0 64 24" fill="none" aria-hidden="true">
          <path
            d="M28 15C21 15 14 12 8 8"
            stroke={primaryColor}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M36 15C43 15 50 12 56 8"
            stroke={primaryColor}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M14 10C12 6 16 4 19 8C17 10 15 11 14 10Z"
            fill={primaryColor}
            fillOpacity="0.28"
            stroke={primaryColor}
            strokeWidth="1"
          />
          <path
            d="M21 13C20 9 24 7 26 11C24 13 22 14 21 13Z"
            fill={primaryColor}
            fillOpacity="0.28"
            stroke={primaryColor}
            strokeWidth="1"
          />
          <path
            d="M50 10C52 6 48 4 45 8C47 10 49 11 50 10Z"
            fill={primaryColor}
            fillOpacity="0.28"
            stroke={primaryColor}
            strokeWidth="1"
          />
          <path
            d="M43 13C44 9 40 7 38 11C40 13 42 14 43 13Z"
            fill={primaryColor}
            fillOpacity="0.28"
            stroke={primaryColor}
            strokeWidth="1"
          />
          <circle cx="32" cy="14" r="2.6" fill={secondaryColor} />
          <circle cx="32" cy="7" r="1.4" fill={primaryColor} />
        </svg>
        <span className="h-px w-10 sm:w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
      </div>
    );
  }

  if (variant === 'birthday-festive') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <span className="h-px w-10 sm:w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
        <svg width="68" height="24" viewBox="0 0 68 24" fill="none" aria-hidden="true">
          <circle cx="10" cy="14" r="2.2" fill={secondaryColor} fillOpacity="0.75" />
          <path
            d="M21 5L22.5 9.5L27 11L22.5 12.5L21 17L19.5 12.5L15 11L19.5 9.5L21 5Z"
            fill={primaryColor}
            fillOpacity="0.85"
          />
          <path
            d="M34 3L36.4 9.6L43 12L36.4 14.4L34 21L31.6 14.4L25 12L31.6 9.6L34 3Z"
            stroke={primaryColor}
            strokeWidth="1.2"
            fill={secondaryColor}
            fillOpacity="0.25"
          />
          <path
            d="M47 6L48.5 10.5L53 12L48.5 13.5L47 18L45.5 13.5L41 12L45.5 10.5L47 6Z"
            fill={primaryColor}
            fillOpacity="0.85"
          />
          <circle cx="58" cy="10" r="2.2" fill={secondaryColor} fillOpacity="0.75" />
        </svg>
        <span className="h-px w-10 sm:w-16 opacity-35" style={{ backgroundColor: primaryColor }} />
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
}: DecorativeOrnamentProps & {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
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

  if (variant === 'habesha-tilet') {
    return (
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute ${posClassMap[position]} opacity-50`}
        style={{ transform: transformMap[position] }}
      >
        <path d="M6 74V14C6 9.58 9.58 6 14 6H74" stroke={primaryColor} strokeWidth="1.4" />
        <path
          d="M12 62V18C12 14.69 14.69 12 18 12H62"
          stroke={secondaryColor}
          strokeWidth="1.1"
          strokeDasharray="4 3"
        />
        <path
          d="M18 18L26 10L34 18L26 26Z"
          stroke={primaryColor}
          strokeWidth="1.1"
          fill={primaryColor}
          fillOpacity="0.16"
        />
        <path
          d="M18 18L10 26L18 34L26 26Z"
          stroke={secondaryColor}
          strokeWidth="1.1"
          fill={secondaryColor}
          fillOpacity="0.16"
        />
        <circle cx="18" cy="18" r="2.5" fill={primaryColor} />
      </svg>
    );
  }

  if (variant === 'birthday-festive') {
    return (
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none absolute ${posClassMap[position]} opacity-55`}
        style={{ transform: transformMap[position] }}
      >
        <path
          d="M18 10L20 16L26 18L20 20L18 26L16 20L10 18L16 16L18 10Z"
          fill={primaryColor}
          fillOpacity="0.5"
        />
        <path
          d="M42 12L43.5 16L47.5 17.5L43.5 19L42 23L40.5 19L36.5 17.5L40.5 16L42 12Z"
          fill={secondaryColor}
          fillOpacity="0.65"
        />
        <path
          d="M16 38L17.5 42L21.5 43.5L17.5 45L16 49L14.5 45L10.5 43.5L14.5 42L16 38Z"
          fill={secondaryColor}
          fillOpacity="0.65"
        />
        <circle cx="31" cy="29" r="2.5" fill={primaryColor} fillOpacity="0.5" />
        <circle cx="58" cy="14" r="2" fill={primaryColor} fillOpacity="0.45" />
        <circle cx="14" cy="58" r="2" fill={primaryColor} fillOpacity="0.45" />
      </svg>
    );
  }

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
