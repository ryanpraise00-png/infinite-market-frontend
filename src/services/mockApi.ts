// Mock API service using localStorage for development/testing
import type {
  AuthResponse,
  User,
  Seller,
  Admin,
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
} from '../types';

const STORAGE_KEYS = {
  USERS: 'infinite_market_users',
  PRODUCTS: 'infinite_market_products',
  CARTS: 'infinite_market_carts',
  ORDERS: 'infinite_market_orders',
  WALLETS: 'infinite_market_wallets',
  TRANSACTIONS: 'infinite_market_transactions',
};

// Helper functions
const getItem = <T>(key: string, defaultValue: T[]): T[] => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setItem = <T>(key: string, value: T[]): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

const generateId = (): number => {
  return Date.now() + Math.floor(Math.random() * 1000);
};

// Seed products data
const seedProducts: Omit<Product, 'id'>[] = [
  // Electronics
  {
    seller_id: 0,
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life. Perfect for music lovers and professionals.',
    price: 149.99,
    stock: 50,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Smart Watch Series 8',
    description: 'Advanced fitness tracking, heart rate monitoring, and smartphone integration. Water resistant up to 50m.',
    price: 299.99,
    stock: 30,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 29.99,
    stock: 100,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&h=500&fit=crop',
  },
  
  // Clothing & Fashion
  {
    seller_id: 0,
    name: 'Classic Denim Jacket',
    description: 'Vintage-style denim jacket with modern fit. Made from premium cotton denim. Perfect for all seasons.',
    price: 79.99,
    stock: 45,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Premium Leather Sneakers',
    description: 'Handcrafted leather sneakers with cushioned sole. Available in multiple colors. Comfortable for daily wear.',
    price: 129.99,
    stock: 60,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Designer Sunglasses',
    description: 'UV-protected polarized sunglasses with anti-glare coating. Trendy frame design for style and protection.',
    price: 89.99,
    stock: 75,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop',
  },
  
  // Home & Kitchen
  {
    seller_id: 0,
    name: 'Stainless Steel Cookware Set',
    description: '10-piece professional cookware set. Dishwasher safe, oven safe up to 500°F. Even heat distribution.',
    price: 199.99,
    stock: 25,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Coffee Maker with Grinder',
    description: 'Programmable coffee maker with built-in burr grinder. 12-cup capacity. Fresh ground coffee at your schedule.',
    price: 179.99,
    stock: 40,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1517668808823-f8c0b8404db8?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Smart Home Security Camera',
    description: '1080p HD security camera with night vision. Motion detection, two-way audio, and cloud storage.',
    price: 89.99,
    stock: 55,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop',
  },
  
  // Books & Media
  {
    seller_id: 0,
    name: 'Best Selling Novel Collection',
    description: 'Set of 5 bestselling novels from award-winning authors. Hardcover editions with beautiful covers.',
    price: 69.99,
    stock: 80,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Programming Book Bundle',
    description: 'Complete programming guide set covering JavaScript, Python, and React. Perfect for developers.',
    price: 99.99,
    stock: 35,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=500&fit=crop',
  },
  
  // Sports & Outdoors
  {
    seller_id: 0,
    name: 'Yoga Mat Premium',
    description: 'Non-slip eco-friendly yoga mat with carrying strap. Extra thick for maximum comfort during workouts.',
    price: 39.99,
    stock: 90,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Waterproof Backpack',
    description: 'Durable 30L backpack with waterproof coating. Perfect for hiking, travel, and daily use. Multiple compartments.',
    price: 79.99,
    stock: 50,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Running Shoes Pro',
    description: 'Lightweight running shoes with breathable mesh upper. Cushioned midsole for impact absorption. Perfect for long runs.',
    price: 119.99,
    stock: 65,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
  },
  
  // Beauty & Personal Care
  {
    seller_id: 0,
    name: 'Skincare Gift Set',
    description: 'Complete skincare routine set with cleanser, toner, serum, and moisturizer. Suitable for all skin types.',
    price: 89.99,
    stock: 70,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
  },
  {
    seller_id: 0,
    name: 'Electric Toothbrush',
    description: 'Sonic electric toothbrush with multiple cleaning modes. 2-week battery life. Includes travel case.',
    price: 59.99,
    stock: 85,
    status: 'active',
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c10?w=500&h=500&fit=crop',
  },
];

class MockApiService {
  private users: User[] = [];
  private products: Product[] = [];
  private carts: Cart[] = [];
  private orders: Order[] = [];
  private wallets: Wallet[] = [];
  private transactions: WalletTransaction[] = [];
  private currentUser: User | null = null;

  constructor() {
    this.loadFromStorage();
    this.initializeSeedData();
  }

  private loadFromStorage() {
    this.users = getItem<User>(STORAGE_KEYS.USERS, []);
    this.products = getItem<Product>(STORAGE_KEYS.PRODUCTS, []);
    this.carts = getItem<Cart>(STORAGE_KEYS.CARTS, []);
    this.orders = getItem<Order>(STORAGE_KEYS.ORDERS, []);
    this.wallets = getItem<Wallet>(STORAGE_KEYS.WALLETS, []);
    this.transactions = getItem<WalletTransaction>(STORAGE_KEYS.TRANSACTIONS, []);
  }

  private saveToStorage() {
    setItem(STORAGE_KEYS.USERS, this.users);
    setItem(STORAGE_KEYS.PRODUCTS, this.products);
    setItem(STORAGE_KEYS.CARTS, this.carts);
    setItem(STORAGE_KEYS.ORDERS, this.orders);
    setItem(STORAGE_KEYS.WALLETS, this.wallets);
    setItem(STORAGE_KEYS.TRANSACTIONS, this.transactions);
  }

  private initializeSeedData() {
    // Only initialize products if storage is empty
    if (this.products.length === 0) {
      const categories = ['Electronics', 'Fashion', 'Home', 'Books', 'Sports', 'Beauty'];
      this.products = seedProducts.map((p, index) => ({
        ...p,
        id: index + 1,
        seller_id: 1, // Default seller ID
        category: categories[index % categories.length],
        rating: 4 + Math.random(),
        review_count: Math.floor(Math.random() * 500) + 10,
      }));
      this.saveToStorage();
    }
  }

  // Auth methods
  async register(data: {
    name: string;
    email: string;
    password: string;
    role?: 'buyer' | 'seller' | 'admin';
    storeName?: string;
    storeDescription?: string;
    idCardPhoto?: string;
  }): Promise<AuthResponse> {
    // Check if user already exists
    const existingUser = this.users.find((u) => u.email === data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const baseUser: User = {
      id: generateId(),
      name: data.name,
      email: data.email,
      role: data.role || 'buyer',
      status: 'active',
      created_at: new Date().toISOString(),
    };

    let newUser: User;
    if (data.role === 'seller') {
      newUser = {
        ...baseUser,
        role: 'seller',
      } as Seller;
      (newUser as Seller).store_name = data.storeName;
      (newUser as Seller).store_description = data.storeDescription;
      (newUser as Seller).is_verified = false;
      (newUser as Seller).id_card_photo = data.idCardPhoto;
      (newUser as Seller).verification_status = 'pending';
    } else if (data.role === 'admin') {
      newUser = {
        ...baseUser,
        role: 'admin',
      } as Admin;
    } else {
      newUser = baseUser;
    }

    this.users.push(newUser);
    
    // Create wallet for user
    const wallet: Wallet = {
      id: generateId(),
      user_id: newUser.id,
      balance: 0,
      currency: 'USD',
      updated_at: new Date().toISOString(),
    };
    this.wallets.push(wallet);

    // Create cart for buyers
    if (newUser.role === 'buyer') {
      const cart: Cart = {
        id: generateId(),
        buyer_id: newUser.id,
        items: [],
      };
      this.carts.push(cart);
    }

    this.saveToStorage();

    return {
      access: `mock_token_${newUser.id}`,
      refresh: `mock_refresh_${newUser.id}`,
      user: newUser,
    };
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const user = this.users.find((u) => u.email === email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    return {
      access: `mock_token_${user.id}`,
      refresh: `mock_refresh_${user.id}`,
      user,
    };
  }

  // User methods
  async getProfile(): Promise<User> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const user = this.users.find((u) => u.id === userId);
    if (!user) throw new Error('User not found');
    
    return user;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const userIndex = this.users.findIndex((u) => u.id === userId);
    if (userIndex === -1) throw new Error('User not found');
    
    this.users[userIndex] = { ...this.users[userIndex], ...data };
    this.saveToStorage();
    
    return this.users[userIndex];
  }

  // Product methods
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    let filtered = [...this.products];

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    if (filters?.status) {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    if (filters?.min_price !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.min_price!);
    }

    if (filters?.max_price !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.max_price!);
    }

    return filtered;
  }

  async getProduct(id: number): Promise<Product> {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  }

  async createProduct(data: Omit<Product, 'id' | 'seller_id' | 'created_at' | 'updated_at'>): Promise<Product> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const newProduct: Product = {
      ...data,
      id: generateId(),
      seller_id: userId,
    };
    
    this.products.push(newProduct);
    this.saveToStorage();
    
    return newProduct;
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    const productIndex = this.products.findIndex((p) => p.id === id);
    if (productIndex === -1) throw new Error('Product not found');
    
    this.products[productIndex] = { ...this.products[productIndex], ...data };
    this.saveToStorage();
    
    return this.products[productIndex];
  }

  async deleteProduct(id: number): Promise<void> {
    const productIndex = this.products.findIndex((p) => p.id === id);
    if (productIndex === -1) throw new Error('Product not found');
    
    this.products[productIndex].status = 'inactive';
    this.saveToStorage();
  }

  // Cart methods
  async getCart(): Promise<Cart> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    let cart = this.carts.find((c) => c.buyer_id === userId);
    
    if (!cart) {
      cart = {
        id: generateId(),
        buyer_id: userId,
        items: [],
      };
      this.carts.push(cart);
      this.saveToStorage();
    }
    
    // Populate product data
    cart.items = cart.items.map((item) => {
      const product = this.products.find((p) => p.id === item.product_id);
      return { ...item, product };
    });
    
    return cart;
  }

  async addToCart(productId: number, quantity: number): Promise<CartItem> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const cart = this.carts.find((c) => c.buyer_id === userId);
    if (!cart) throw new Error('Cart not found');
    
    const product = this.products.find((p) => p.id === productId);
    if (!product) throw new Error('Product not found');
    
    const existingItem = cart.items.find((item) => item.product_id === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
      this.saveToStorage();
      return existingItem;
    }
    
    const newItem: CartItem = {
      id: generateId(),
      cart_id: cart.id,
      product_id: productId,
      quantity,
      price_snapshot: product.price,
      product,
    };
    
    cart.items.push(newItem);
    this.saveToStorage();
    
    return newItem;
  }

  async updateCartItem(itemId: number, quantity: number): Promise<CartItem> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const cart = this.carts.find((c) => c.buyer_id === userId);
    if (!cart) throw new Error('Cart not found');
    
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) throw new Error('Item not found');
    
    item.quantity = quantity;
    this.saveToStorage();
    
    return item;
  }

  async removeFromCart(itemId: number): Promise<void> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const cart = this.carts.find((c) => c.buyer_id === userId);
    if (!cart) throw new Error('Cart not found');
    
    cart.items = cart.items.filter((i) => i.id !== itemId);
    this.saveToStorage();
  }

  // Order methods
  async createOrder(): Promise<Order> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const cart = this.carts.find((c) => c.buyer_id === userId);
    if (!cart || cart.items.length === 0) throw new Error('Cart is empty');
    
    // Group items by seller
    const itemsBySeller = cart.items.reduce((acc, item) => {
      const sellerId = item.product?.seller_id || 0;
      if (!acc[sellerId]) acc[sellerId] = [];
      acc[sellerId].push(item);
      return acc;
    }, {} as Record<number, CartItem[]>);
    
    const sellerOrders: SellerOrder[] = Object.entries(itemsBySeller).map(([sellerId, items]) => {
      const subtotal = items.reduce((sum, item) => sum + item.price_snapshot * item.quantity, 0);
      return {
        id: generateId(),
        order_id: 0, // Will be set below
        seller_id: parseInt(sellerId),
        subtotal,
        status: 'pending',
        items: items.map((item) => ({
          id: generateId(),
          seller_order_id: 0, // Will be set below
          product_id: item.product_id,
          quantity: item.quantity,
          price_snapshot: item.price_snapshot,
          product: item.product,
        })),
      };
    });
    
    const totalAmount = sellerOrders.reduce((sum, so) => sum + so.subtotal, 0);
    const orderId = generateId();
    
    sellerOrders.forEach((so) => {
      so.order_id = orderId;
      so.items.forEach((item) => {
        item.seller_order_id = so.id;
      });
    });
    
    const order: Order = {
      id: orderId,
      buyer_id: userId,
      total_amount: totalAmount,
      status: 'pending',
      seller_orders: sellerOrders,
      created_at: new Date().toISOString(),
    };
    
    this.orders.push(order);
    cart.items = [];
    this.saveToStorage();
    
    return order;
  }

  async getOrder(id: number): Promise<Order> {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  }

  async getOrders(): Promise<Order[]> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const user = this.users.find((u) => u.id === userId);
    
    // Admins can see all orders, regular users see only their own
    if (user && user.role === 'admin') {
      return [...this.orders];
    }
    
    return this.orders.filter((o) => o.buyer_id === userId);
  }

  async getSellerOrders(): Promise<SellerOrder[]> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const allOrders = this.orders.filter((o) =>
      o.seller_orders?.some((so) => so.seller_id === userId)
    );
    
    const sellerOrders: SellerOrder[] = [];
    allOrders.forEach((order) => {
      const so = order.seller_orders?.find((so) => so.seller_id === userId);
      if (so) sellerOrders.push(so);
    });
    
    return sellerOrders;
  }

  // Payment methods
  async initiatePayment(orderId: number): Promise<{ payment_url: string }> {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    
    // Simulate payment - in real app, this would redirect to Fapshi
    // For mock, we'll just mark as completed
    order.status = 'processing';
    const payment: Payment = {
      id: generateId(),
      order_id: orderId,
      provider: 'fapshi',
      amount: order.total_amount,
      status: 'completed',
      transaction_ref: `TXN_${generateId()}`,
      paid_at: new Date().toISOString(),
    };
    order.payment = payment;
    
    // Process seller orders and credit wallets
    if (order.seller_orders) {
      order.seller_orders.forEach((so) => {
        so.status = 'processing';
        const wallet = this.wallets.find((w) => w.user_id === so.seller_id);
        if (wallet) {
          wallet.balance += so.subtotal * 0.9; // 10% commission
          wallet.updated_at = new Date().toISOString();
        }
      });
    }
    
    this.saveToStorage();
    
    // Return mock payment URL (in real app, this would be Fapshi URL)
    return {
      payment_url: `/payment-success?order_id=${orderId}`,
    };
  }

  async getPaymentStatus(paymentId: number): Promise<Payment> {
    const orders = this.orders.filter((o) => o.payment?.id === paymentId);
    const payment = orders[0]?.payment;
    if (!payment) throw new Error('Payment not found');
    return payment;
  }

  // Wallet methods
  async getWallet(): Promise<Wallet> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    let wallet = this.wallets.find((w) => w.user_id === userId);
    
    if (!wallet) {
      wallet = {
        id: generateId(),
        user_id: userId,
        balance: 0,
        currency: 'USD',
        updated_at: new Date().toISOString(),
      };
      this.wallets.push(wallet);
      this.saveToStorage();
    }
    
    return wallet;
  }

  async getWalletTransactions(): Promise<WalletTransaction[]> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const wallet = this.wallets.find((w) => w.user_id === userId);
    if (!wallet) return [];
    
    return this.transactions.filter((t) => t.wallet_id === wallet.id);
  }

  async requestPayout(amount: number): Promise<PayoutRequest> {
    const token = localStorage.getItem('access_token');
    if (!token) throw new Error('Not authenticated');
    
    const userId = parseInt(token.replace('mock_token_', ''));
    const wallet = this.wallets.find((w) => w.user_id === userId);
    if (!wallet) throw new Error('Wallet not found');
    
    if (amount > wallet.balance) throw new Error('Insufficient balance');
    
    wallet.balance -= amount;
    wallet.updated_at = new Date().toISOString();
    
    const transaction: WalletTransaction = {
      id: generateId(),
      wallet_id: wallet.id,
      type: 'debit',
      amount,
      reference: `PAYOUT_${generateId()}`,
      created_at: new Date().toISOString(),
    };
    
    this.transactions.push(transaction);
    this.saveToStorage();
    
    return {
      id: generateId(),
      wallet_id: wallet.id,
      amount,
      status: 'pending',
      created_at: new Date().toISOString(),
    };
  }

  // Admin methods
  async getUsers(): Promise<User[]> {
    return [...this.users];
  }

  async getSellers(): Promise<Seller[]> {
    return this.users.filter((u) => u.role === 'seller') as Seller[];
  }

  async verifySeller(sellerId: number): Promise<Seller> {
    const seller = this.users.find((u) => u.id === sellerId && u.role === 'seller') as Seller;
    if (!seller) throw new Error('Seller not found');
    
    seller.is_verified = true;
    seller.verification_status = 'approved';
    this.saveToStorage();
    
    return seller;
  }
}

export const mockApiService = new MockApiService();