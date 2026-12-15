import type { CSSProperties } from 'react';
import type { BackgroundEffect } from '@/types/wedding';

interface InvitationBackgroundEffectProps {
  effect?: BackgroundEffect | null;
  primaryColor: string;
  secondaryColor: string;
  isDark?: boolean;
  contained?: boolean;
}

interface ParticleSeed {
  id: number;
  left: number; // %
  top: number; // % (used for twinkle/bokeh)
  size: number; // px
  duration: number; // s
  delay: number; // s (negative so animation is active immediately)
  sway: number; // px
  rot: number; // deg
  opacity: number;
  variant: 0 | 1 | 2;
}

const PARTICLES: ParticleSeed[] = Array.from({ length: 28 }, (_, i) => {
  // Deterministic pseudo-random distribution for consistent, smooth rendering
  const s1 = ((i * 37 + 13) % 94) + 3; // 3%..96%
  const s2 = ((i * 53 + 19) % 88) + 6; // 6%..93%
  const size = 8 + ((i * 7) % 14); // 8..21px
  const duration = 9 + ((i * 11) % 11); // 9..19s
  const delay = -((i * 1.73) % duration);
  const sway = (i % 2 === 0 ? 1 : -1) * (18 + ((i * 13) % 34));
  const rot = (i % 2 === 0 ? 1 : -1) * (110 + ((i * 29) % 210));
  const opacity = 0.45 + ((i * 17) % 42) / 100; // 0.45..0.86
  const variant = (i % 3) as 0 | 1 | 2;

  return {
    id: i,
    left: s1,
    top: s2,
    size,
    duration,
    delay,
    sway,
    rot,
    opacity,
    variant,
  };
});

function SparkleStarSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
        fill={color}
      />
    </svg>
  );
}

function PetalSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C17.5 4.5 21 10.2 19.2 16C17.6 20.8 12.6 22.5 9.2 20.4C5.4 18 4.4 12.2 6.8 7.5C8.2 4.8 10.1 3 12 2Z"
        fill={color}
      />
      <path
        d="M12 4.5C11.2 9.5 11.4 14.5 12.8 19"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
        fill={color}
      />
    </svg>
  );
}

export function InvitationBackgroundEffect({
  effect,
  primaryColor,
  secondaryColor,
  isDark = false,
  contained = false,
}: InvitationBackgroundEffectProps) {
  if (!effect || effect === 'none') return null;

  const goldBright = isDark ? '#f5dc93' : '#d6a444';
  const goldSoft = isDark ? '#fff3c4' : '#f0ca75';
  const particles = contained ? PARTICLES.slice(0, 12) : PARTICLES;
  const travelDistance = contained ? '150px' : '118vh';

  const containerCls = contained
    ? 'pointer-events-none absolute inset-0 overflow-hidden z-[2]'
    : 'pointer-events-none fixed inset-0 overflow-hidden z-[15]';

  if (effect === 'champagne-shimmer') {
    return (
      <div className={containerCls} aria-hidden="true">
        {particles.map((p) => {
          const isSparkle = p.variant === 2;
          const size = contained ? Math.max(5, Math.round(p.size * 0.55)) : p.size;
          const style = {
            left: `${p.left}%`,
            bottom: contained ? '-18px' : '-6vh',
            '--sway': `${contained ? p.sway * 0.35 : p.sway}px`,
            '--travel': travelDistance,
            '--p-opacity': String(isDark ? Math.min(0.9, p.opacity + 0.1) : p.opacity),
            animationDuration: `${contained ? p.duration * 0.45 : p.duration}s`,
            animationDelay: `${contained ? p.delay * 0.45 : p.delay}s`,
          } as CSSProperties;

          return (
            <span key={p.id} className="absolute amoria-effect-rise" style={style}>
              {isSparkle ? (
                <SparkleStarSvg size={size + 2} color={goldBright} />
              ) : (
                <span
                  className="block rounded-full"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92) 0%, ${goldSoft} 45%, ${primaryColor}55 100%)`,
                    boxShadow: `0 0 ${Math.round(size * 0.8)}px ${goldBright}66`,
                    border: `1px solid ${goldBright}80`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    );
  }

  if (effect === 'falling-gold-flakes') {
    return (
      <div className={containerCls} aria-hidden="true">
        {particles.map((p) => {
          const size = contained ? Math.max(6, Math.round(p.size * 0.58)) : p.size;
          const style = {
            left: `${p.left}%`,
            top: contained ? '-18px' : '-6vh',
            '--sway': `${contained ? p.sway * 0.35 : p.sway}px`,
            '--rot': `${p.rot}deg`,
            '--travel': travelDistance,
            '--p-opacity': String(isDark ? Math.min(0.92, p.opacity + 0.1) : p.opacity),
            animationDuration: `${contained ? p.duration * 0.45 : p.duration}s`,
            animationDelay: `${contained ? p.delay * 0.45 : p.delay}s`,
          } as CSSProperties;

          return (
            <span key={p.id} className="absolute amoria-effect-fall" style={style}>
              {p.variant === 0 ? (
                <SparkleStarSvg size={size + 3} color={goldBright} />
              ) : p.variant === 1 ? (
                <span
                  className="block rotate-45 rounded-[2px]"
                  style={{
                    width: `${Math.round(size * 0.72)}px`,
                    height: `${Math.round(size * 0.72)}px`,
                    background: `linear-gradient(135deg, #fff6d6 0%, ${goldBright} 55%, ${primaryColor} 100%)`,
                    boxShadow: `0 0 8px ${goldBright}70`,
                  }}
                />
              ) : (
                <span
                  className="block rounded-full"
                  style={{
                    width: `${Math.round(size * 0.55)}px`,
                    height: `${Math.round(size * 0.55)}px`,
                    backgroundColor: goldSoft,
                    boxShadow: `0 0 10px ${goldBright}`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    );
  }

  if (effect === 'floating-petals') {
    return (
      <div className={containerCls} aria-hidden="true">
        {particles.map((p) => {
          const size = contained ? Math.max(8, Math.round(p.size * 0.65)) : p.size + 4;
          const color =
            p.variant === 0
              ? primaryColor
              : p.variant === 1
                ? secondaryColor
                : goldSoft;
          const style = {
            left: `${p.left}%`,
            top: contained ? '-22px' : '-7vh',
            '--sway': `${contained ? p.sway * 0.45 : p.sway * 1.25}px`,
            '--rot': `${p.rot}deg`,
            '--travel': travelDistance,
            '--p-opacity': String(Math.min(0.75, p.opacity)),
            animationDuration: `${contained ? p.duration * 0.5 : p.duration + 2}s`,
            animationDelay: `${contained ? p.delay * 0.5 : p.delay}s`,
          } as CSSProperties;

          return (
            <span key={p.id} className="absolute amoria-effect-fall" style={style}>
              <PetalSvg size={size} color={color} />
            </span>
          );
        })}
      </div>
    );
  }

  if (effect === 'celestial-twinkle') {
    return (
      <div className={containerCls} aria-hidden="true">
        {particles.map((p) => {
          const isOrb = p.variant === 1;
          const size = contained
            ? isOrb
              ? 18
              : 8
            : isOrb
              ? p.size * 2.4
              : p.size;

          if (isOrb) {
            const orbStyle = {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${size}px`,
              height: `${size}px`,
              background: `radial-gradient(circle, ${goldSoft}aa 0%, ${primaryColor}33 55%, transparent 75%)`,
              '--sway': `${contained ? 10 : p.sway * 0.6}px`,
              '--p-opacity': String(isDark ? 0.42 : 0.34),
              animationDuration: `${Math.max(5, p.duration - 2)}s`,
              animationDelay: `${p.delay}s`,
            } as CSSProperties;

            return (
              <span
                key={p.id}
                className="absolute rounded-full amoria-effect-bokeh"
                style={orbStyle}
              />
            );
          }

          return (
            <span
              key={p.id}
              className="absolute amoria-effect-twinkle"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                animationDuration: `${3 + (p.id % 4)}s`,
                animationDelay: `${p.delay}s`,
              }}
            >
              <SparkleStarSvg
                size={size}
                color={p.variant === 0 ? goldBright : primaryColor}
              />
            </span>
          );
        })}
      </div>
    );
  }

  // royal-ribbons (Golden Dust & Floating Hearts)
  return (
    <div className={containerCls} aria-hidden="true">
      {particles.map((p) => {
        const isHeart = p.variant === 0;
        const size = contained ? Math.max(7, Math.round(p.size * 0.58)) : p.size;
        const style = {
          left: `${p.left}%`,
          bottom: contained ? '-18px' : '-6vh',
          '--sway': `${contained ? p.sway * 0.35 : p.sway}px`,
          '--travel': travelDistance,
          '--p-opacity': String(Math.min(0.75, p.opacity)),
          animationDuration: `${contained ? p.duration * 0.45 : p.duration + 1}s`,
          animationDelay: `${contained ? p.delay * 0.45 : p.delay}s`,
        } as CSSProperties;

        return (
          <span key={p.id} className="absolute amoria-effect-rise" style={style}>
            {isHeart ? (
              <HeartSvg size={size + 2} color={primaryColor} />
            ) : p.variant === 1 ? (
              <SparkleStarSvg size={size} color={goldBright} />
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: `${Math.round(size * 0.65)}px`,
                  height: `${Math.round(size * 0.65)}px`,
                  background: `radial-gradient(circle, #fff8dc 0%, ${goldBright} 70%, transparent 100%)`,
                  boxShadow: `0 0 10px ${goldBright}80`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
