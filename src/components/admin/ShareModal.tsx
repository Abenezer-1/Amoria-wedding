import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MessageCircle, Share2, X } from 'lucide-react';
import { useState } from 'react';
import type { Wedding } from '@/types/wedding';
import {
  buildWhatsAppShareMessage,
  copyToClipboard,
  getPublicInvitationUrl,
  getWhatsAppShareUrl,
  shareInvitationNativeOrCopy,
} from '@/utils/share';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';

interface ShareModalProps {
  wedding: Wedding | null;
  onClose: () => void;
}

export function ShareModal({ wedding, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const { locale, t } = useLanguage();

  if (!wedding) return null;

  const publicUrl = getPublicInvitationUrl(wedding.slug);
  const { groomName, brideName, pairLabel } = getLocalizedCoupleNames(wedding, locale);
  const whatsappUrl = getWhatsAppShareUrl(
    groomName,
    brideName,
    publicUrl,
    locale
  );
  const messagePreview = buildWhatsAppShareMessage(
    groomName,
    brideName,
    publicUrl,
    locale
  );

  const handleCopy = async () => {
    const ok = await copyToClipboard(publicUrl);
    if (ok) {
      setCopied(true);
      showToast(t.admin.copied, 'success');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    const result = await shareInvitationNativeOrCopy({
      title: wedding.wedding_title,
      groomName,
      brideName,
      url: publicUrl,
      locale,
    });
    if (result === 'copied') {
      showToast(t.admin.copied, 'success');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-950/50 backdrop-blur-xs"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="relative z-10 w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-stone-900">
                {t.admin.shareTitle}
              </h3>
              <p className="text-sm text-stone-500 mt-0.5">
                {pairLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-stone-400 hover:text-stone-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {wedding.status !== 'published' && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
              {t.admin.shareDraftWarning(wedding.status)}
            </div>
          )}

          <div className="mt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              {t.admin.publicUrlLabel}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="flex-1 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-700 outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-800 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? t.admin.copied : t.admin.copy}</span>
              </button>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              {t.admin.whatsappPreviewLabel}
            </label>
            <pre className="whitespace-pre-wrap rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs text-stone-700 font-sans leading-relaxed">
              {messagePreview}
            </pre>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.admin.shareOnWhatsapp}</span>
            </a>

            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.admin.nativeShare}</span>
            </button>

            <a
              href={`/w/${wedding.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t.admin.openPublicPage}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
