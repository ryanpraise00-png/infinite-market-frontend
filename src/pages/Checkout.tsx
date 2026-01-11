import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import type { Cart, Order } from '../types';
import { CreditCard, ShoppingCart, Loader, AlertCircle, CheckCircle } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'buyer') {
      navigate('/login');
      return;
    }

    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      const data = await apiService.getCart();
      if (!data.items || data.items.length === 0) {
        navigate('/cart');
        return;
      }
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const getTotal = () => {
    if (!cart) return 0;
    return cart.items.reduce((sum, item) => sum + item.price_snapshot * item.quantity, 0);
  };

  const handlePlaceOrder = async () => {
    if (!cart || cart.items.length === 0) return;

    setProcessing(true);
    setError('');

    try {
      // Create order
      const order: Order = await apiService.createOrder();

      // Initiate payment
      const { payment_url } = await apiService.initiatePayment(order.id);

      // Redirect to payment page
      window.location.href = payment_url;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to place order. Please try again.');
      setProcessing(false);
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

  if (!cart || cart.items.length === 0) {
    return null; // Will redirect to cart
  }

  // Group items by seller
  const itemsBySeller = cart.items.reduce((acc, item) => {
    const sellerId = item.product?.seller_id || 0;
    if (!acc[sellerId]) {
      acc[sellerId] = [];
    }
    acc[sellerId].push(item);
    return acc;
  }, {} as Record<number, typeof cart.items>);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h2>

            <div className="space-y-6">
              {Object.entries(itemsBySeller).map(([sellerId, items]) => (
                <div key={sellerId} className="border-b pb-6 last:border-0">
                  {items[0]?.product?.seller && (
                    <h3 className="font-semibold text-lg mb-4">
                      Seller: {items[0].product.seller.store_name || items[0].product.seller.name}
                    </h3>
                  )}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {item.product?.image && (
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          )}
                          <div>
                            <div className="font-medium">{item.product?.name || 'Product'}</div>
                            <div className="text-sm text-gray-600">
                              ${item.price_snapshot.toFixed(2)} × {item.quantity}
                            </div>
                          </div>
                        </div>
                        <div className="font-semibold">
                          ${(item.price_snapshot * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-2">
                  <span>Total</span>
                  <span className="text-blue-600">${getTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment</h2>

              <div className="mb-6">
                <div className="flex items-center gap-3 p-4 border-2 border-blue-600 rounded-lg bg-blue-50">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Fapshi Payment</div>
                    <div className="text-sm text-gray-600">Secure payment gateway</div>
                  </div>
                </div>
              </div>

              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Total Amount</div>
                <div className="text-3xl font-bold text-blue-600">${getTotal().toFixed(2)}</div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={processing}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5" />
                    Pay with Fapshi
                  </>
                )}
              </button>

              <p className="mt-4 text-xs text-gray-500 text-center">
                You will be redirected to Fapshi to complete your payment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};