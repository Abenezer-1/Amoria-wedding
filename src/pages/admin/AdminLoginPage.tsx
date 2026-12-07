import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Lock, Mail, ShieldCheck } from 'lucide-react';
import { loginSchema, type LoginFormValues } from '@/schemas/weddingSchema';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { SupabaseConfigBanner } from '@/components/common/SupabaseConfigBanner';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';

export function AdminLoginPage() {
  const { user, signIn, loading } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [authError, setAuthError] = useState<string | null>(null);

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
    '/admin';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (!loading && user) {
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (values: LoginFormValues) => {
    setAuthError(null);
    try {
      await signIn(values.email, values.password);
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Invalid administrator credentials.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f4ef] flex flex-col justify-center px-4 py-12 relative">
      <div className="fixed top-4 right-4">
        <LanguageSwitcher variant="admin" />
      </div>

      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-700 text-white shadow-md">
            <Heart className="h-5 w-5 fill-current" />
          </div>
          <h1 className="font-royal-display mt-4 text-3xl font-bold text-stone-900">
            {t.admin.loginTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">{t.admin.loginSubtitle}</p>
        </div>

        <SupabaseConfigBanner />

        <div className="rounded-3xl border border-stone-200/80 bg-white p-7 sm:p-8 shadow-xl shadow-stone-900/5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                {t.admin.emailLabel}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="admin@yourdomain.com"
                  {...register('email')}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/50 pl-10 pr-4 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:bg-white focus:ring-2 focus:ring-amber-500/15"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                {t.admin.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  {...register('password')}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/50 pl-10 pr-4 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:bg-white focus:ring-2 focus:ring-amber-500/15"
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
              )}
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-amber-700 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-800 disabled:opacity-50 transition-colors cursor-pointer shadow-sm"
            >
              {isSubmitting ? t.admin.signingIn : t.admin.signInButton}
            </button>
          </form>

          <div className="mt-6 border-t border-stone-100 pt-4 flex items-start gap-2.5 text-xs text-stone-500">
            <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t.admin.noPublicSignupNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
