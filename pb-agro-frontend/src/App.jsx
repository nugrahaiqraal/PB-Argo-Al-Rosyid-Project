import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import CatalogPage from './pages/public/CatalogPage';
import SeedDetailPage from './pages/public/SeedDetailPage';
import ArticlesPage from './pages/public/ArticlesPage';
import ArticleDetailPage from './pages/public/ArticleDetailPage';
import AboutPage from './pages/public/AboutPage';

// Admin Pages
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import SeedsAdminPage from './pages/admin/SeedsAdminPage';
import CategoriesAdminPage from './pages/admin/CategoriesAdminPage';
import ArticlesAdminPage from './pages/admin/ArticlesAdminPage';

import NotFoundPage from './pages/public/NotFoundPage';
// ...
<Route path="*" element={<NotFoundPage />} />

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="katalog" element={<CatalogPage />} />
            <Route path="katalog/:slug" element={<SeedDetailPage />} />
            <Route path="artikel" element={<ArticlesPage />} />
            <Route path="artikel/:slug" element={<ArticleDetailPage />} />
            <Route path="tentang" element={<AboutPage />} />
          </Route>

          {/* Admin Login (di luar Protected) */}
          <Route path="/admin/login" element={<LoginPage />} />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="seeds" element={<SeedsAdminPage />} />
            <Route path="categories" element={<CategoriesAdminPage />} />
            <Route path="articles" element={<ArticlesAdminPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}