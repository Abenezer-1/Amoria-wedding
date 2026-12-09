import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { TemplateKey, ThemeSettings, WeddingPhoto } from '@/types/wedding';
import { FONT_COMBINATIONS, isDarkTheme } from '@/utils/themes';
import { useLanguage } from '@/context/LanguageContext';
import { DecorativeDivider } from './DecorativeOrnament';

interface PhotoGalleryProps {
  photos: WeddingPhoto[];
  templateKey: TemplateKey;
  theme: ThemeSettings;
}

export function PhotoGallery({ photos, templateKey, theme }: PhotoGalleryProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const fonts = FONT_COMBINATIONS[theme.fontCombination];
  const dark = isDarkTheme(theme, templateKey);

  const visiblePhotos = photos.filter((p) => Boolean(p.image_url));

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  if (visiblePhotos.length === 0) return null;

  const currentPhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p
            className="text-xs uppercase tracking-[0.22em] font-medium"
            style={{ color: theme.primaryColor }}
          >
            {t.invitation.capturedMoments}
          </p>
          <h2 className={`${fonts.displayClass} mt-2 text-3xl sm:text-4xl font-semibold`}>
            {t.invitation.photoGallery}
          </h2>
          <DecorativeDivider
            variant={theme.decorativeElements}
            primaryColor={theme.primaryColor}
            secondaryColor={theme.secondaryColor}
            className="my-5"
          />
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {visiblePhotos.map((photo, index) => {
            const photoKey = photo.id || `${photo.image_url}-${index}`;
            const isLoaded = Boolean(loadedMap[photoKey]);
            return (
              <motion.button
                key={photoKey}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
                onClick={() => setActiveIndex(index)}
                className={`group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border text-left shadow-sm focus:outline-none cursor-pointer ${
                  isLoaded ? '' : 'min-h-[220px]'
                }`}
                style={{
                  backgroundColor: theme.surfaceColor,
                  borderColor: `${theme.primaryColor}30`,
                }}
              >
                <img
                  src={photo.image_url}
                  alt={photo.caption || `Wedding moment ${index + 1}`}
                  onLoad={() => setLoadedMap((prev) => ({ ...prev, [photoKey]: true }))}
                  onError={() => setLoadedMap((prev) => ({ ...prev, [photoKey]: true }))}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="self-end rounded-full bg-black/45 p-2 text-white backdrop-blur-xs">
                    <Expand className="h-4 w-4" />
                  </div>
                  {photo.caption && (
                    <p className="text-xs sm:text-sm text-white font-medium leading-snug">
                      {photo.caption}
                    </p>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 z-20 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20 transition-colors"
              aria-label={t.common.close}
            >
              <X className="h-5 w-5" />
            </button>

            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    );
                  }}
                  className="absolute left-3 sm:left-6 z-20 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors"
                  aria-label={t.common.previous}
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % visiblePhotos.length);
                  }}
                  className="absolute right-3 sm:right-6 z-20 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 transition-colors"
                  aria-label={t.common.next}
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={currentPhoto.image_url}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-4xl flex flex-col items-center"
            >
              <img
                src={currentPhoto.image_url}
                alt={currentPhoto.caption || 'Wedding gallery photo'}
                className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <div
                className={`mt-4 text-center px-4 ${
                  dark ? 'text-stone-200' : 'text-stone-100'
                }`}
              >
                {currentPhoto.caption && (
                  <p className={`${fonts.bodyClass} text-sm sm:text-base`}>
                    {currentPhoto.caption}
                  </p>
                )}
                <p className="mt-1 text-xs text-stone-400">
                  {activeIndex + 1} / {visiblePhotos.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
