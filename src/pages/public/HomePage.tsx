import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  Globe,
  Heart,
  Image,
  Lock,
  Music,
  Palette,
  Sparkles,
} from 'lucide-react';
import { FONT_COMBINATIONS, THEME_PRESETS } from '@/utils/themes';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';

const FEATURE_ICONS = [Palette, CalendarClock, Image, Music, Globe, Lock];

export function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900">
      <header className="border-b border-stone-200/70 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 text-white">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <span className="font-royal-display text-2xl font-bold tracking-tight">
              {t.common.brandName}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher variant="admin" />
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-stone-800 transition-colors"
            >
              <span>{t.home.adminStudio}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, rgba(184,137,58,0.16) 0%, transparent 60%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-3xl"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-900">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.heroBadge}
            </span>

            <h1 className="font-royal-display mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-stone-900 leading-[1.15]">
              {t.home.heroTitle}
            </h1>

            <p className="font-editorial-body mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-900/15 hover:bg-amber-800 transition-colors"
              >
                <span>{t.home.openAdminDashboard}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Themes Showcase */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-800">
              {t.home.themesEyebrow}
            </p>
            <h2 className="font-royal-display mt-2 text-3xl sm:text-4xl font-bold">
              {t.home.themesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Object.values(THEME_PRESETS).map((preset) => {
              const themeText = t.home.themes[preset.key];
              return (
                <div
                  key={preset.key}
                  className="rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs"
                >
                  <div
                    className="h-28 rounded-xl border border-black/10 p-4 flex flex-col justify-between"
                    style={{ background: preset.previewGradient }}
                  >
                    <div className="flex items-center gap-1.5">
                      {[
                        preset.defaults.primaryColor,
                        preset.defaults.secondaryColor,
                        preset.defaults.backgroundColor,
                      ].map((hex) => (
                        <span
                          key={hex}
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <p
                      className={`${
                        FONT_COMBINATIONS[preset.defaults.fontCombination].displayClass
                      } text-xl font-semibold`}
                      style={{ color: preset.defaults.textColor }}
                    >
                      {themeText.name}
                    </p>
                  </div>
                  <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                    {themeText.tagline}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.home.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx] ?? Sparkles;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-2xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-800 border border-amber-200/60">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-stone-900">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-8 text-center text-xs text-stone-500">
        <p>{t.home.footerText}</p>
      </footer>
    </div>
  );
}
