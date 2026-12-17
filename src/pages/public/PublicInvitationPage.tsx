import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { HeartOff, RefreshCw } from 'lucide-react';
import {
  getPublishedWeddingBySlug,
  recordWeddingPageView,
} from '@/services/weddingService';
import type { FullWeddingInvitation } from '@/types/wedding';
import { WeddingInvitationView } from '@/components/invitation/WeddingInvitationView';
import { InvitationSkeleton } from '@/components/common/LoadingSkeleton';
import { SupabaseConfigBanner } from '@/components/common/SupabaseConfigBanner';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';

export function PublicInvitationPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const [data, setData] = useState<FullWeddingInvitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const handleRefresh = useCallback(() => {
    setRefreshTick((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setErrorMessage(null);

    getPublishedWeddingBySlug(slug)
      .then((result) => {
        if (!active) return;
        setData(result);
        if (result) {
          const viewedKey = `wedding_viewed_${result.wedding.id}`;
          if (!sessionStorage.getItem(viewedKey)) {
            sessionStorage.setItem(viewedKey, '1');
            recordWeddingPageView(result.wedding.id);
          }
        }
      })
      .catch((err) => {
        if (!active) return;
        setErrorMessage(
          err instanceof Error ? err.message : t.invitation.notAvailableBody
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, refreshTick, t.invitation.notAvailableBody]);

  useDocumentMeta({
    title: data
      ? data.wedding.seo_title ||
        `${getLocalizedCoupleNames(data.wedding, locale).pairLabel} — ${data.wedding.wedding_title}`
      : t.invitation.ourInvitation,
    description: data
      ? data.wedding.seo_description || data.wedding.invitation_message
      : undefined,
    imageUrl: data
      ? data.wedding.social_image_url || data.wedding.cover_image_url
      : undefined,
  });

  if (loading) {
    return <InvitationSkeleton />;
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center p-6">
        <div className="max-w-lg w-full space-y-4">
          <SupabaseConfigBanner />
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-700 hover:underline cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            {t.common.refresh}
          </button>
        </div>
      </div>
    );
  }

  if (errorMessage || !data) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-lg">
          <HeartOff className="mx-auto h-10 w-10 text-amber-700/70 mb-3" />
          <h1 className="font-royal-display text-3xl font-bold text-stone-900">
            {t.invitation.notAvailableTitle}
          </h1>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            {errorMessage || t.invitation.notAvailableBody}
          </p>
          <button
            type="button"
            onClick={handleRefresh}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-2.5 text-xs font-semibold tracking-wider text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {t.common.refresh}
          </button>
        </div>
      </div>
    );
  }

  return <WeddingInvitationView data={data} isPreview={false} startOpened={false} />;
}
