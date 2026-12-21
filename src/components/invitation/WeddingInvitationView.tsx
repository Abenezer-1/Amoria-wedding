import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronDown, Heart, Quote, Sparkles } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { FullWeddingInvitation } from '@/types/wedding';
import {
  FONT_COMBINATIONS,
  getButtonClasses,
  isDarkTheme,
  resolveThemeSettings,
} from '@/utils/themes';
import { formatTimeDisplay, formatWeddingDate } from '@/utils/date';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { CornerFloral, DecorativeDivider } from './DecorativeOrnament';
import { OpeningEnvelopeScreen } from './OpeningEnvelopeScreen';
import { CountdownSection } from './CountdownSection';
import { PhotoGallery } from './PhotoGallery';
import { ScheduleAndMapSection } from './ScheduleAndMapSection';
import { MusicPlayer } from './MusicPlayer';
import { RsvpSection } from './RsvpSection';
import { InvitationBackgroundEffect } from './InvitationBackgroundEffect';

interface WeddingInvitationViewProps {
  data: FullWeddingInvitation;
  isPreview?: boolean;
  startOpened?: boolean;
}

export function WeddingInvitationView({
  data,
  isPreview = false,
  startOpened = false,
}: WeddingInvitationViewProps) {
  const { wedding, photos, events, music } = data;
  const { locale, t } = useLanguage();
  const eventType = wedding.event_type === 'birthday' ? 'birthday' : 'wedding';
  const isBirthday = eventType === 'birthday';
  const { groomName, brideName, pairLabel } = getLocalizedCoupleNames(wedding, locale);
  const [isOpened, setIsOpened] = useState(startOpened);
  const [musicGestureTriggered, setMusicGestureTriggered] = useState(startOpened);
  const mainRef = useRef<HTMLElement | null>(null);
  const scrollCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      scrollCleanupRef.current?.();
    };
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;

    scrollCleanupRef.current?.();

    const scrollTargetIntoView = (behavior: ScrollBehavior) => {
      target.scrollIntoView({ behavior, block: 'start' });
    };

    scrollTargetIntoView('smooth');

    // Keep target aligned if gallery images finish loading during/after scroll
    let userInterrupted = false;
    const cancel = () => {
      userInterrupted = true;
      cleanup();
    };

    let lastHeight = mainRef.current?.getBoundingClientRect().height ?? 0;

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && mainRef.current
        ? new ResizeObserver((entries) => {
            const nextHeight = entries[0]?.contentRect.height ?? 0;
            if (Math.abs(nextHeight - lastHeight) < 2) return;
            lastHeight = nextHeight;
            if (!userInterrupted) {
              scrollTargetIntoView('smooth');
            }
          })
        : null;

    if (resizeObserver && mainRef.current) {
      resizeObserver.observe(mainRef.current);
    }

    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });

    const timeoutId = window.setTimeout(() => {
      if (!userInterrupted) {
        const rect = target.getBoundingClientRect();
        if (Math.abs(rect.top) > 96) {
          scrollTargetIntoView('smooth');
        }
      }
      cleanup();
    }, 1800);

    function cleanup() {
      window.clearTimeout(timeoutId);
      resizeObserver?.disconnect();
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      scrollCleanupRef.current = null;
    }

    scrollCleanupRef.current = cleanup;
  };

  const theme = resolveThemeSettings(wedding.template_key, wedding.theme_settings);
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, wedding.template_key);

  const formattedDate = formatWeddingDate(
    wedding.wedding_date,
    wedding.date_format,
    wedding.timezone,
    locale
  );

  const heroImage =
    wedding.cover_image_url ||
    photos.find((p) => p.is_featured)?.image_url ||
    photos.find((p) => p.category === 'cover')?.image_url ||
    photos[0]?.image_url ||
    '';

  const groomPhoto = photos.find((p) => p.category === 'groom')?.image_url;
  const bridePhoto = photos.find((p) => p.category === 'bride')?.image_url;

  const activeMusicUrl =
    wedding.music_enabled && (music?.audio_url || wedding.music_url)
      ? music?.audio_url || wedding.music_url || ''
      : '';

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setMusicGestureTriggered(true);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden transition-colors duration-500 relative isolate"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      {/* Ambient animated background effect */}
      {isOpened && (
        <InvitationBackgroundEffect
          effect={theme.backgroundEffect}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          isDark={dark}
        />
      )}

      {/* Subtle floating language toggle */}
      {isOpened && (
        <div className={`fixed right-4 z-40 ${isPreview ? 'top-16' : 'top-4'}`}>
          <LanguageSwitcher
            variant="invitation"
            accentColor={theme.primaryColor}
            surfaceColor={theme.surfaceColor}
            textColor={theme.textColor}
          />
        </div>
      )}

      {/* Section 1: Opening Envelope Screen */}
      <AnimatePresence>
        {!isOpened && (
          <OpeningEnvelopeScreen
            eventType={eventType}
            celebrantAge={wedding.celebrant_age}
            groomName={groomName}
            brideName={brideName}
            weddingTitle={wedding.wedding_title}
            weddingDate={wedding.wedding_date}
            timezone={wedding.timezone}
            dateFormat={wedding.date_format}
            introMessage={wedding.intro_message}
            hasMusic={Boolean(activeMusicUrl)}
            templateKey={wedding.template_key}
            theme={theme}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Main Invitation Body */}
      {isOpened && (
        <motion.main
          ref={mainRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          {/* Section 2: Hero Section */}
          <section className="relative min-h-[92vh] flex items-center justify-center px-4 sm:px-6 py-16 overflow-hidden">
            {heroImage ? (
              <>
                <motion.img
                  src={heroImage}
                  alt={pairLabel}
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.8, ease: 'easeOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: dark
                      ? 'linear-gradient(180deg, rgba(18,13,16,0.58) 0%, rgba(18,13,16,0.72) 55%, rgba(18,13,16,0.96) 100%)'
                      : `linear-gradient(180deg, rgba(20,15,12,0.45) 0%, rgba(20,15,12,0.52) 60%, ${theme.backgroundColor} 100%)`,
                  }}
                />
              </>
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${theme.primaryColor}25 0%, ${theme.backgroundColor} 75%)`,
                }}
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className={`relative z-10 mx-auto max-w-3xl text-center ${
                heroImage ? 'text-white' : ''
              }`}
            >
              {wedding.family_names && (
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] opacity-90 mb-3">
                  {wedding.family_names}
                </p>
              )}

              <p
                className="text-xs sm:text-sm uppercase tracking-[0.24em] font-medium"
                style={{
                  color: heroImage ? '#f5e4bc' : theme.primaryColor,
                }}
              >
                {wedding.wedding_title}
              </p>

              <h1
                className={`${fonts.displayClass} mt-5 text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.08] tracking-tight drop-shadow-sm`}
              >
                {isBirthday ? (
                  <span className="block">{groomName}</span>
                ) : (
                  <>
                    <span className="block sm:inline">{groomName}</span>
                    <span
                      className={`${fonts.scriptClass} mx-3 sm:mx-5 block sm:inline text-4xl sm:text-6xl font-normal`}
                      style={{ color: heroImage ? '#e8c476' : theme.primaryColor }}
                    >
                      &amp;
                    </span>
                    <span className="block sm:inline">{brideName}</span>
                  </>
                )}
              </h1>

              {isBirthday && wedding.celebrant_age && wedding.celebrant_age > 0 && (
                <div className="mt-4">
                  <span
                    className="inline-flex items-center rounded-full border px-4 py-1 text-xs uppercase tracking-[0.2em] font-semibold backdrop-blur-xs"
                    style={{
                      borderColor: heroImage ? 'rgba(255,255,255,0.45)' : `${theme.primaryColor}55`,
                      backgroundColor: heroImage ? 'rgba(0,0,0,0.3)' : `${theme.primaryColor}14`,
                      color: heroImage ? '#f5e4bc' : theme.primaryColor,
                    }}
                  >
                    {t.invitation.birthdayTurningAge(wedding.celebrant_age)}
                  </span>
                </div>
              )}

              <DecorativeDivider
                variant={theme.decorativeElements}
                primaryColor={heroImage ? '#e8c476' : theme.primaryColor}
                secondaryColor={heroImage ? '#d8b774' : theme.secondaryColor}
                className="my-6"
              />

              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/25 bg-black/25 px-6 py-2.5 backdrop-blur-md text-xs sm:text-sm tracking-wider">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 opacity-85" />
                  {formattedDate}
                </span>
                {wedding.wedding_start_time && (
                  <>
                    <span className="opacity-50">•</span>
                    <span>{formatTimeDisplay(wedding.wedding_start_time, locale)}</span>
                  </>
                )}
              </div>

              {wedding.intro_message && (
                <p
                  className={`${fonts.bodyClass} mt-6 max-w-xl mx-auto text-sm sm:text-base leading-relaxed opacity-90`}
                >
                  {wedding.intro_message}
                </p>
              )}

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {wedding.rsvp_enabled && (
                  <a
                    href="#rsvp"
                    onClick={(e) => scrollToSection(e, 'rsvp')}
                    className={`inline-flex items-center gap-2 px-7 py-3 shadow-lg transition-transform hover:scale-105 ${getButtonClasses(
                      theme.buttonStyle
                    )}`}
                    style={{
                      backgroundColor: theme.primaryColor,
                      color: dark ? '#120d10' : '#ffffff',
                    }}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>{t.invitation.rsvpNow}</span>
                  </a>
                )}
                <a
                  href="#invitation-message"
                  onClick={(e) => scrollToSection(e, 'invitation-message')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs tracking-wider backdrop-blur-xs hover:bg-white/20 transition-colors"
                >
                  <span>{t.invitation.exploreDetails}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </section>

          {/* Section 3: Wedding Message & Couple Story */}
          <section id="invitation-message" className="px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto max-w-3xl rounded-[2rem] border p-8 sm:p-14 text-center shadow-lg overflow-hidden"
              style={{
                backgroundColor: theme.surfaceColor,
                borderColor: `${theme.primaryColor}35`,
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
                position="bottom-right"
              />

              <p
                className="text-xs uppercase tracking-[0.22em] font-medium"
                style={{ color: theme.primaryColor }}
              >
                {t.invitation.withJoyBlessings}
              </p>
              <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
                {isBirthday ? t.invitation.birthdayInvitationTitle : t.invitation.ourInvitation}
              </h2>
              <DecorativeDivider
                variant={theme.decorativeElements}
                primaryColor={theme.primaryColor}
                secondaryColor={theme.secondaryColor}
                className="my-5"
              />

              <p
                className={`${fonts.bodyClass} text-base sm:text-lg leading-relaxed opacity-90 whitespace-pre-line`}
              >
                {wedding.invitation_message}
              </p>

              {isBirthday ? (
                (wedding.groom_description || groomPhoto) && (
                  <div className="mt-10 mx-auto max-w-md text-center">
                    <div
                      className="rounded-2xl border p-6"
                      style={{ borderColor: `${theme.primaryColor}25` }}
                    >
                      {groomPhoto && (
                        <img
                          src={groomPhoto}
                          alt={groomName}
                          loading="lazy"
                          className="mx-auto mb-4 h-28 w-28 rounded-full object-cover border-2"
                          style={{ borderColor: theme.primaryColor }}
                        />
                      )}
                      <p
                        className="text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: theme.primaryColor }}
                      >
                        {t.invitation.birthdayCelebrant}
                      </p>
                      <h3 className={`${fonts.displayClass} mt-1 text-2xl font-semibold`}>
                        {groomName}
                      </h3>
                      {wedding.groom_description && (
                        <p className={`${fonts.bodyClass} mt-2 text-sm opacity-75 leading-relaxed`}>
                          {wedding.groom_description}
                        </p>
                      )}
                    </div>
                  </div>
                )
              ) : (
                (wedding.groom_description || wedding.bride_description) && (
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
                    <div
                      className="rounded-2xl border p-6"
                      style={{ borderColor: `${theme.primaryColor}25` }}
                    >
                      {groomPhoto && (
                        <img
                          src={groomPhoto}
                          alt={groomName}
                          loading="lazy"
                          className="mx-auto mb-4 h-24 w-24 rounded-full object-cover border-2"
                          style={{ borderColor: theme.primaryColor }}
                        />
                      )}
                      <p
                        className="text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: theme.primaryColor }}
                      >
                        {t.invitation.theGroom}
                      </p>
                      <h3 className={`${fonts.displayClass} mt-1 text-2xl font-semibold`}>
                        {groomName}
                      </h3>
                      {wedding.groom_description && (
                        <p className={`${fonts.bodyClass} mt-2 text-sm opacity-75 leading-relaxed`}>
                          {wedding.groom_description}
                        </p>
                      )}
                    </div>

                    <div
                      className="rounded-2xl border p-6"
                      style={{ borderColor: `${theme.primaryColor}25` }}
                    >
                      {bridePhoto && (
                        <img
                          src={bridePhoto}
                          alt={brideName}
                          loading="lazy"
                          className="mx-auto mb-4 h-24 w-24 rounded-full object-cover border-2"
                          style={{ borderColor: theme.primaryColor }}
                        />
                      )}
                      <p
                        className="text-[11px] uppercase tracking-[0.18em]"
                        style={{ color: theme.primaryColor }}
                      >
                        {t.invitation.theBride}
                      </p>
                      <h3 className={`${fonts.displayClass} mt-1 text-2xl font-semibold`}>
                        {brideName}
                      </h3>
                      {wedding.bride_description && (
                        <p className={`${fonts.bodyClass} mt-2 text-sm opacity-75 leading-relaxed`}>
                          {wedding.bride_description}
                        </p>
                      )}
                    </div>
                  </div>
                )
              )}

              {wedding.love_story && (
                <div
                  className="mt-10 pt-8 border-t"
                  style={{ borderColor: `${theme.primaryColor}25` }}
                >
                  <p
                    className="text-xs uppercase tracking-[0.2em] font-medium"
                    style={{ color: theme.primaryColor }}
                  >
                    {isBirthday ? t.invitation.birthdayStory : t.invitation.ourLoveStory}
                  </p>
                  <p
                    className={`${fonts.bodyClass} mt-4 text-sm sm:text-base leading-relaxed opacity-85 whitespace-pre-line`}
                  >
                    {wedding.love_story}
                  </p>
                </div>
              )}

              {wedding.quote_text && (
                <blockquote
                  className="mt-10 rounded-2xl p-6 sm:p-8 border"
                  style={{
                    backgroundColor: `${theme.primaryColor}0d`,
                    borderColor: `${theme.primaryColor}30`,
                  }}
                >
                  <Quote
                    className="mx-auto h-5 w-5 mb-3 opacity-70"
                    style={{ color: theme.primaryColor }}
                  />
                  <p className={`${fonts.bodyClass} italic text-base sm:text-lg leading-relaxed`}>
                    &ldquo;{wedding.quote_text}&rdquo;
                  </p>
                  {wedding.quote_author && (
                    <footer
                      className="mt-3 text-xs uppercase tracking-[0.18em] font-semibold opacity-80"
                      style={{ color: theme.primaryColor }}
                    >
                      — {wedding.quote_author}
                    </footer>
                  )}
                </blockquote>
              )}
            </motion.div>
          </section>

          {/* Section 5: Wedding Countdown */}
          {wedding.countdown_enabled && (
            <CountdownSection
              eventType={eventType}
              weddingDate={wedding.wedding_date}
              weddingStartTime={wedding.wedding_start_time}
              timezone={wedding.timezone}
              groomName={groomName}
              brideName={brideName}
              templateKey={wedding.template_key}
              theme={theme}
            />
          )}

          {/* Section 4: Photo Gallery */}
          {wedding.gallery_enabled && photos.length > 0 && (
            <PhotoGallery
              photos={photos}
              templateKey={wedding.template_key}
              theme={theme}
            />
          )}

          {/* Section 6 & 7: Schedule & Map */}
          <ScheduleAndMapSection
            eventType={eventType}
            events={events}
            timezone={wedding.timezone}
            dateFormat={wedding.date_format}
            mapEnabled={wedding.map_enabled}
            templateKey={wedding.template_key}
            theme={theme}
          />

          {/* Section 9: RSVP */}
          {wedding.rsvp_enabled && (
            <RsvpSection
              eventType={eventType}
              weddingId={wedding.id}
              groomName={groomName}
              brideName={brideName}
              isPreview={isPreview}
              templateKey={wedding.template_key}
              theme={theme}
            />
          )}

          {/* Section 10: Final Invitation Footer */}
          <footer
            className="relative px-4 sm:px-6 py-20 text-center border-t overflow-hidden"
            style={{
              borderColor: `${theme.primaryColor}25`,
              background: `linear-gradient(180deg, transparent 0%, ${theme.primaryColor}12 100%)`,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-2xl space-y-5"
            >
              <Sparkles
                className="mx-auto h-6 w-6 opacity-80"
                style={{ color: theme.primaryColor }}
              />

              {wedding.closing_message && (
                <p className={`${fonts.bodyClass} text-base sm:text-lg leading-relaxed opacity-85`}>
                  {wedding.closing_message}
                </p>
              )}

              <h2 className={`${fonts.displayClass} text-3xl sm:text-5xl font-semibold pt-2`}>
                {isBirthday ? (
                  groomName
                ) : (
                  <>
                    {groomName}{' '}
                    <span
                      className={`${fonts.scriptClass} font-normal mx-1`}
                      style={{ color: theme.primaryColor }}
                    >
                      &amp;
                    </span>{' '}
                    {brideName}
                  </>
                )}
              </h2>

              <p className="text-sm uppercase tracking-[0.2em] opacity-75">{formattedDate}</p>

              {wedding.family_names && (
                <p className="text-xs uppercase tracking-[0.18em] opacity-65">
                  {wedding.family_names}
                </p>
              )}

              <DecorativeDivider
                variant={theme.decorativeElements}
                primaryColor={theme.primaryColor}
                secondaryColor={theme.secondaryColor}
                className="py-2"
              />

              <p className={`${fonts.scriptClass} text-3xl`} style={{ color: theme.primaryColor }}>
                {wedding.thank_you_message || t.invitation.defaultThankYou}
              </p>

              <div className="pt-4 flex flex-col items-center">
                <div
                  className="inline-flex flex-col items-center gap-2.5 rounded-2xl border bg-white p-4 shadow-sm"
                  style={{ borderColor: `${theme.primaryColor}35` }}
                >
                  <QRCodeSVG
                    value={`${pairLabel}\n${formattedDate}`}
                    size={128}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#1c1917"
                  />
                  <div className="text-center leading-tight">
                    <p className="text-xs font-semibold text-stone-800">{pairLabel}</p>
                    <p className="text-[11px] text-stone-500 mt-0.5">{formattedDate}</p>
                  </div>
                </div>
              </div>

              {isPreview && (
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs opacity-70 hover:opacity-100 cursor-pointer"
                  style={{ borderColor: `${theme.primaryColor}50` }}
                >
                  {t.invitation.replayEnvelope}
                </button>
              )}
            </motion.div>
          </footer>
        </motion.main>
      )}

      {/* Section 8: Floating Background Music Player */}
      {activeMusicUrl && (
        <MusicPlayer
          audioUrl={activeMusicUrl}
          trackTitle={music?.title || t.invitation.defaultMusicTitle}
          volume={music?.volume ?? wedding.music_volume ?? 0.6}
          loop={music?.loop_enabled ?? wedding.music_loop ?? true}
          shouldAutoStartAfterGesture={musicGestureTriggered}
          slug={wedding.slug || 'preview'}
          templateKey={wedding.template_key}
          theme={theme}
        />
      )}
    </div>
  );
}
