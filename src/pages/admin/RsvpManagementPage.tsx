import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Search,
  Trash2,
  UserCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { getAdminWeddings } from '@/services/weddingService';
import {
  computeRsvpSummary,
  deleteWeddingRsvp,
  getWeddingRsvps,
} from '@/services/rsvpService';
import type { WeddingListItem, WeddingRsvp } from '@/types/wedding';
import { StatCard } from '@/components/admin/StatCard';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { AdminTableSkeleton } from '@/components/common/LoadingSkeleton';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';
import { exportRsvpsToCsv } from '@/utils/csv';
import { formatShortDate } from '@/utils/date';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';
import { isSupabaseConfigured } from '@/services/supabase/client';

export function RsvpManagementPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();
  const { locale, t } = useLanguage();

  const [weddings, setWeddings] = useState<WeddingListItem[]>([]);
  const [selectedWeddingId, setSelectedWeddingId] = useState<string>(
    searchParams.get('weddingId') || ''
  );
  const [rsvps, setRsvps] = useState<WeddingRsvp[]>([]);
  const [loadingWeddings, setLoadingWeddings] = useState(true);
  const [loadingRsvps, setLoadingRsvps] = useState(false);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<WeddingRsvp | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoadingWeddings(false);
      return;
    }
    getAdminWeddings()
      .then(({ weddings: list }) => {
        setWeddings(list);
        if (!selectedWeddingId && list.length > 0) {
          setSelectedWeddingId(list[0].id);
        }
      })
      .catch((err) => {
        showToast(
          err instanceof Error ? err.message : 'Failed to load weddings.',
          'error'
        );
      })
      .finally(() => setLoadingWeddings(false));
  }, [selectedWeddingId, showToast]);

  const loadRsvps = useCallback(async () => {
    if (!selectedWeddingId || !isSupabaseConfigured) return;
    setLoadingRsvps(true);
    try {
      const list = await getWeddingRsvps(selectedWeddingId);
      setRsvps(list);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to load RSVPs.',
        'error'
      );
    } finally {
      setLoadingRsvps(false);
    }
  }, [selectedWeddingId, showToast]);

  useEffect(() => {
    loadRsvps();
  }, [loadRsvps]);

  const selectedWedding = weddings.find((w) => w.id === selectedWeddingId);
  const summary = useMemo(() => computeRsvpSummary(rsvps), [rsvps]);

  const filteredRsvps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rsvps;
    return rsvps.filter(
      (r) =>
        r.guest_name.toLowerCase().includes(q) ||
        (r.message ?? '').toLowerCase().includes(q)
    );
  }, [rsvps, search]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteWeddingRsvp(deleteTarget.id);
      showToast(t.common.delete, 'success');
      setDeleteTarget(null);
      await loadRsvps();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to delete RSVP.',
        'error'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-royal-display text-3xl sm:text-4xl font-bold text-stone-900">
            {t.admin.rsvpPageTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">{t.admin.rsvpPageSubtitle}</p>
        </div>

        <button
          type="button"
          disabled={!selectedWedding || rsvps.length === 0}
          onClick={() => {
            if (selectedWedding) {
              exportRsvpsToCsv(rsvps, selectedWedding.slug);
              showToast(t.admin.exportCsv, 'success');
            }
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>{t.admin.exportCsv}</span>
        </button>
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[240px]">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            {t.admin.selectWedding}
          </label>
          <select
            value={selectedWeddingId}
            disabled={loadingWeddings}
            onChange={(e) => {
              setSelectedWeddingId(e.target.value);
              setSearchParams({ weddingId: e.target.value });
            }}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-medium text-stone-900 outline-none"
          >
            {weddings.length === 0 ? (
              <option value="">{t.admin.noWeddingsAvailable}</option>
            ) : (
              weddings.map((w) => (
                <option key={w.id} value={w.id}>
                  {getLocalizedCoupleNames(w, locale).pairLabel} (/w/{w.slug})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="relative flex-1 min-w-[220px] self-end">
          <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.admin.searchGuestPlaceholder}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 pl-10 pr-4 py-2 text-sm text-stone-900 outline-none focus:bg-white focus:border-amber-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label={t.admin.statTotalResponses}
          value={summary.totalResponses}
          icon={Users}
          accent="amber"
        />
        <StatCard
          label={t.admin.statAttending}
          value={summary.attendingResponses}
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          label={t.admin.statNotAttending}
          value={summary.notAttendingResponses}
          icon={XCircle}
          accent="rose"
        />
        <StatCard
          label={t.admin.statExpectedAttendees}
          value={summary.totalExpectedAttendees}
          icon={UserCheck}
          accent="indigo"
        />
      </div>

      <div className="rounded-2xl border border-stone-200/80 bg-white shadow-2xs overflow-hidden">
        {loadingRsvps ? (
          <div className="p-6">
            <AdminTableSkeleton />
          </div>
        ) : filteredRsvps.length === 0 ? (
          <div className="p-12 text-center">
            <Users className="mx-auto h-9 w-9 text-stone-300 mb-2" />
            <p className="text-sm font-semibold text-stone-800">{t.admin.noRsvpsYet}</p>
            <p className="text-xs text-stone-500 mt-1">{t.admin.noRsvpsDesc}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/80 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  <th className="px-5 py-3.5">{t.admin.colGuestName}</th>
                  <th className="px-5 py-3.5">{t.admin.colStatus}</th>
                  <th className="px-5 py-3.5">{t.admin.colGuestCount}</th>
                  <th className="px-5 py-3.5">{t.admin.colMessage}</th>
                  <th className="px-5 py-3.5">{t.admin.colSubmitted}</th>
                  <th className="px-5 py-3.5 text-right">{t.admin.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredRsvps.map((r) => (
                  <tr key={r.id} className="hover:bg-stone-50/60">
                    <td className="px-5 py-3.5 font-semibold text-stone-900">
                      {r.guest_name}
                    </td>
                    <td className="px-5 py-3.5">
                      {r.attendance_status === 'attending' ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                          {t.admin.statAttending}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                          {t.admin.statNotAttending}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-stone-700">
                      {r.attendance_status === 'attending' ? r.attendee_count : 0}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-600 max-w-md">
                      {r.message || <span className="text-stone-400 italic">—</span>}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-500 whitespace-nowrap">
                      {formatShortDate(r.created_at, locale)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(r)}
                        className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title={t.common.delete}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.admin.deleteRsvpTitle}
        description={
          deleteTarget ? t.admin.deleteRsvpDesc(deleteTarget.guest_name) : ''
        }
        confirmLabel={t.common.delete}
        destructive
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
