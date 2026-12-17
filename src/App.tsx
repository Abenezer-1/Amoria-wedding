import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { ToastProvider } from '@/context/ToastContext';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { InvitationSkeleton } from '@/components/common/LoadingSkeleton';
import { AdminLayout } from '@/layouts/AdminLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { HomePage } from '@/pages/public/HomePage';
import { PublicInvitationPage } from '@/pages/public/PublicInvitationPage';
import { NotFoundPage } from '@/pages/public/NotFoundPage';

const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const HostDashboardPage = lazy(() =>
  import('@/pages/public/HostDashboardPage').then((m) => ({
    default: m.HostDashboardPage,
  }))
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);
const WeddingEditorPage = lazy(() =>
  import('@/pages/admin/WeddingEditorPage').then((m) => ({
    default: m.WeddingEditorPage,
  }))
);
const WeddingPreviewPage = lazy(() =>
  import('@/pages/admin/WeddingPreviewPage').then((m) => ({
    default: m.WeddingPreviewPage,
  }))
);
const RsvpManagementPage = lazy(() =>
  import('@/pages/admin/RsvpManagementPage').then((m) => ({
    default: m.RsvpManagementPage,
  }))
);

function RouteFallback() {
  return <InvitationSkeleton />;
}

export function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <LanguageProvider>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/w/:slug" element={<PublicInvitationPage />} />
                  <Route path="/host/:token" element={<HostDashboardPage />} />
                </Route>

                {/* Admin Auth */}
                <Route path="/admin/login" element={<AdminLoginPage />} />

                {/* Protected Admin Fullscreen Preview */}
                <Route
                  path="/admin/weddings/:id/preview"
                  element={
                    <ProtectedRoute>
                      <WeddingPreviewPage />
                    </ProtectedRoute>
                  }
                />

                {/* Protected Admin Dashboard */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="weddings/new" element={<WeddingEditorPage />} />
                  <Route path="weddings/:id/edit" element={<WeddingEditorPage />} />
                  <Route path="rsvps" element={<RsvpManagementPage />} />
                </Route>

                <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </LanguageProvider>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
