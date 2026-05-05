import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import LandingPage from './pages/LandingPage';
import TemplateDemo from './pages/TemplateDemo';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';
import ContactPage from './pages/ContactPage';
import References from './pages/References';
import Legal from './pages/Legal';
import StickyActions from './components/StickyActions';

// Protected Route Wrapper
const ProtectedAdminRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = localStorage.getItem('admin_auth') === 'true';
  return isAuth ? <>{children}</> : <Navigate to="/admin" />;
};

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <StickyActions />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedAdminRoute>
              <AdminPanel />
            </ProtectedAdminRoute>
          } />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/referanslar" element={<References />} />
          <Route path="/hukuki/:slug" element={<Legal />} />
          <Route path="/:slug" element={<TemplateDemo />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
