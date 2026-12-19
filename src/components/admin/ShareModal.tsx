import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  Lock,
  MessageCircle,
  RefreshCw,
  Share2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { Wedding } from '@/types/wedding';
import {
  buildHostDashboardShareMessage,
  buildWhatsAppShareMessage,
  copyToClipboard,
  getHostDashboardUrl,
  getHostDashboardWhatsAppUrl,
  getPublicInvitationUrl,
  getWhatsAppShareUrl,
  shareInvitationNativeOrCopy,
} from '@/utils/share';
import { regenerateHostDashboardToken } from '@/services/weddingService';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';

interface ShareModalProps {
  wedding: Wedding | null;
  onClose: () => void;
  onWeddingUpdated?: (updated: Wedding) => void;
}

export function ShareModal({ wedding, onClose, onWeddingUpdated }: ShareModalProps) {
  const [copiedPublic, setCopiedPublic] = useState(false);
  const [copiedHost, setCopiedHost] = useState(false);
  const [copiedBoth, setCopiedBoth] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const { showToast } = useToast();
  const { locale, t } = useLanguage();

  if (!wedding) return null;

  const publicUrl = getPublicInvitationUrl(wedding.slug);
  const hostUrl = wedding.host_dashboard_token
    ? getHostDashboardUrl(wedding.host_dashboard_token)
    : '';
  const eventType = wedding.event_type ?? 'wedding';
  const { groomName, brideName, pairLabel } = getLocalizedCoupleNames(wedding, locale);

  const whatsappUrl = getWhatsAppShareUrl(
    groomName,
    brideName,
    publicUrl,
    locale,
    eventType
  );
  const messagePreview = buildWhatsAppShareMessage(
    groomName,
    brideName,
    publicUrl,
    locale,
    eventType
  );
  const hostWhatsappUrl = hostUrl
    ? getHostDashboardWhatsAppUrl(
        groomName,
        brideName,
        publicUrl,
        hostUrl,
        locale,
        eventType
      )
    : '';

  const handleCopyPublic = async () => {
    const ok = await copyToClipboard(publicUrl);
    if (ok) {
      setCopiedPublic(true);
      showToast(t.admin.copied, 'success');
      setTimeout(() => setCopiedPublic(false), 2000);
    }
  };

  const handleCopyHost = async () => {
    if (!hostUrl) return;
    const ok = await copyToClipboard(hostUrl);
    if (ok) {
      setCopiedHost(true);
      showToast(t.admin.copied, 'success');
      setTimeout(() => setCopiedHost(false), 2000);
    }
  };

  const handleCopyBoth = async () => {
    if (!hostUrl) return;
    const combined = buildHostDashboardShareMessage(
      groomName,
      brideName,
      publicUrl,
      hostUrl,
      locale,
      eventType
    );
    const ok = await copyToClipboard(combined);
    if (ok) {
      setCopiedBoth(true);
      showToast(t.admin.copiedBothLinks, 'success');
      setTimeout(() => setCopiedBoth(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    const result = await shareInvitationNativeOrCopy({
      title: wedding.wedding_title,
      groomName,
      brideName,
      url: publicUrl,
      locale,
      eventType,
    });
    if (result === 'copied') {
      showToast(t.admin.copied, 'success');
    }
  };

  const handleRegenerateHostLink = async () => {
    setRegenerating(true);
    try {
      const updated = await regenerateHostDashboardToken(wedding.id);
      onWeddingUpdated?.(updated);
      showToast(t.admin.hostLinkRegenerated, 'success');
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to regenerate host link.',
        'error'
      );
    } finally {
      setRegenerating(false);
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
          className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-stone-900">
                {t.admin.shareTitle}
              </h3>
              <p className="text-sm text-stone-500 mt-0.5">{pairLabel}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {wedding.status !== 'published' && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800">
              {t.admin.shareDraftWarning(wedding.status)}
            </div>
          )}

          {/* Link 1: Public Guest Invitation Link */}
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
                onClick={handleCopyPublic}
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
              >
                {copiedPublic ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copiedPublic ? t.admin.copied : t.admin.copy}</span>
              </button>
            </div>
          </div>

          {/* Link 2: Private Inviter Hospitality Dashboard Link */}
          {hostUrl && (
            <div className="mt-5 rounded-2xl border border-amber-200/90 bg-amber-50/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-900">
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.admin.hostDashboardUrlLabel}</span>
                </label>
                <button
                  type="button"
                  disabled={regenerating}
                  onClick={handleRegenerateHostLink}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 hover:underline disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${regenerating ? 'animate-spin' : ''}`}
                  />
                  <span>{t.admin.regenerateHostLink}</span>
                </button>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {t.admin.hostDashboardHint}
              </p>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={hostUrl}
                  className="flex-1 rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-xs sm:text-sm text-stone-700 outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyHost}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-700 px-3.5 py-2 text-xs sm:text-sm font-medium text-white hover:bg-amber-800 transition-colors cursor-pointer shrink-0"
                >
                  {copiedHost ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copiedHost ? t.admin.copied : t.admin.copy}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyBoth}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
                >
                  {copiedBoth ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedBoth ? t.admin.copiedBothLinks : t.admin.copyBothLinks}</span>
                </button>

                <a
                  href={hostWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t.admin.sendBothWhatsapp}</span>
                </a>

                <a
                  href={`/host/${wedding.host_dashboard_token}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100/60 transition-colors"
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  <span>{t.admin.openHostDashboard}</span>
                </a>
              </div>
            </div>
          )}

          <div className="mt-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              {t.admin.whatsappPreviewLabel}
            </label>
            <pre className="whitespace-pre-wrap rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs text-stone-700 font-sans leading-relaxed">
              {messagePreview}
            </pre>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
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
