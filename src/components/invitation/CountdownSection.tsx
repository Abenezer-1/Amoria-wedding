import { motion } from 'framer-motion';
import { CalendarHeart, Clock } from 'lucide-react';
import { useCountdown } from '@/hooks/useCountdown';
import { useLanguage } from '@/context/LanguageContext';
import type { EventType, TemplateKey, ThemeSettings } from '@/types/wedding';
import { FONT_COMBINATIONS, isDarkTheme } from '@/utils/themes';
import { DecorativeDivider } from './DecorativeOrnament';

interface CountdownSectionProps {
  eventType?: EventType;
  weddingDate: string;
  weddingStartTime: string;
  timezone: string;
  groomName: string;
  brideName: string;
  templateKey: TemplateKey;
  theme: ThemeSettings;
}

export function CountdownSection({
  eventType = 'wedding',
  weddingDate,
  weddingStartTime,
  timezone,
  groomName,
  brideName,
  templateKey,
  theme,
}: CountdownSectionProps) {
  const { t } = useLanguage();
  const isBirthday = eventType === 'birthday';
  const countdown = useCountdown(weddingDate, weddingStartTime, timezone, true);
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, templateKey);

  const blocks = [
    { label: t.invitation.countdownUnits.months, value: countdown.months },
    { label: t.invitation.countdownUnits.days, value: countdown.days },
    { label: t.invitation.countdownUnits.hours, value: countdown.hours },
    { label: t.invitation.countdownUnits.minutes, value: countdown.minutes },
    { label: t.invitation.countdownUnits.seconds, value: countdown.seconds },
  ];

  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl text-center"
      >
        <p
          className="text-xs uppercase tracking-[0.22em] font-medium"
          style={{ color: theme.primaryColor }}
        >
          {t.invitation.saveTheDate}
        </p>
        <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
          {isBirthday ? t.invitation.birthdayCountingDown : t.invitation.countingDown}
        </h2>
        <DecorativeDivider
          variant={theme.decorativeElements}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          className="my-5"
        />

        {countdown.isCompleted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-8 max-w-xl rounded-3xl border p-8 sm:p-10 shadow-lg"
            style={{
              backgroundColor: theme.surfaceColor,
              borderColor: `${theme.primaryColor}45`,
            }}
          >
            <CalendarHeart
              className="mx-auto h-10 w-10 mb-3"
              style={{ color: theme.primaryColor }}
            />
            <h3 className={`${fonts.displayClass} text-2xl sm:text-3xl font-semibold`}>
              {t.invitation.celebrationArrived}
            </h3>
            <p className={`${fonts.bodyClass} mt-2 text-sm sm:text-base opacity-80`}>
              {isBirthday
                ? t.invitation.birthdayArrivedDesc(groomName)
                : t.invitation.celebrationArrivedDesc(groomName, brideName)}
            </p>
          </motion.div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-5 gap-2 sm:gap-4 max-w-2xl mx-auto">
              {blocks.map((block) => (
                <div
                  key={block.label}
                  className="rounded-2xl border px-1.5 py-4 sm:px-4 sm:py-6 shadow-sm transition-transform"
                  style={{
                    backgroundColor: theme.surfaceColor,
                    borderColor: `${theme.primaryColor}35`,
                    boxShadow: dark
                      ? '0 10px 30px rgba(0,0,0,0.35)'
                      : `0 10px 25px ${theme.primaryColor}12`,
                  }}
                >
                  <div
                    className={`${fonts.displayClass} text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums`}
                    style={{ color: theme.primaryColor }}
                  >
                    {String(block.value).padStart(2, '0')}
                  </div>
                  <div className="mt-1.5 text-[10px] sm:text-xs tracking-wider opacity-75 font-medium">
                    {block.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 inline-flex items-center gap-1.5 text-xs opacity-65">
              <Clock className="h-3.5 w-3.5" />
              <span>{t.invitation.calculatedIn(timezone)}</span>
            </p>
          </>
        )}
      </motion.div>
    </section>
  );
}
