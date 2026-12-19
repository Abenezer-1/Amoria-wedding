import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Heart,
  Lock,
  MessageSquareText,
  RefreshCw,
  Search,
  Share2,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { computeRsvpSummary, getHostDashboardByToken } from '@/services/rsvpService';
import type { HostDashboardData } from '@/types/wedding';
import { StatCard } from '@/components/admin/StatCard';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { AdminTableSkeleton } from '@/components/common/LoadingSkeleton';
import { SupabaseConfigBanner } from '@/components/common/SupabaseConfigBanner';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';
import { exportRsvpsToCsv } from '@/utils/csv';
import { formatShortDate, formatTimeDisplay, formatWeddingDate } from '@/utils/date';
import {
  copyToClipboard,
  getPublicInvitationUrl,
  getWhatsAppShareUrl,
  shareInvitationNativeOrCopy,
} from '@/utils/share';

type FeedbackFilter = 'all' | 'attending' | 'not_attending' | 'with_notes';

export function HostDashboardPage() {
  const { token } = useParams<{ token: string }>();
  const { locale, t } = useLanguage();
  const { showToast } = useToast();

  const [data, setData] = useState<HostDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [filter, setFilter] = useState<FeedbackFilter>('all');
  const [search, setSearch] = useState('');
  const [copiedInvite, setCopiedInvite] = useState(false);

  const loadDashboard = useCallback(
    async (isRefresh = false) => {
      if (!token || !isSupabaseConfigured) {
        setLoading(false);
        return;
      }
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setErrorMessage(null);
      try {
        const result = await getHostDashboardByToken(token);
        setData(result);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : t.hostDashboard.notFoundBody
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token, t.hostDashboard.notFoundBody]
  );

  useEffect(() => {
    loadDashboard(false);
  }, [loadDashboard]);

  const couple = data ? getLocalizedCoupleNames(data.wedding, locale) : null;

  useDocumentMeta({
    title: couple
      ? `${couple.pairLabel} — ${t.hostDashboard.badge}`
      : t.hostDashboard.badge,
    description: t.hostDashboard.subtitle,
  });

  const summary = useMemo(
    () => computeRsvpSummary(data?.rsvps ?? []),
    [data?.rsvps]
  );

  const filteredRsvps = useMemo(() => {
    const rsvps = data?.rsvps ?? [];
    const q = search.trim().toLowerCase();

    return rsvps.filter((r) => {
      if (filter === 'attending' && r.attendance_status !== 'attending') return false;
      if (filter === 'not_attending' && r.attendance_status !== 'not_attending') return false;
      if (filter === 'with_notes' && !(r.message && r.message.trim().length > 0)) {
        return false;
      }
      if (!q) return true;
      return (
        r.guest_name.toLowerCase().includes(q) ||
        (r.message ?? '').toLowerCase().includes(q)
      );
    });
  }, [data?.rsvps, filter, search]);

  const attendingRatio =
    summary.totalResponses > 0
      ? Math.round((summary.attendingResponses / summary.totalResponses) * 100)
      : 0;

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#f6f4ef] flex items-center justify-center p-6">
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f4ef] py-10 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <AdminTableSkeleton />
        </div>
      </div>
    );
  }

  if (errorMessage || !data || !couple) {
    return (
      <div className="min-h-screen bg-[#f6f4ef] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-lg">
          <Lock className="mx-auto h-10 w-10 text-amber-700/75 mb-3" />
          <h1 className="font-royal-display text-3xl font-bold text-stone-900">
            {t.hostDashboard.notFoundTitle}
          </h1>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            {errorMessage || t.hostDashboard.notFoundBody}
          </p>
          <button
            type="button"
            onClick={() => loadDashboard(true)}
            disabled={refreshing}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-2.5 text-xs font-semibold tracking-wider text-white hover:bg-stone-800 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            {t.common.refresh}
          </button>
        </div>
      </div>
    );
  }

  const { wedding, rsvps } = data;
  const formattedDate = formatWeddingDate(
    wedding.wedding_date,
    wedding.date_format,
    wedding.timezone,
    locale
  );

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      <header className="border-b border-stone-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 space-y-2.5">
          {/* Row 1: Full Brand & Dashboard Title */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-700 text-white shadow-2xs">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <p className="font-royal-display text-xl font-bold tracking-tight text-stone-900">
                {t.common.brandName}
              </p>
              <span className="text-stone-300 hidden sm:inline">•</span>
              <p className="text-xs sm:text-sm font-medium text-stone-600">
                {t.hostDashboard.badge}
              </p>
            </div>
          </div>

          {/* Row 2: Language Switcher & Dashboard Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-stone-100">
            <LanguageSwitcher variant="admin" />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => loadDashboard(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50 cursor-pointer"
                title={t.hostDashboard.refresh}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>{t.hostDashboard.refresh}</span>
              </button>
              <button
                type="button"
                disabled={rsvps.length === 0}
                onClick={() => exportRsvpsToCsv(rsvps, wedding.slug)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.admin.exportCsv}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* Wedding Summary Banner */}
        <section className="rounded-3xl border border-stone-200/80 bg-white p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-900">
                <Lock className="h-3 w-3" />
                {t.hostDashboard.badge}
              </span>
            </div>

            <h1 className="font-royal-display text-3xl sm:text-4xl font-bold text-stone-900">
              {couple.pairLabel}
            </h1>
            <p className="text-sm text-stone-600">{t.hostDashboard.subtitle}</p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-stone-700">
                <Calendar className="h-3.5 w-3.5 text-amber-700" />
                {formattedDate}
              </span>
              {wedding.wedding_start_time && (
                <>
                  <span>•</span>
                  <span>{formatTimeDisplay(wedding.wedding_start_time, locale)}</span>
                </>
              )}
            </div>
          </div>

          {wedding.status === 'published' && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={async () => {
                  const inviteUrl = getPublicInvitationUrl(wedding.slug);
                  if (await copyToClipboard(inviteUrl)) {
                    setCopiedInvite(true);
                    showToast(t.hostDashboard.inviteLinkCopied, 'success');
                    setTimeout(() => setCopiedInvite(false), 2000);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                {copiedInvite ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>
                  {copiedInvite ? t.admin.copied : t.hostDashboard.copyInviteLink}
                </span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  const inviteUrl = getPublicInvitationUrl(wedding.slug);
                  if (
                    typeof navigator !== 'undefined' &&
                    typeof navigator.share === 'function'
                  ) {
                    const res = await shareInvitationNativeOrCopy({
                      title: wedding.wedding_title,
                      groomName: couple.groomName,
                      brideName: couple.brideName,
                      url: inviteUrl,
                      locale,
                      eventType: wedding.event_type ?? 'wedding',
                    });
                    if (res === 'copied') {
                      showToast(t.hostDashboard.inviteLinkCopied, 'success');
                    }
                  } else {
                    const waUrl = getWhatsAppShareUrl(
                      couple.groomName,
                      couple.brideName,
                      inviteUrl,
                      locale,
                      wedding.event_type ?? 'wedding'
                    );
                    window.open(waUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-800 transition-colors cursor-pointer shadow-2xs"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{t.hostDashboard.shareInvitation}</span>
              </button>

              <a
                href={`/w/${wedding.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{t.hostDashboard.viewInvitation}</span>
              </a>
            </div>
          )}
        </section>

        {/* Hospitality Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            label={t.hostDashboard.statExpectedGuests}
            value={summary.totalExpectedAttendees}
            subtitle={t.hostDashboard.statExpectedHint}
            icon={UserCheck}
            accent="amber"
          />
          <StatCard
            label={t.hostDashboard.statAttendingParties}
            value={summary.attendingResponses}
            icon={CheckCircle2}
            accent="emerald"
          />
          <StatCard
            label={t.hostDashboard.statUnableToAttend}
            value={summary.notAttendingResponses}
            icon={XCircle}
            accent="rose"
          />
          <StatCard
            label={t.hostDashboard.statTotalFeedback}
            value={summary.totalResponses}
            icon={Users}
            accent="indigo"
          />
          <StatCard
            label={t.hostDashboard.statPageViews}
            value={wedding.view_count ?? 0}
            icon={Eye}
            accent="stone"
          />
        </section>

        {/* Hospitality Readiness Progress */}
        <section className="rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-stone-900">
              {t.hostDashboard.hospitalityTitle}
            </h2>
            {summary.totalResponses > 0 && (
              <span className="text-xs font-semibold text-emerald-700">
                {attendingRatio}% {t.hostDashboard.attendingBadge}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-stone-600">
            {t.hostDashboard.hospitalitySummary(
              summary.totalExpectedAttendees,
              summary.attendingResponses,
              summary.totalResponses
            )}
          </p>
          <div className="h-2.5 w-full rounded-full bg-stone-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-500"
              style={{ width: `${attendingRatio}%` }}
            />
          </div>
        </section>

        {/* Filters & Search */}
        <section className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', t.hostDashboard.filterAll],
                ['attending', t.hostDashboard.filterAttending],
                ['not_attending', t.hostDashboard.filterNotAttending],
                ['with_notes', t.hostDashboard.filterWithNotes],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === key
                    ? 'bg-amber-700 text-white shadow-2xs'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.hostDashboard.searchPlaceholder}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-4 py-2 text-sm text-stone-900 outline-none focus:bg-white focus:border-amber-600"
            />
          </div>
        </section>

        {/* Guest Feedback List */}
        <section className="rounded-2xl border border-stone-200/80 bg-white shadow-2xs overflow-hidden">
          {filteredRsvps.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="mx-auto h-9 w-9 text-stone-300 mb-2" />
              <p className="text-sm font-semibold text-stone-800">
                {t.hostDashboard.emptyTitle}
              </p>
              <p className="text-xs text-stone-500 mt-1">
                {rsvps.length === 0
                  ? t.hostDashboard.emptyDesc
                  : t.hostDashboard.emptyFilteredDesc}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {filteredRsvps.map((r) => {
                const attending = r.attendance_status === 'attending';
                return (
                  <div
                    key={r.id}
                    className="p-5 sm:px-6 hover:bg-stone-50/70 transition-colors flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"
                  >
                    <div className="space-y-2 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm sm:text-base font-semibold text-stone-900">
                          {r.guest_name}
                        </p>
                        {attending ? (
                          <>
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3 w-3" />
                              {t.hostDashboard.attendingBadge}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                              <Users className="h-3 w-3" />
                              {t.hostDashboard.guestCountBadge(r.attendee_count || 1)}
                            </span>
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                            <XCircle className="h-3 w-3" />
                            {t.hostDashboard.notAttendingBadge}
                          </span>
                        )}
                      </div>

                      {r.message ? (
                        <div className="flex items-start gap-2 rounded-xl bg-stone-50 border border-stone-200/70 px-3.5 py-2.5 text-xs sm:text-sm text-stone-700">
                          <MessageSquareText className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                          <p className="whitespace-pre-line leading-relaxed">{r.message}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-stone-400 italic">
                          {t.hostDashboard.noNote}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-stone-400 whitespace-nowrap shrink-0">
                      {formatShortDate(r.created_at, locale)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <footer className="py-4 text-center text-xs text-stone-500">
          {t.hostDashboard.privacyFooter}
        </footer>
      </main>
    </div>
  );
}
