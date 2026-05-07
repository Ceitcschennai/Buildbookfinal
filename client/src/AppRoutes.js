import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import SearchPage from "./pages/SearchPage";
import NotificationsPage from "./pages/NotificationsPage";
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AdminDashboard from './pages/admin/Dashboard';
import SolutionsPage from './pages/SolutionsPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ClientDashboard from './pages/client/Dashboard';
import DemoPage from './pages/DemoPage';

function AppRoutes() {
  const isAuthenticated = true;
  const userRole = 'client';

  const ProtectedRoute = ({ element, allowedRoles }) => {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (allowedRoles && !allowedRoles.includes(userRole)) {
      return <Navigate to="/" replace />;
    }
    return element;
  };

  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
      <Route path="/products" element={<MainLayout><ProductsPage /></MainLayout>} />
      <Route path="/products/:slug" element={<MainLayout><ProductDetailPage /></MainLayout>} />
      <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
      <Route path="/solutions" element={<MainLayout><SolutionsPage /></MainLayout>} />
      <Route path="/pricing" element={<MainLayout><PricingPage /></MainLayout>} />
      <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
      <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
      <Route path="/search" element={<MainLayout><SearchPage /></MainLayout>} />
      <Route path="/notifications" element={<MainLayout><NotificationsPage /></MainLayout>} />

      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Demo Page */}
      <Route path="/demo" element={<MainLayout><DemoPage /></MainLayout>} />

      {/* Protected */}
      <Route
        path="/checkout"
        element={
          <ProtectedRoute
            element={<MainLayout><CheckoutPage /></MainLayout>}
            allowedRoles={['client', 'admin']}
          />
        }
      />

      {/* Admin */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute
            element={<AdminDashboard />}
            allowedRoles={['admin']}
          />
        }
      />

      {/* Client */}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute
            element={<ClientDashboard />}
            allowedRoles={['client', 'admin']}
          />
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <MainLayout>
            <div className="container p-8 mx-auto text-center">
              <h1 className="text-4xl font-bold">Page Not Found</h1>
            </div>
          </MainLayout>
        }
      />

    </Routes>
  );
}

export default AppRoutes;