import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { EventType, TemplateKey, ThemeSettings, WeddingEvent } from '@/types/wedding';
import {
  FONT_COMBINATIONS,
  getButtonClasses,
  isDarkTheme,
} from '@/utils/themes';
import { formatTimeDisplay, formatWeddingDate } from '@/utils/date';
import { useLanguage } from '@/context/LanguageContext';
import { DecorativeDivider } from './DecorativeOrnament';

interface ScheduleAndMapSectionProps {
  eventType?: EventType;
  events: WeddingEvent[];
  timezone: string;
  dateFormat: string;
  mapEnabled: boolean;
  templateKey: TemplateKey;
  theme: ThemeSettings;
}

function getGoogleMapsHref(event: WeddingEvent): string {
  if (event.google_maps_url) return event.google_maps_url;
  if (event.latitude !== null && event.longitude !== null) {
    return `https://www.google.com/maps/search/?api=1&query=${event.latitude},${event.longitude}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${event.venue_name}, ${event.address}`
  )}`;
}

function getGoogleMapsEmbedSrc(event: WeddingEvent): string {
  if (event.latitude !== null && event.longitude !== null) {
    return `https://maps.google.com/maps?q=${event.latitude},${event.longitude}&z=15&output=embed`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    `${event.venue_name}, ${event.address}`
  )}&z=15&output=embed`;
}

export function ScheduleAndMapSection({
  eventType = 'wedding',
  events,
  timezone,
  dateFormat,
  mapEnabled,
  templateKey,
  theme,
}: ScheduleAndMapSectionProps) {
  const { locale, t } = useLanguage();
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, templateKey);

  if (events.length === 0) return null;

  return (
    <>
      {/* Section 6: Wedding Schedule Timeline */}
      <section className="px-4 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p
              className="text-xs uppercase tracking-[0.22em] font-medium"
              style={{ color: theme.primaryColor }}
            >
              {t.invitation.orderOfEvents}
            </p>
            <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
              {eventType === 'birthday'
                ? t.invitation.birthdaySchedule
                : t.invitation.weddingSchedule}
            </h2>
            <DecorativeDivider
              variant={theme.decorativeElements}
              primaryColor={theme.primaryColor}
              secondaryColor={theme.secondaryColor}
              className="my-5"
            />
          </motion.div>

          <div className="relative space-y-6 before:hidden sm:before:block before:absolute before:left-1/2 before:top-4 before:bottom-4 before:w-px before:-translate-x-1/2 before:bg-current before:opacity-15">
            {events.map((event, idx) => {
              const mapsHref = getGoogleMapsHref(event);
              return (
                <motion.div
                  key={event.id || `${event.event_name}-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`relative flex flex-col sm:flex-row ${
                    idx % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
                  }`}
                >
                  <div
                    className="hidden sm:flex absolute left-1/2 top-8 -translate-x-1/2 h-4 w-4 rounded-full border-2 z-10"
                    style={{
                      backgroundColor: theme.backgroundColor,
                      borderColor: theme.primaryColor,
                    }}
                  />

                  <div
                    className="w-full sm:w-[calc(50%-2rem)] rounded-3xl border p-6 sm:p-7 shadow-md"
                    style={{
                      backgroundColor: theme.surfaceColor,
                      borderColor: `${theme.primaryColor}35`,
                      boxShadow: dark
                        ? '0 14px 36px rgba(0,0,0,0.4)'
                        : `0 12px 30px ${theme.primaryColor}10`,
                    }}
                  >
                    <span
                      className="inline-block text-[11px] uppercase tracking-[0.18em] font-semibold"
                      style={{ color: theme.primaryColor }}
                    >
                      {t.invitation.eventLabel(idx + 1)}
                    </span>
                    <h3 className={`${fonts.displayClass} mt-1 text-2xl font-semibold`}>
                      {event.event_name}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm opacity-85">
                      <div className="flex items-center gap-2.5">
                        <Calendar
                          className="h-4 w-4 shrink-0"
                          style={{ color: theme.primaryColor }}
                        />
                        <span>
                          {formatWeddingDate(event.event_date, dateFormat, timezone, locale)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock
                          className="h-4 w-4 shrink-0"
                          style={{ color: theme.primaryColor }}
                        />
                        <span>{formatTimeDisplay(event.event_time, locale)}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: theme.primaryColor }}
                        />
                        <div>
                          <p className="font-semibold">{event.venue_name}</p>
                          <p className="text-xs opacity-75 leading-relaxed">{event.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <a
                        href={mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-5 py-2.5 transition-transform hover:scale-[1.02] ${getButtonClasses(
                          theme.buttonStyle
                        )}`}
                        style={{
                          backgroundColor:
                            theme.buttonStyle === 'outlined-gold'
                              ? 'transparent'
                              : `${theme.primaryColor}18`,
                          color: theme.primaryColor,
                          borderColor: `${theme.primaryColor}70`,
                        }}
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>{t.invitation.openInGoogleMaps}</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Location & Map Section */}
      {mapEnabled && (
        <section className="px-4 sm:px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center mb-10"
            >
              <p
                className="text-xs uppercase tracking-[0.22em] font-medium"
                style={{ color: theme.primaryColor }}
              >
                {t.invitation.venuesDirections}
              </p>
              <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
                {t.invitation.locationMap}
              </h2>
              <DecorativeDivider
                variant={theme.decorativeElements}
                primaryColor={theme.primaryColor}
                secondaryColor={theme.secondaryColor}
                className="my-5"
              />
            </motion.div>

            <div
              className={`grid gap-6 ${
                events.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {events.map((event, idx) => {
                const mapsHref = getGoogleMapsHref(event);
                const embedSrc = getGoogleMapsEmbedSrc(event);

                return (
                  <motion.div
                    key={`map-${event.id || idx}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="overflow-hidden rounded-3xl border shadow-lg flex flex-col"
                    style={{
                      backgroundColor: theme.surfaceColor,
                      borderColor: `${theme.primaryColor}35`,
                    }}
                  >
                    <div className="aspect-[16/10] w-full bg-stone-200/30 relative overflow-hidden">
                      <iframe
                        title={`Map for ${event.venue_name}`}
                        src={embedSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span
                          className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                          style={{ color: theme.primaryColor }}
                        >
                          {event.event_name}
                        </span>
                        <h3 className={`${fonts.displayClass} mt-1 text-2xl font-semibold`}>
                          {event.venue_name}
                        </h3>
                        <p className={`${fonts.bodyClass} mt-1.5 text-sm opacity-80 leading-relaxed`}>
                          {event.address}
                        </p>
                      </div>

                      <div>
                        <a
                          href={mapsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center justify-center gap-2 px-6 py-3 shadow-sm transition-transform hover:scale-[1.02] ${getButtonClasses(
                            theme.buttonStyle
                          )}`}
                          style={{
                            backgroundColor:
                              theme.buttonStyle === 'outlined-gold'
                                ? 'transparent'
                                : theme.primaryColor,
                            color:
                              theme.buttonStyle === 'outlined-gold'
                                ? theme.primaryColor
                                : dark
                                  ? '#120d10'
                                  : '#ffffff',
                            borderColor: theme.primaryColor,
                          }}
                        >
                          <Navigation className="h-4 w-4" />
                          <span>{t.invitation.getDirections}</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
