import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components/Layout/Layout';
import { ProtectedRoute } from './utils/ProtectedRoute';

// Public Pages
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';

// Buyer Pages
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Orders } from './pages/Orders';
import { OrderDetail } from './pages/OrderDetail';
import { Profile } from './pages/Profile';

// Seller Pages
import { SellerDashboard } from './pages/seller/Dashboard';
import { SellerProducts } from './pages/seller/Products';
import { ProductForm } from './pages/seller/ProductForm';
import { SellerOrders } from './pages/seller/Orders';
import { SellerWallet } from './pages/seller/Wallet';

// Admin Pages
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminUsers } from './pages/admin/Users';
import { AdminSellers } from './pages/admin/Sellers';
import { AdminProducts } from './pages/admin/Products';
import { AdminOrders } from './pages/admin/Orders';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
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

          {/* Buyer Routes */}
          <Route
            path="/cart"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['buyer']}>
                  <Cart />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/checkout"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['buyer']}>
                  <Checkout />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/orders"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['buyer']}>
                  <Orders />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['buyer']}>
                  <OrderDetail />
                </ProtectedRoute>
              </Layout>
            }
          />

          {/* Profile (All Roles) */}
          <Route
            path="/profile"
            element={
              <Layout>
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              </Layout>
            }
          />

          {/* Seller Routes */}
          <Route
            path="/seller/dashboard"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerDashboard />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/seller/products"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerProducts />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/seller/products/new"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <ProductForm />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/seller/products/:id/edit"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <ProductForm />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerOrders />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/seller/wallet"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['seller']}>
                  <SellerWallet />
                </ProtectedRoute>
              </Layout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/admin/users"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminUsers />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/admin/sellers"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminSellers />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/admin/products"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminProducts />
                </ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <Layout>
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminOrders />
                </ProtectedRoute>
              </Layout>
            }
          />

          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;