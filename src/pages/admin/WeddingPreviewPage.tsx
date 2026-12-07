import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit3, Send } from 'lucide-react';
import {
  getWeddingByIdForAdmin,
  updateWeddingStatus,
} from '@/services/weddingService';
import type { FullWeddingInvitation } from '@/types/wedding';
import { WeddingInvitationView } from '@/components/invitation/WeddingInvitationView';
import { InvitationSkeleton } from '@/components/common/LoadingSkeleton';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { useToast } from '@/context/ToastContext';
import { useLanguage } from '@/context/LanguageContext';

export function WeddingPreviewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { t } = useLanguage();
  const [data, setData] = useState<FullWeddingInvitation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getWeddingByIdForAdmin(id)
      .then(setData)
      .catch((err) => {
        showToast(
          err instanceof Error ? err.message : 'Unable to load preview.',
          'error'
        );
        navigate('/admin');
      })
      .finally(() => setLoading(false));
  }, [id, navigate, showToast]);

  const handlePublish = async () => {
    if (!data) return;
    try {
      const updated = await updateWeddingStatus(data.wedding.id, 'published');
      setData({ ...data, wedding: updated });
      showToast(`/w/${updated.slug}`, 'success');
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to publish.',
        'error'
      );
    }
  };

  if (loading) return <InvitationSkeleton />;
  if (!data) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 border-b border-stone-800 bg-stone-950/95 px-4 sm:px-6 py-3 text-white backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.admin.backToDashboard}
          </Link>
          <StatusBadge status={data.wedding.status} />
          <span className="hidden sm:inline text-xs text-stone-400">
            {t.admin.previewBanner(data.wedding.slug)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher variant="admin" />
          <Link
            to={`/admin/weddings/${data.wedding.id}/edit`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/10"
          >
            <Edit3 className="h-3.5 w-3.5" />
            {t.common.edit}
          </Link>
          {data.wedding.status !== 'published' && (
            <button
              type="button"
              onClick={handlePublish}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              {t.admin.publishNow}
            </button>
          )}
        </div>
      </div>

      <WeddingInvitationView data={data} isPreview={true} startOpened={false} />
    </div>
  );
}
