import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';

export function AdminLayout() {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    showToast(t.admin.signedOutToast, 'info');
    navigate('/admin/login');
  };

  const navItems = [
    { to: '/admin', label: t.admin.navDashboard, icon: LayoutDashboard, end: true },
    { to: '/admin/weddings/new', label: t.admin.navCreateWedding, icon: PlusCircle, end: false },
    { to: '/admin/rsvps', label: t.admin.navRsvps, icon: Users, end: false },
  ];

  const renderNav = (onClickItem?: () => void) => (
    <nav className="space-y-1 px-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClickItem}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-amber-50 text-amber-900 border border-amber-200/80 shadow-2xs'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-stone-200/80 bg-white">
        <div className="flex h-16 items-center gap-2.5 border-b border-stone-100 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 text-white shadow-xs">
            <Heart className="h-4 w-4 fill-current" />
          </div>
          <div>
            <Link to="/admin" className="font-royal-display text-xl font-bold tracking-tight">
              {t.common.brandName}
            </Link>
            <p className="text-[10px] tracking-wider text-stone-400">
              {t.admin.studioLabel}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-5 space-y-5">
          {renderNav()}
          <div className="px-4">
            <LanguageSwitcher variant="admin" className="w-full justify-between" />
          </div>
        </div>

        <div className="border-t border-stone-100 p-4 space-y-3">
          <div className="rounded-xl bg-stone-50 px-3 py-2.5">
            <p className="text-[11px] tracking-wider text-stone-400 font-medium">
              {t.admin.signedInAs}
            </p>
            <p className="truncate text-xs font-semibold text-stone-700 mt-0.5">
              {user?.email || t.admin.administratorFallback}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.admin.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-950/40 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col bg-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-stone-100 px-5">
              <span className="font-royal-display text-xl font-bold">{t.common.brandName}</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="text-stone-500 hover:text-stone-800"
                aria-label={t.common.close}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 py-5 space-y-4">
              {renderNav(() => setSidebarOpen(false))}
              <div className="px-4">
                <LanguageSwitcher variant="admin" className="w-full justify-between" />
              </div>
            </div>
            <div className="border-t border-stone-100 p-4">
              <p className="truncate text-xs text-stone-500 mb-2">{user?.email}</p>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.admin.signOut}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-stone-200/80 bg-white/85 px-4 sm:px-6 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-royal-display text-lg font-bold">{t.common.brandName}</span>
          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="admin" />
            <Link
              to="/admin/weddings/new"
              className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {t.admin.newButton}
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
