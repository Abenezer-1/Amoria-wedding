import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  accent?: 'amber' | 'emerald' | 'stone' | 'indigo' | 'rose';
  subtitle?: string;
}

const ACCENT_MAP = {
  amber: 'bg-amber-50 text-amber-700 border-amber-200/70',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  stone: 'bg-stone-100 text-stone-700 border-stone-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/70',
};

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = 'amber',
  subtitle,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 tabular-nums">
            {value}
          </p>
          {subtitle && <p className="mt-1 text-xs text-stone-500">{subtitle}</p>}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${ACCENT_MAP[accent]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
