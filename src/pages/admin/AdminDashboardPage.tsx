import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  BarChart3,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Heart,
  Lock,
  Plus,
  Search,
  Share2,
  Trash2,
  Users,
} from 'lucide-react';
import {
  deleteWedding,
  duplicateWedding,
  getAdminWeddings,
  updateWeddingStatus,
} from '@/services/weddingService';
import type {
  DashboardStats,
  EventType,
  WeddingListItem,
  WeddingStatus,
} from '@/types/wedding';
import { StatCard } from '@/components/admin/StatCard';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { ShareModal } from '@/components/admin/ShareModal';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { AdminTableSkeleton } from '@/components/common/LoadingSkeleton';
import { SupabaseConfigBanner } from '@/components/common/SupabaseConfigBanner';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatShortDate, formatWeddingDate } from '@/utils/date';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';
import {
  copyToClipboard,
  getHostDashboardUrl,
  getPublicInvitationUrl,
} from '@/utils/share';
import { isSupabaseConfigured } from '@/services/supabase/client';

const PAGE_SIZE = 8;

type SortField = 'created_at' | 'wedding_date' | 'couple';

export function AdminDashboardPage() {
  const { showToast } = useToast();
  const { locale, t } = useLanguage();
  const [weddings, setWeddings] = useState<WeddingListItem[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalWeddings: 0,
    publishedWeddings: 0,
    draftWeddings: 0,
    archivedWeddings: 0,
    totalViews: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | WeddingStatus>('all');
  const [eventTypeFilter, setEventTypeFilter] = useState<'all' | EventType>('all');
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const [shareTarget, setShareTarget] = useState<WeddingListItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<WeddingListItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyLink = async (key: string, url: string) => {
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedKey(key);
      showToast(t.admin.copied, 'success');
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  const loadDashboard = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const result = await getAdminWeddings();
      setWeddings(result.weddings);
      setStats(result.stats);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to load weddings.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = weddings.filter((w) => {
      if (statusFilter !== 'all' && w.status !== statusFilter) return false;
      const itemEventType: EventType = w.event_type === 'birthday' ? 'birthday' : 'wedding';
      if (eventTypeFilter !== 'all' && itemEventType !== eventTypeFilter) return false;
      if (!q) return true;
      return (
        w.groom_name.toLowerCase().includes(q) ||
        (w.bride_name ?? '').toLowerCase().includes(q) ||
        (w.groom_name_am ?? '').toLowerCase().includes(q) ||
        (w.bride_name_am ?? '').toLowerCase().includes(q) ||
        w.slug.toLowerCase().includes(q) ||
        w.wedding_title.toLowerCase().includes(q)
      );
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'couple') {
        const coupleA = getLocalizedCoupleNames(a, locale);
        const coupleB = getLocalizedCoupleNames(b, locale);
        cmp = `${coupleA.groomName} ${coupleA.brideName}`.localeCompare(
          `${coupleB.groomName} ${coupleB.brideName}`
        );
      } else if (sortField === 'wedding_date') {
        cmp = a.wedding_date.localeCompare(b.wedding_date);
      } else {
        cmp = a.created_at.localeCompare(b.created_at);
      }
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [weddings, searchQuery, statusFilter, eventTypeFilter, sortField, sortAsc, locale]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedWeddings = filteredAndSorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleTogglePublish = async (item: WeddingListItem) => {
    const nextStatus: WeddingStatus =
      item.status === 'published' ? 'draft' : 'published';
    try {
      await updateWeddingStatus(item.id, nextStatus);
      const { pairLabel } = getLocalizedCoupleNames(item, locale);
      showToast(`${pairLabel} (${nextStatus})`, 'success');
      await loadDashboard();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to update status.',
        'error'
      );
    }
  };

  const handleDuplicate = async (item: WeddingListItem) => {
    try {
      const cloned = await duplicateWedding(item.id);
      showToast(`/w/${cloned.slug}`, 'success');
      await loadDashboard();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to duplicate wedding.',
        'error'
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteWedding(deleteTarget.id);
      const { pairLabel } = getLocalizedCoupleNames(deleteTarget, locale);
      showToast(pairLabel, 'success');
      setDeleteTarget(null);
      await loadDashboard();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to delete wedding.',
        'error'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <SupabaseConfigBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-royal-display text-3xl sm:text-4xl font-bold text-stone-900">
            {t.admin.dashboardTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">{t.admin.dashboardSubtitle}</p>
        </div>

        <Link
          to="/admin/weddings/new"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-800 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>{t.admin.createNewWedding}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard
          label={t.admin.statTotalWeddings}
          value={stats.totalWeddings}
          icon={Heart}
          accent="amber"
        />
        <StatCard
          label={t.admin.statPublished}
          value={stats.publishedWeddings}
          icon={Globe}
          accent="emerald"
        />
        <StatCard
          label={t.admin.statDrafts}
          value={stats.draftWeddings}
          icon={FileText}
          accent="rose"
        />
        <StatCard
          label={t.admin.statArchived}
          value={stats.archivedWeddings}
          icon={Archive}
          accent="stone"
        />
        <StatCard
          label={t.admin.statTotalViews}
          value={stats.totalViews}
          icon={BarChart3}
          accent="indigo"
        />
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder={t.admin.searchWeddingsPlaceholder}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-10 pr-4 py-2 text-sm text-stone-900 outline-none focus:border-amber-600 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={eventTypeFilter}
            onChange={(e) => {
              setEventTypeFilter(e.target.value as 'all' | EventType);
              setPage(1);
            }}
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 outline-none"
          >
            <option value="all">{t.admin.eventTypeAll}</option>
            <option value="wedding">{t.admin.eventTypeWedding}</option>
            <option value="birthday">{t.admin.eventTypeBirthday}</option>
          </select>



          

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'all' | WeddingStatus);
              setPage(1);
            }}
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 outline-none"
          >
            <option value="all">{t.admin.allStatuses}</option>
            <option value="published">{t.admin.statusPublished}</option>
            <option value="draft">{t.admin.statusDraft}</option>
            <option value="archived">{t.admin.statusArchived}</option>
          </select>

          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value as SortField)}
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 outline-none"
          >
            <option value="created_at">{t.admin.sortCreatedDate}</option>
            <option value="wedding_date">{t.admin.sortWeddingDate}</option>
            <option value="couple">{t.admin.sortCoupleName}</option>
          </select>

          <button
            type="button"
            onClick={() => setSortAsc((prev) => !prev)}
            className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            {sortAsc ? t.admin.sortAsc : t.admin.sortDesc}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-6">
            <AdminTableSkeleton />
          </div>
        ) : pagedWeddings.length === 0 ? (
          <div className="p-12 text-center">
            <Heart className="mx-auto h-10 w-10 text-stone-300 mb-3" />
            <h3 className="text-base font-semibold text-stone-900">
              {weddings.length === 0
                ? t.admin.emptyWeddingsTitle
                : t.admin.emptyFilteredTitle}
            </h3>
            <p className="mt-1 text-sm text-stone-500">
              {weddings.length === 0
                ? t.admin.emptyWeddingsDesc
                : t.admin.emptyFilteredDesc}
            </p>
            {weddings.length === 0 && (
              <Link
                to="/admin/weddings/new"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800"
              >
                <Plus className="h-4 w-4" />
                {t.admin.createNewWedding}
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/80 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  <th className="px-5 py-3.5">{t.admin.colCouple}</th>
                  <th className="px-5 py-3.5">{t.admin.colWeddingDate}</th>
                  <th className="px-5 py-3.5">{t.admin.colStatus}</th>
                  <th className="px-5 py-3.5">{t.admin.colUrl}</th>
                  <th className="px-5 py-3.5">{t.admin.colStats}</th>
                  <th className="px-5 py-3.5">{t.admin.colCreated}</th>
                  <th className="px-5 py-3.5 text-right">{t.admin.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {pagedWeddings.map((w) => (
                  <tr key={w.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-stone-900">
                          {getLocalizedCoupleNames(w, locale).pairLabel}
                        </p>
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            w.event_type === 'birthday'
                              ? 'bg-pink-50 text-pink-700 border border-pink-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {w.event_type === 'birthday'
                            ? t.admin.eventTypeBirthday
                            : t.admin.eventTypeWedding}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 truncate max-w-[220px]">
                        {w.wedding_title}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-stone-700 whitespace-nowrap">
                      {formatWeddingDate(w.wedding_date, 'MMM d, yyyy', w.timezone, locale)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={w.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-1.5 min-w-[230px]">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex w-12 shrink-0 items-center justify-center rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-600">
                            {t.admin.inviteLinkBadge}
                          </span>
                          <code
                            title={getPublicInvitationUrl(w.slug)}
                            className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-700 truncate max-w-[165px]"
                          >
                            /w/{w.slug}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyLink(
                                `invite-${w.id}`,
                                getPublicInvitationUrl(w.slug)
                              )
                            }
                            className="rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer shrink-0"
                            title={`${t.admin.copy} (${t.admin.publicUrlLabel})`}
                          >
                            {copiedKey === `invite-${w.id}` ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          {w.status === 'published' && (
                            <a
                              href={`/w/${w.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded p-1 text-amber-700 hover:bg-amber-50 hover:text-amber-900 shrink-0"
                              title={t.admin.openPublicPage}
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>

                        {w.host_dashboard_token && (
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex w-12 shrink-0 items-center justify-center gap-0.5 rounded bg-amber-100/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900">
                              <Lock className="h-2.5 w-2.5" />
                              {t.admin.coupleDashboardBadge}
                            </span>
                            <code
                              title={getHostDashboardUrl(w.host_dashboard_token)}
                              className="rounded bg-amber-50 border border-amber-200/70 px-2 py-0.5 text-xs text-amber-950 truncate max-w-[165px]"
                            >
                              /host/{w.host_dashboard_token}
                            </code>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyLink(
                                  `host-${w.id}`,
                                  getHostDashboardUrl(w.host_dashboard_token)
                                )
                              }
                              className="rounded p-1 text-amber-800 hover:bg-amber-50 cursor-pointer shrink-0"
                              title={`${t.admin.copy} (${t.admin.hostDashboardUrlLabel})`}
                            >
                              {copiedKey === `host-${w.id}` ? (
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                            {w.status === 'published' && (
                              <a
                                href={`/host/${w.host_dashboard_token}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded p-1 text-amber-800 hover:bg-amber-50 shrink-0"
                                title={t.admin.openHostDashboard}
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-stone-600 whitespace-nowrap">
                      <span>
                        {w.view_count ?? 0} {t.admin.viewsLabel}
                      </span>
                      <span className="mx-1.5 text-stone-300">•</span>
                      <Link
                        to={`/admin/rsvps?weddingId=${w.id}`}
                        className="font-medium text-amber-800 hover:underline inline-flex items-center gap-1"
                      >
                        <Users className="h-3 w-3" />
                        {w.rsvp_count ?? 0} {t.admin.rsvpsLabel}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-xs text-stone-500 whitespace-nowrap">
                      {formatShortDate(w.created_at, locale)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to={`/admin/weddings/${w.id}/preview`}
                          className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                          title={t.common.preview}
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/admin/weddings/${w.id}/edit`}
                          className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                          title={t.common.edit}
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(w)}
                          className="rounded-lg px-2 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-50 cursor-pointer"
                        >
                          {w.status === 'published'
                            ? t.admin.unpublishAction
                            : t.admin.publishAction}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShareTarget(w)}
                          className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
                          title={t.admin.shareTitle}
                        >
                          <Share2 className="h-4 w-4" />
                        </button>
                        {w.host_dashboard_token && w.status === 'published' && (
                          <a
                            href={`/host/${w.host_dashboard_token}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-1.5 text-amber-800 hover:bg-amber-50"
                            title={t.admin.openHostDashboard}
                          >
                            <BarChart3 className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDuplicate(w)}
                          className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(w)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title={t.common.delete}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-stone-100 px-5 py-3 text-xs text-stone-600">
            <span>{t.admin.pageOf(currentPage, totalPages, filteredAndSorted.length)}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-stone-200 px-3 py-1.5 font-medium hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
              >
                {t.common.previous}
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-stone-200 px-3 py-1.5 font-medium hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
              >
                {t.common.next}
              </button>
            </div>
          </div>
        )}
      </div>

      <ShareModal
        wedding={shareTarget}
        onClose={() => setShareTarget(null)}
        onWeddingUpdated={(updated) => {
          setShareTarget(updated);
          setWeddings((prev) =>
            prev.map((item) =>
              item.id === updated.id ? { ...item, ...updated } : item
            )
          );
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.admin.deleteWeddingTitle}
        description={
          deleteTarget
            ? (() => {
                const { groomName, brideName } = getLocalizedCoupleNames(
                  deleteTarget,
                  locale
                );
                return t.admin.deleteWeddingDesc(
                  groomName,
                  brideName,
                  deleteTarget.slug
                );
              })()
            : ''
        }
        confirmLabel={t.admin.deleteWeddingConfirm}
        destructive
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
