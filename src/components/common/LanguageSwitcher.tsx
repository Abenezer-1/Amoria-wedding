import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'admin' | 'invitation';
  accentColor?: string;
  surfaceColor?: string;
  textColor?: string;
  className?: string;
}

export function LanguageSwitcher({
  variant = 'admin',
  accentColor,
  surfaceColor,
  textColor,
  className = '',
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();

  if (variant === 'invitation') {
    return (
      <div
        className={`inline-flex items-center rounded-full border p-0.5 shadow-md backdrop-blur-md text-xs font-semibold ${className}`}
        style={{
          backgroundColor: surfaceColor ? `${surfaceColor}e6` : 'rgba(255,255,255,0.9)',
          borderColor: accentColor ? `${accentColor}55` : 'rgba(184,137,58,0.35)',
          color: textColor || '#2c2218',
        }}
        role="group"
        aria-label="Language selector"
      >
        <button
          type="button"
          onClick={() => setLocale('am')}
          className="rounded-full px-2.5 py-1 transition-all cursor-pointer"
          style={
            locale === 'am'
              ? {
                  backgroundColor: accentColor || '#b8893a',
                  color: '#ffffff',
                }
              : { opacity: 0.72 }
          }
        >
          አማ
        </button>
        <button
          type="button"
          onClick={() => setLocale('en')}
          className="rounded-full px-2.5 py-1 transition-all cursor-pointer"
          style={
            locale === 'en'
              ? {
                  backgroundColor: accentColor || '#b8893a',
                  color: '#ffffff',
                }
              : { opacity: 0.72 }
          }
        >
          EN
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 p-1 text-xs font-semibold ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <Globe className="h-3.5 w-3.5 text-stone-400 ml-1.5 mr-0.5" />
      <button
        type="button"
        onClick={() => setLocale('am')}
        className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
          locale === 'am'
            ? 'bg-amber-700 text-white shadow-2xs'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        አማርኛ
      </button>
      <button
        type="button"
        onClick={() => setLocale('en')}
        className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
          locale === 'en'
            ? 'bg-amber-700 text-white shadow-2xs'
            : 'text-stone-600 hover:text-stone-900'
        }`}
      >
        EN
      </button>
    </div>
  );
}
