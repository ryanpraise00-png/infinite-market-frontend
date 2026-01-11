import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { apiService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import type { Order } from '../types';
import {
  Package,
  ArrowLeft,
  Calendar,
  DollarSign,
  Truck,
  CreditCard,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';

export const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'buyer') {
      navigate('/login');
      return;
    }

    if (!id) return;

    const fetchOrder = async () => {
      try {
        const data = await apiService.getOrder(parseInt(id));
        setOrder(data);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, user, navigate]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Order not found</h3>
            <Link
              to="/orders"
              className="text-blue-600 hover:text-blue-700"
            >
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/orders')}
          className="mb-4 text-blue-600 hover:text-blue-700 flex items-center gap-2"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Orders
        </button>

        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Package className="h-6 w-6 text-gray-400" />
                <h1 className="text-3xl font-bold text-gray-900">Order #{order.id}</h1>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              <div className="flex items-center gap-6 text-gray-600 mt-2">
                <div className="flex items-center gap-1">
                  <Calendar className="h-5 w-5" />
                  {new Date(order.created_at).toLocaleString()}
                </div>
                {order.payment && (
                  <div className="flex items-center gap-1">
                    <CreditCard className="h-5 w-5" />
                    Payment: {order.payment.status}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Amount</div>
              <div className="text-2xl font-bold text-blue-600">
                ${order.total_amount.toFixed(2)}
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Sellers</div>
              <div className="text-2xl font-bold text-green-600">
                {order.seller_orders?.length || 0}
              </div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Items</div>
              <div className="text-2xl font-bold text-purple-600">
                {order.seller_orders?.reduce(
                  (sum, so) => sum + (so.items?.length || 0),
                  0
                ) || 0}
              </div>
            </div>
          </div>
        </div>

        {/* Seller Orders */}
        <div className="space-y-6">
          {order.seller_orders?.map((sellerOrder) => (
            <div key={sellerOrder.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {sellerOrder.seller?.store_name || sellerOrder.seller?.name || 'Seller'}
                  </h3>
                  {sellerOrder.commission && (
                    <div className="text-sm text-gray-600">
                      Commission: {sellerOrder.commission.rate * 100}% ($
                      {sellerOrder.commission.amount.toFixed(2)})
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    ${sellerOrder.subtotal.toFixed(2)}
                  </div>
                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                      sellerOrder.status
                    )}`}
                  >
                    {sellerOrder.status.charAt(0).toUpperCase() + sellerOrder.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-700 mb-3">Items:</h4>
                <div className="space-y-3">
                  {sellerOrder.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      {item.product?.image ? (
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          <ShoppingBag className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                      <div className="flex-grow">
                        <Link
                          to={`/products/${item.product_id}`}
                          className="font-medium text-gray-900 hover:text-blue-600"
                        >
                          {item.product?.name || 'Product'}
                        </Link>
                        <div className="text-sm text-gray-600">
                          ${item.price_snapshot.toFixed(2)} × {item.quantity}
                        </div>
                      </div>
                      <div className="font-semibold">
                        ${(item.price_snapshot * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};