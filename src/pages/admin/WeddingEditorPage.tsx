import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { WeddingFormValues } from '@/schemas/weddingSchema';
import type { FullWeddingInvitation, WeddingStatus } from '@/types/wedding';
import {
  createWedding,
  getWeddingByIdForAdmin,
  updateWedding,
} from '@/services/weddingService';
import { WeddingWizardForm } from '@/components/forms/WeddingWizardForm';
import { ShareModal } from '@/components/admin/ShareModal';
import { AdminTableSkeleton } from '@/components/common/LoadingSkeleton';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedCoupleNames } from '@/utils/coupleNames';

export function WeddingEditorPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { locale, t } = useLanguage();

  const draftWeddingId = useMemo(() => id || crypto.randomUUID(), [id]);

  const [initialData, setInitialData] = useState<FullWeddingInvitation | undefined>(
    undefined
  );
  const [loading, setLoading] = useState(isEdit);
  const [publishedWedding, setPublishedWedding] =
    useState<FullWeddingInvitation['wedding'] | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    getWeddingByIdForAdmin(id)
      .then((data) => {
        if (!active) return;
        setInitialData(data);
      })
      .catch((err) => {
        if (!active) return;
        showToast(
          err instanceof Error ? err.message : 'Unable to load wedding.',
          'error'
        );
        navigate('/admin');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, navigate, showToast]);

  const handleSave = async (
    values: WeddingFormValues,
    targetStatus?: WeddingStatus
  ) => {
    const payload: WeddingFormValues = targetStatus
      ? { ...values, status: targetStatus }
      : values;

    try {
      const saved = isEdit
        ? await updateWedding(draftWeddingId, payload)
        : await createWedding(payload, draftWeddingId);

      showToast(
        saved.wedding.status === 'published'
          ? `/w/${saved.wedding.slug}`
          : t.wizard.saveAsDraft,
        'success'
      );

      if (saved.wedding.status === 'published') {
        setPublishedWedding(saved.wedding);
      } else {
        navigate(`/admin/weddings/${saved.wedding.id}/edit`, { replace: true });
      }
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to save wedding.',
        'error'
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            aria-label={t.admin.backToDashboard}
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-royal-display text-2xl sm:text-3xl font-bold text-stone-900">
              {isEdit ? t.wizard.editTitle : t.wizard.createTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500">
              {isEdit && initialData
                ? `${getLocalizedCoupleNames(initialData.wedding, locale).pairLabel} (/w/${initialData.wedding.slug})`
                : t.wizard.createSubtitle}
            </p>
          </div>
        </div>
      </div>

      {loading ? (
        <AdminTableSkeleton />
      ) : (
        <WeddingWizardForm
          mode={isEdit ? 'edit' : 'create'}
          weddingId={draftWeddingId}
          initialData={initialData}
          onSave={handleSave}
        />
      )}

      <ShareModal
        wedding={publishedWedding}
        onClose={() => {
          const idToNav = publishedWedding?.id;
          setPublishedWedding(null);
          if (!isEdit && idToNav) {
            navigate(`/admin/weddings/${idToNav}/edit`, { replace: true });
          }
        }}
      />
    </div>
  );
}
