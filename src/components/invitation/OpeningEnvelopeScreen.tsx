import { motion } from 'framer-motion';
import { MailOpen, Music, Sparkles } from 'lucide-react';
import type { EventType, TemplateKey, ThemeSettings } from '@/types/wedding';
import {
  FONT_COMBINATIONS,
  getButtonClasses,
  isDarkTheme,
} from '@/utils/themes';
import { formatWeddingDate } from '@/utils/date';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { CornerFloral, DecorativeDivider } from './DecorativeOrnament';
import { InvitationBackgroundEffect } from './InvitationBackgroundEffect';

interface OpeningEnvelopeScreenProps {
  eventType?: EventType;
  celebrantAge?: number | null;
  groomName: string;
  brideName: string;
  weddingTitle: string;
  weddingDate: string;
  timezone: string;
  dateFormat: string;
  introMessage?: string | null;
  hasMusic: boolean;
  templateKey: TemplateKey;
  theme: ThemeSettings;
  onOpen: () => void;
}

export function OpeningEnvelopeScreen({
  eventType = 'wedding',
  celebrantAge,
  groomName,
  brideName,
  weddingTitle,
  weddingDate,
  timezone,
  dateFormat,
  introMessage,
  hasMusic,
  templateKey,
  theme,
  onOpen,
}: OpeningEnvelopeScreenProps) {
  const { locale, t } = useLanguage();
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, templateKey);
  const formattedDate = formatWeddingDate(weddingDate, dateFormat, timezone, locale);

  const isBirthday = eventType === 'birthday';
  const initials = isBirthday
    ? celebrantAge && celebrantAge > 0
      ? String(celebrantAge)
      : groomName.trim().charAt(0).toUpperCase()
    : `${groomName.trim().charAt(0).toUpperCase()} & ${brideName
        .trim()
        .charAt(0)
        .toUpperCase()}`;

  return (
    <motion.div
      key="opening-envelope"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-8"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      {/* Top-right language switcher */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher
          variant="invitation"
          accentColor={theme.primaryColor}
          surfaceColor={theme.surfaceColor}
          textColor={theme.textColor}
        />
      </div>

      {/* Ambient radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${theme.primaryColor}22 0%, transparent 65%)`,
        }}
      />

      {/* Ambient animated background effect */}
      <InvitationBackgroundEffect
        effect={theme.backgroundEffect}
        primaryColor={theme.primaryColor}
        secondaryColor={theme.secondaryColor}
        isDark={dark}
      />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-lg rounded-[2rem] border p-8 sm:p-12 text-center shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceColor,
          borderColor: `${theme.primaryColor}45`,
          boxShadow: dark
            ? `0 30px 90px rgba(0,0,0,0.65), 0 0 0 1px ${theme.primaryColor}25`
            : `0 25px 70px ${theme.primaryColor}1f`,
        }}
      >
        <CornerFloral
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          position="top-left"
        />
        <CornerFloral
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          position="top-right"
        />
        <CornerFloral
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          position="bottom-left"
        />
        <CornerFloral
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          position="bottom-right"
        />

        {/* Animated Envelope Crest / Wax Seal */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center"
        >
          <div
            className="absolute inset-0 rounded-full border opacity-35"
            style={{ borderColor: theme.primaryColor }}
          />
          <div
            className="absolute inset-2 rounded-full border border-dashed opacity-50"
            style={{ borderColor: theme.primaryColor }}
          />
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full shadow-lg"
            style={{
              backgroundColor: theme.primaryColor,
              color: dark ? '#120d10' : '#ffffff',
            }}
          >
            <span className={`${fonts.displayClass} text-lg font-semibold tracking-wider`}>
              {initials}
            </span>
          </div>
        </motion.div>

        <p
          className="text-[11px] sm:text-xs uppercase tracking-[0.22em] opacity-75"
          style={{ color: theme.secondaryColor }}
        >
          {weddingTitle || t.invitation.youAreInvited}
        </p>

        <h1
          className={`${fonts.displayClass} mt-4 text-3xl sm:text-5xl font-semibold leading-tight tracking-tight`}
        >
          {isBirthday ? (
            groomName
          ) : (
            <>
              {groomName}
              <span
                className={`${fonts.scriptClass} mx-3 block sm:inline text-3xl sm:text-4xl font-normal`}
                style={{ color: theme.primaryColor }}
              >
                &amp;
              </span>
              {brideName}
            </>
          )}
        </h1>

        {isBirthday && celebrantAge && celebrantAge > 0 && (
          <p
            className="mt-2 text-xs uppercase tracking-[0.22em] font-semibold"
            style={{ color: theme.primaryColor }}
          >
            {t.invitation.birthdayTurningAge(celebrantAge)}
          </p>
        )}

        <DecorativeDivider
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          className="my-5"
        />

        <p className="text-sm sm:text-base font-medium tracking-wide opacity-85">
          {formattedDate}
        </p>

        {introMessage && (
          <p className={`${fonts.bodyClass} mt-3 text-sm leading-relaxed opacity-75 max-w-sm mx-auto`}>
            {introMessage}
          </p>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpen}
            className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 shadow-lg transition-all cursor-pointer ${getButtonClasses(
              theme.buttonStyle
            )}`}
            style={{
              backgroundColor:
                theme.buttonStyle === 'outlined-gold' ? 'transparent' : theme.primaryColor,
              color:
                theme.buttonStyle === 'outlined-gold'
                  ? theme.primaryColor
                  : dark
                    ? '#120d10'
                    : '#ffffff',
              borderColor: theme.primaryColor,
            }}
          >
            <MailOpen className="h-4 w-4" />
            <span>{t.invitation.openInvitation}</span>
            <Sparkles className="h-3.5 w-3.5 opacity-80" />
          </motion.button>

          {hasMusic && (
            <p className="inline-flex items-center gap-1.5 text-xs opacity-60">
              <Music className="h-3.5 w-3.5" />
              <span>{t.invitation.includesMusic}</span>
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
