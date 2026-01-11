// User and Authentication Types
export type UserRole = 'buyer' | 'seller' | 'admin';

export interface User {
  id: number;
  image?: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  created_at: string;
}

export interface Buyer extends User {
  role: 'buyer';
}

export interface Seller extends User {
  role: 'seller';
  store_name?: string;
  store_description?: string;
  is_verified: boolean;
  commission_rate?: number;
  id_card_photo?: string;
  verification_status?: 'pending' | 'approved' | 'rejected';
  verification_notes?: string;
}

export interface Admin extends User {
  role: 'admin';
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User | Buyer | Seller | Admin;
}

// Product Types
export type ProductStatus = 'active' | 'inactive' | 'out_of_stock';

export interface Product {
  id: number;
  seller_id: number;
  seller?: Seller;
  image?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: ProductStatus;
  category?: string;
  rating?: number;
  review_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  min_price?: number;
  max_price?: number;
  seller_id?: number;
  status?: ProductStatus;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  image?: string;
  description?: string;
  product_count?: number;
}

// Cart Types
export interface CartItem {
  id: number;
  cart_id: number;
  product_id: number;
  product?: Product;
  quantity: number;
  price_snapshot: number;
}

export interface Cart {
  id: number;
  buyer_id: number;
  items: CartItem[];
}

// Order Types
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: number;
  seller_order_id: number;
  product_id: number;
  product?: Product;
  quantity: number;
  price_snapshot: number;
}

export interface SellerOrder {
  id: number;
  order_id: number;
  seller_id: number;
  seller?: Seller;
  subtotal: number;
  status: OrderStatus;
  items: OrderItem[];
  commission?: Commission;
  created_at?: string;
  updated_at?: string;
}

export interface Order {
  id: number;
  buyer_id: number;
  buyer?: Buyer;
  total_amount: number;
  status: OrderStatus;
  seller_orders: SellerOrder[];
  payment?: Payment;
  created_at: string;
  updated_at?: string;
}

export interface Commission {
  id: number;
  seller_order_id: number;
  rate: number;
  amount: number;
}

// Payment Types
export type PaymentProvider = 'fapshi';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: number;
  order_id: number;
  provider: PaymentProvider;
  amount: number;
  status: PaymentStatus;
  transaction_ref?: string;
  paid_at?: string;
}

// Wallet Types
export type WalletTransactionType = 'credit' | 'debit';
export type PayoutStatus = 'pending' | 'approved' | 'rejected' | 'completed';

export interface Wallet {
  id: number;
  user_id: number;
  balance: number;
  currency: string;
  updated_at: string;
}

export interface WalletTransaction {
  id: number;
  wallet_id: number;
  type: WalletTransactionType;
  amount: number;
  reference: string;
  created_at: string;
}

export interface PayoutRequest {
  id: number;
  wallet_id: number;
  amount: number;
  status: PayoutStatus;
  created_at: string;
  updated_at?: string;
}