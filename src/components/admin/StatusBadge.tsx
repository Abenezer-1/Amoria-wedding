import type { WeddingStatus } from '@/types/wedding';
import { useLanguage } from '@/context/LanguageContext';

const STATUS_CLASSES: Record<WeddingStatus, string> = {
  published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  draft: 'bg-amber-50 text-amber-800 border-amber-200',
  archived: 'bg-stone-100 text-stone-600 border-stone-200',
};

export function StatusBadge({ status }: { status: WeddingStatus }) {
  const { t } = useLanguage();
  const label =
    status === 'published'
      ? t.admin.statusPublished
      : status === 'archived'
        ? t.admin.statusArchived
        : t.admin.statusDraft;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        STATUS_CLASSES[status] ?? STATUS_CLASSES.draft
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'published'
            ? 'bg-emerald-500'
            : status === 'draft'
              ? 'bg-amber-500'
              : 'bg-stone-400'
        }`}
      />
      {label}
    </span>
  );
}
