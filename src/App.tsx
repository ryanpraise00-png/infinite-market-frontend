import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Import pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { Products } from './pages/Products';
import { Cart } from './pages/Cart';
import { Orders } from './pages/Orders';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { OrderDetail } from './pages/OrderDetail';
import { AdminRegister } from './pages/admin/Register';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminUsers } from './pages/admin/Users';
import { AdminSellers } from './pages/admin/Sellers';
import { AdminProducts } from './pages/admin/Products';
import { AdminOrders } from './pages/admin/Orders';
import { SellerDashboard } from './pages/seller/Dashboard';
import { BuyerDashboard } from './pages/buyer/Dashboard';
import { SellerProducts } from './pages/seller/Products';
import { SellerOrders } from './pages/seller/Orders';
import { SellerWallet } from './pages/seller/Wallet';

// Import components
import { Layout } from './components/Layout/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes with Layout */}
            <Route
              path="/"
              element={
                <Layout>
                  <Home />
                </Layout>
              }
            />
            
            <Route
              path="/products"
              element={
                <Layout>
                  <Products />
                </Layout>
              }
            />
            
            <Route
              path="/products/:id"
              element={
                <Layout>
                  <ProductDetail />
                </Layout>
              }
            />
            
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Settings />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Buyer Routes */}
            <Route
              path="/buyer/dashboard"
              element={
                <ProtectedRoute requiredRole="buyer">
                  <Layout>
                    <BuyerDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/cart"
              element={
                <ProtectedRoute requiredRole="buyer">
                  <Layout>
                    <Cart />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/checkout"
              element={
                <ProtectedRoute requiredRole="buyer">
                  <Layout>
                    <Checkout />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/orders"
              element={
                <ProtectedRoute requiredRole="buyer">
                  <Layout>
                    <Orders />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/orders/:id"
              element={
                <ProtectedRoute requiredRole="buyer">
                  <Layout>
                    <OrderDetail />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Seller Routes */}
            <Route
              path="/seller/dashboard"
              element={
                <ProtectedRoute requiredRole="seller">
                  <Layout>
                    <SellerDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/seller/products"
              element={
                <ProtectedRoute requiredRole="seller">
                  <Layout>
                    <SellerProducts />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/seller/orders"
              element={
                <ProtectedRoute requiredRole="seller">
                  <Layout>
                    <SellerOrders />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/seller/wallet"
              element={
                <ProtectedRoute requiredRole="seller">
                  <Layout>
                    <SellerWallet />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Admin Routes */}
            <Route
              path="/admin/register"
              element={<AdminRegister />}
            />
            
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout>
                    <AdminDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout>
                    <AdminUsers />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/admin/sellers"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout>
                    <AdminSellers />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/admin/products"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout>
                    <AdminProducts />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Layout>
                    <AdminOrders />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Profile Route */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Profile />
                  </Layout>
                </ProtectedRoute>
              }
            />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;