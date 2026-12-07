import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-800">
          {t.common.error404}
        </p>
        <h1 className="font-royal-display text-4xl font-bold text-stone-900">
          {t.common.pageNotFoundTitle}
        </h1>
        <p className="text-sm text-stone-600">{t.common.pageNotFoundSubtitle}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-2.5 text-xs font-semibold tracking-wider text-white hover:bg-stone-800"
        >
          <Home className="h-3.5 w-3.5" />
          {t.common.backToHome}
        </Link>
      </div>
    </div>
  );
}
