import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../../services/api';
import type { User, Seller, Order, Product } from '../../types';
import {
  Shield,
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowRight,
  BarChart3,
  Settings,
  FileText,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSellers: 0,
    verifiedSellers: 0,
    pendingSellers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentSellers, setRecentSellers] = useState<Seller[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [users, sellers, products, orders] = await Promise.all([
          apiService.getUsers(),
          apiService.getSellers(),
          apiService.getProducts(),
          apiService.getOrders().catch(() => []), // May fail if no orders
        ]);

        const verifiedSellers = sellers.filter((s) => s.is_verified);
        const pendingSellers = sellers.filter(
          (s) => !s.is_verified && (s.verification_status === 'pending' || !s.verification_status)
        );

        // Calculate revenue (sum of all completed orders)
        const totalRevenue = orders.reduce((sum, order) => {
          if (order.status === 'delivered' || order.status === 'processing') {
            return sum + order.total_amount;
          }
          return sum;
        }, 0);

        const pendingOrders = orders.filter((o) => o.status === 'pending');

        setStats({
          totalUsers: users.length,
          totalSellers: sellers.length,
          verifiedSellers: verifiedSellers.length,
          pendingSellers: pendingSellers.length,
          totalProducts: products.length,
          totalOrders: orders.length,
          totalRevenue,
          pendingOrders: pendingOrders.length,
        });

        // Get recent orders (last 5)
        setRecentOrders(orders.slice(0, 5).sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        ));

        // Get recent sellers (last 5)
        setRecentSellers(sellers.slice(0, 5).sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        ));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
              <p className="text-gray-600">Manage platform operations, users, and sellers</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">Administrator</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Users className="h-10 w-10 text-blue-600 bg-blue-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Total Users</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalUsers}</div>
            <Link
              to="/admin/users"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Store className="h-10 w-10 text-green-600 bg-green-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Sellers</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalSellers}</div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-green-600">
                {stats.verifiedSellers} verified
              </span>
              {stats.pendingSellers > 0 && (
                <span className="text-orange-600">
                  {stats.pendingSellers} pending
                </span>
              )}
            </div>
            <Link
              to="/admin/sellers"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-2"
            >
              Manage sellers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Package className="h-10 w-10 text-purple-600 bg-purple-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Products</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalProducts}</div>
            <p className="text-sm text-gray-600">Active listings</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <ShoppingBag className="h-10 w-10 text-orange-600 bg-orange-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Orders</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stats.totalOrders}</div>
            {stats.pendingOrders > 0 && (
              <p className="text-sm text-orange-600 font-medium">
                {stats.pendingOrders} pending
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="h-10 w-10 text-green-600 bg-green-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Revenue</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              ${stats.totalRevenue.toFixed(2)}
            </div>
            <p className="text-sm text-gray-600">Total platform revenue</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-10 w-10 text-blue-600 bg-blue-100 rounded-lg p-2" />
              <span className="text-sm text-gray-600">Growth</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {stats.totalSellers > 0
                ? ((stats.verifiedSellers / stats.totalSellers) * 100).toFixed(0)
                : 0}
              %
            </div>
            <p className="text-sm text-gray-600">Verification rate</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/admin/users"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Manage Users</div>
                <div className="text-sm text-gray-600">View and edit users</div>
              </div>
            </Link>

            <Link
              to="/admin/sellers"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className="p-3 bg-green-100 rounded-lg">
                <Store className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Verify Sellers</div>
                <div className="text-sm text-gray-600">
                  {stats.pendingSellers > 0 ? `${stats.pendingSellers} pending` : 'All verified'}
                </div>
              </div>
            </Link>

            <Link
              to="/admin/products"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className="p-3 bg-purple-100 rounded-lg">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Manage Products</div>
                <div className="text-sm text-gray-600">Review listings</div>
              </div>
            </Link>

            <Link
              to="/admin/analytics"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className="p-3 bg-orange-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Analytics</div>
                <div className="text-sm text-gray-600">View reports</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Pending Sellers */}
          {stats.pendingSellers > 0 && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-600" />
                  Pending Seller Verifications
                </h3>
                <Link
                  to="/admin/sellers"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {recentSellers
                  .filter((s) => !s.is_verified)
                  .slice(0, 5)
                  .map((seller) => (
                    <div
                      key={seller.id}
                      className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-semibold">
                          {seller.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{seller.name}</div>
                          <div className="text-sm text-gray-600">{seller.store_name || 'No store name'}</div>
                        </div>
                      </div>
                      <Link
                        to="/admin/sellers"
                        className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors"
                      >
                        Review
                      </Link>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
                Recent Orders
              </h3>
              <Link
                to="/admin/orders"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-gray-900">Order #{order.id}</div>
                      <div className="text-sm text-gray-600">
                        ${order.total_amount.toFixed(2)} • {new Date(order.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'processing'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No orders yet
                </div>
              )}
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">System Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <div className="font-semibold text-gray-900">Platform Status</div>
                <div className="text-sm text-gray-600">All systems operational</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <div className="font-semibold text-gray-900">Payment Gateway</div>
                <div className="text-sm text-gray-600">Fapshi connected</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <div className="font-semibold text-gray-900">Database</div>
                <div className="text-sm text-gray-600">Connected</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};