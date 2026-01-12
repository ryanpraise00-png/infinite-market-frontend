import axios from 'axios';
import type { AxiosInstance, AxiosError } from 'axios';
import type {
  AuthResponse,
  User,
  Product,
  ProductFilters,
  Cart,
  CartItem,
  Order,
  SellerOrder,
  Payment,
  Wallet,
  WalletTransaction,
  PayoutRequest,
  Seller,
} from '../types';
import { mockApiService } from './mockApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false'; // Default to true for development

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to attach token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
              const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
                refresh: refreshToken,
              });
              const { access } = response.data;
              localStorage.setItem('access_token', access);
              originalRequest.headers.Authorization = `Bearer ${access}`;
              return this.client(originalRequest);
            }
          } catch (refreshError) {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: {
    name: string;
    email: string;
    password: string;
    role?: 'buyer' | 'seller' | 'admin';
    storeName?: string;
    storeDescription?: string;
    idCardPhoto?: string;
  }): Promise<AuthResponse> {
    if (USE_MOCK_API) return mockApiService.register(data);
    const response = await this.client.post('/auth/register', data);
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    if (USE_MOCK_API) return mockApiService.login(email, password);
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  async refreshToken(refresh: string): Promise<{ access: string }> {
    if (USE_MOCK_API) return Promise.resolve({ access: refresh.replace('mock_refresh_', 'mock_token_') });
    const response = await this.client.post('/auth/refresh', { refresh });
    return response.data;
  }

  // User endpoints
  async getProfile(): Promise<User> {
    if (USE_MOCK_API) return mockApiService.getProfile();
    const response = await this.client.get('/users/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    if (USE_MOCK_API) return mockApiService.updateProfile(data);
    const response = await this.client.put('/users/profile', data);
    return response.data;
  }

  // Product endpoints
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    if (USE_MOCK_API) return mockApiService.getProducts(filters);
    const response = await this.client.get('/products', { params: filters });
    return response.data;
  }

  async getProduct(id: number): Promise<Product> {
    if (USE_MOCK_API) return mockApiService.getProduct(id);
    const response = await this.client.get(`/products/${id}`);
    return response.data;
  }

  async createProduct(data: Omit<Product, 'id' | 'seller_id' | 'created_at' | 'updated_at'>): Promise<Product> {
    if (USE_MOCK_API) return mockApiService.createProduct(data);
    const response = await this.client.post('/seller/products', data);
    return response.data;
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    if (USE_MOCK_API) return mockApiService.updateProduct(id, data);
    const response = await this.client.put(`/seller/products/${id}`, data);
    return response.data;
  }

  async deleteProduct(id: number): Promise<void> {
    if (USE_MOCK_API) return mockApiService.deleteProduct(id);
    await this.client.delete(`/seller/products/${id}`);
  }

  // Cart endpoints
  async getCart(): Promise<Cart> {
    if (USE_MOCK_API) return mockApiService.getCart();
    const response = await this.client.get('/cart');
    return response.data;
  }

  async addToCart(productId: number, quantity: number): Promise<CartItem> {
    if (USE_MOCK_API) return mockApiService.addToCart(productId, quantity);
    const response = await this.client.post('/cart/items', { product_id: productId, quantity });
    return response.data;
  }

  async updateCartItem(itemId: number, quantity: number): Promise<CartItem> {
    if (USE_MOCK_API) return mockApiService.updateCartItem(itemId, quantity);
    const response = await this.client.put(`/cart/items/${itemId}`, { quantity });
    return response.data;
  }

  async removeFromCart(itemId: number): Promise<void> {
    if (USE_MOCK_API) return mockApiService.removeFromCart(itemId);
    await this.client.delete(`/cart/items/${itemId}`);
  }

  // Order endpoints
  async createOrder(): Promise<Order> {
    if (USE_MOCK_API) return mockApiService.createOrder();
    const response = await this.client.post('/orders');
    return response.data;
  }

  async getOrder(id: number): Promise<Order> {
    if (USE_MOCK_API) return mockApiService.getOrder(id);
    const response = await this.client.get(`/orders/${id}`);
    return response.data;
  }

  async getOrders(): Promise<Order[]> {
    if (USE_MOCK_API) return mockApiService.getOrders();
    const response = await this.client.get('/orders');
    return response.data;
  }

  async getSellerOrders(): Promise<SellerOrder[]> {
    if (USE_MOCK_API) return mockApiService.getSellerOrders();
    const response = await this.client.get('/seller/orders');
    return response.data;
  }

  // Payment endpoints
  async initiatePayment(orderId: number): Promise<{ payment_url: string }> {
    if (USE_MOCK_API) return mockApiService.initiatePayment(orderId);
    const response = await this.client.post('/payments/initiate', { order_id: orderId });
    return response.data;
  }

  async getPaymentStatus(paymentId: number): Promise<Payment> {
    if (USE_MOCK_API) return mockApiService.getPaymentStatus(paymentId);
    const response = await this.client.get(`/payments/${paymentId}/status`);
    return response.data;
  }

  // Wallet endpoints
  async getWallet(): Promise<Wallet> {
    if (USE_MOCK_API) return mockApiService.getWallet();
    const response = await this.client.get('/wallet');
    return response.data;
  }

  async getWalletTransactions(): Promise<WalletTransaction[]> {
    if (USE_MOCK_API) return mockApiService.getWalletTransactions();
    const response = await this.client.get('/wallet/transactions');
    return response.data;
  }

  async requestPayout(amount: number): Promise<PayoutRequest> {
    if (USE_MOCK_API) return mockApiService.requestPayout(amount);
    const response = await this.client.post('/wallet/payout', { amount });
    return response.data;
  }

  // Admin endpoints
  async getUsers(): Promise<User[]> {
    if (USE_MOCK_API) return mockApiService.getUsers();
    const response = await this.client.get('/admin/users');
    return response.data;
  }

  async getSellers(): Promise<Seller[]> {
    if (USE_MOCK_API) return mockApiService.getSellers();
    const response = await this.client.get('/admin/sellers');
    return response.data;
  }

  async verifySeller(sellerId: number): Promise<Seller> {
    if (USE_MOCK_API) return mockApiService.verifySeller(sellerId);
    const response = await this.client.post(`/admin/sellers/${sellerId}/verify`);
    return response.data;
  }
}

export const apiService = new ApiService();