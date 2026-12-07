import { AlertTriangle } from 'lucide-react';
import { isSupabaseConfigured } from '@/services/supabase/client';

export function SupabaseConfigBanner() {
  if (isSupabaseConfigured) return null;

  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-xs">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-sm space-y-1">
          <p className="font-semibold">Supabase Credentials Not Configured</p>
          <p className="text-amber-900/90 leading-relaxed">
            Copy <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">.env.example</code>{' '}
            to <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">.env</code> and set{' '}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">VITE_SUPABASE_URL</code>{' '}
            and{' '}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">
              VITE_SUPABASE_ANON_KEY
            </code>
            , then apply the SQL migrations in{' '}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">supabase/migrations/</code>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
