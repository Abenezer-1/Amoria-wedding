import type { UseFormReturn } from 'react-hook-form';
import { Check, Palette, Sparkles } from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import type { BackgroundEffect, TemplateKey } from '@/types/wedding';
import {
  BACKGROUND_EFFECT_OPTIONS,
  BUTTON_STYLE_OPTIONS,
  DECORATIVE_ELEMENT_OPTIONS,
  FONT_COMBINATIONS,
  getTemplatesForEventType,
  isDarkTheme,
  THEME_PRESETS,
} from '@/utils/themes';
import { useLanguage } from '@/context/LanguageContext';
import { InvitationBackgroundEffect } from '@/components/invitation/InvitationBackgroundEffect';

interface Props {
  form: UseFormReturn<WeddingFormValues>;
}

const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function ThemeDesignSection({ form }: Props) {
  const { locale, t } = useLanguage();
  const { register, watch, setValue } = form;
  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';
  const availableTemplates = getTemplatesForEventType(eventType);
  const selectedTemplate = watch('template_key');
  const themeSettings = watch('theme_settings');
  const selectedEffect: BackgroundEffect =
    themeSettings?.backgroundEffect ??
    THEME_PRESETS[selectedTemplate]?.defaults.backgroundEffect ??
    'champagne-shimmer';
  const activeColors = {
    primaryColor: themeSettings?.primaryColor ?? '#b8893a',
    secondaryColor: themeSettings?.secondaryColor ?? '#7c5a27',
    backgroundColor: themeSettings?.backgroundColor ?? '#fdf9f1',
    textColor: themeSettings?.textColor ?? '#2c2218',
  };
  const previewDark = isDarkTheme(
    {
      ...(THEME_PRESETS[selectedTemplate]?.defaults ??
        THEME_PRESETS['classic-royal'].defaults),
      ...themeSettings,
    },
    selectedTemplate
  );

  const handleSelectTemplate = (key: TemplateKey) => {
    const preset = THEME_PRESETS[key];
    setValue('template_key', key, { shouldDirty: true });
    setValue('theme_settings', { ...preset.defaults }, { shouldDirty: true });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-stone-900">{t.wizard.designSectionTitle}</h3>
        <p className="text-sm text-stone-500">{t.wizard.designSectionDesc}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {availableTemplates.map((preset) => {
          const key = preset.key;
          const localizedTheme = t.home.themes[key];
          const active = selectedTemplate === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectTemplate(key)}
              className={`group rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                active
                  ? 'border-amber-600 ring-2 ring-amber-500/20 bg-amber-50/30'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div
                className="relative h-24 w-full rounded-xl border border-black/10 p-3 flex flex-col justify-between overflow-hidden"
                style={{ background: preset.previewGradient }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] uppercase tracking-[0.16em] font-semibold"
                    style={{ color: preset.defaults.primaryColor }}
                  >
                    {localizedTheme.name}
                  </span>
                  {active && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-700 text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p
                  className={`${
                    FONT_COMBINATIONS[preset.defaults.fontCombination].displayClass
                  } text-xl font-semibold`}
                  style={{ color: preset.defaults.textColor }}
                >
                  {isBirthday
                    ? locale === 'am'
                      ? 'ዳዊት በቀለ • 25ኛ ዓመት'
                      : 'Dawit • Turns 25'
                    : locale === 'am'
                      ? 'አበበ እና አልማዝ'
                      : 'Abebe & Almaz'}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-stone-900">{localizedTheme.name}</p>
                <div className="flex items-center gap-1">
                  {[
                    preset.defaults.primaryColor,
                    preset.defaults.secondaryColor,
                    preset.defaults.backgroundColor,
                  ].map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-0.5 text-xs text-stone-500 leading-relaxed">
                {localizedTheme.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900">
            <Palette className="h-4 w-4 text-amber-700" />
            {t.wizard.colorCustomization}
          </span>
          <button
            type="button"
            onClick={() => handleSelectTemplate(selectedTemplate)}
            className="text-xs font-medium text-amber-800 hover:underline cursor-pointer"
          >
            {t.wizard.resetDefaults}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {(
            [
              ['primaryColor', t.wizard.colorLabels.primaryColor],
              ['secondaryColor', t.wizard.colorLabels.secondaryColor],
              ['backgroundColor', t.wizard.colorLabels.backgroundColor],
              ['surfaceColor', t.wizard.colorLabels.surfaceColor],
              ['textColor', t.wizard.colorLabels.textColor],
            ] as const
          ).map(([field, title]) => (
            <label
              key={field}
              className="flex flex-col gap-1.5 rounded-xl border border-stone-200 p-2.5 cursor-pointer hover:bg-stone-50"
            >
              <span className="text-[11px] font-semibold text-stone-600">{title}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  {...register(`theme_settings.${field}`)}
                  className="h-7 w-9 rounded border-0 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-stone-500">
                  {themeSettings?.[field]}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>{t.wizard.fontCombination}</label>
          <select
            {...register('theme_settings.fontCombination')}
            className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none"
          >
            {Object.entries(FONT_COMBINATIONS).map(([key, info]) => (
              <option key={key} value={key}>
                {info.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>{t.wizard.buttonStyle}</label>
          <select
            {...register('theme_settings.buttonStyle')}
            className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none"
          >
            {BUTTON_STYLE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>{t.wizard.decorativeElements}</label>
          <select
            {...register('theme_settings.decorativeElements')}
            className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none"
          >
            {DECORATIVE_ELEMENT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Animated Background Effect Selector */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900">
            <Sparkles className="h-4 w-4 text-amber-700" />
            {t.wizard.backgroundEffectTitle}
          </span>
          <p className="mt-1 text-xs text-stone-500">{t.wizard.backgroundEffectDesc}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BACKGROUND_EFFECT_OPTIONS.map((opt) => {
            const active = selectedEffect === opt.value;
            const localizedEffect = t.wizard.backgroundEffects[opt.value];
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setValue('theme_settings.backgroundEffect', opt.value, {
                    shouldDirty: true,
                  })
                }
                className={`group rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-amber-600 ring-2 ring-amber-500/20 bg-amber-50/40'
                    : 'border-stone-200 bg-white hover:border-stone-300'
                }`}
              >
                <div
                  className="relative h-20 w-full rounded-lg border border-black/10 overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: activeColors.backgroundColor }}
                >
                  <InvitationBackgroundEffect
                    effect={opt.value}
                    primaryColor={activeColors.primaryColor}
                    secondaryColor={activeColors.secondaryColor}
                    isDark={previewDark}
                    contained
                  />
                  <span
                    className="relative z-10 text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-xs"
                    style={{
                      color: activeColors.textColor,
                      borderColor: `${activeColors.primaryColor}45`,
                      backgroundColor: previewDark
                        ? 'rgba(0,0,0,0.35)'
                        : 'rgba(255,255,255,0.65)',
                    }}
                  >
                    {localizedEffect.name}
                  </span>
                  {active && (
                    <span className="absolute top-2 right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-amber-700 text-white shadow-xs">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-xs font-semibold text-stone-900">
                  {localizedEffect.name}
                </p>
                <p className="mt-0.5 text-[11px] text-stone-500 leading-snug">
                  {localizedEffect.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
