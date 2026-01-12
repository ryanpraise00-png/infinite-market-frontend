import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { ShoppingCart, Heart, Star, Eye, Zap, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { apiService } from '../../services/api';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { user } = useAuth();
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user || user.role !== 'buyer') {
      window.location.href = '/login';
      return;
    }

    setAddingToCart(true);
    try {
      await apiService.addToCart(product.id, 1);
      // Show success feedback (you can add a toast notification here)
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    // TODO: Implement wishlist API
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 5;
  const hasDiscount = false; // You can add discount logic here

  return (
    <div
      className="card card-hover relative overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/products/${product.id}`} className="block">
        {/* Product Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-all duration-700 ${
                isHovered ? 'scale-110 rotate-1' : 'scale-100 rotate-0'
              }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
              <ShoppingCart className="w-16 h-16 text-slate-400" />
            </div>
          )}
          
          {/* Overlay gradient on hover */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />

          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isOutOfStock && (
              <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-medium animate-pulse">
                Out of Stock
              </div>
            )}
            {isLowStock && !isOutOfStock && (
              <div className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-medium flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Only {product.stock} left
              </div>
            )}
            {hasDiscount && (
              <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-medium">
                -20% OFF
              </div>
            )}
          </div>

          {/* Action buttons overlay */}
          <div
            className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-500 ${
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
          >
            <button
              onClick={handleWishlist}
              className={`p-2.5 rounded-full glass transition-all duration-300 hover:scale-110 ${
                isWishlisted
                  ? 'bg-red-500 text-white shadow-lg'
                  : 'bg-white/90 text-slate-700 hover:bg-red-500 hover:text-white shadow-soft'
              }`}
              title="Add to wishlist"
            >
              <Heart className={`w-4 h-4 transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : ''}`} />
            </button>
            {onQuickView && (
              <button
                onClick={handleQuickView}
                className="p-2.5 rounded-full bg-white/90 text-slate-700 hover:bg-blue-500 hover:text-white transition-all duration-300 glass hover:scale-110 shadow-soft"
                title="Quick view"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick add to cart button */}
          {product.stock > 0 && (
            <div
              className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 ${
                isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="glass-dark rounded-xl p-1">
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2.5 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 shadow-medium hover:shadow-lg hover:scale-105"
                >
                  {addingToCart ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Adding...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="p-5 space-y-3">
          {/* Category */}
          {product.category && (
            <div className="text-xs text-slate-500 uppercase tracking-wider font-medium">
              {product.category}
            </div>
          )}

          {/* Product name */}
          <h3 className="font-semibold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300 text-lg">
            {product.name}
          </h3>

          {/* Rating and Reviews */}
          {product.rating !== undefined && (
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 transition-all duration-200 ${
                      star <= Math.round(product.rating || 0)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-slate-600 font-medium">
                {product.rating?.toFixed(1)} ({product.review_count || 0})
              </span>
              {product.rating && product.rating >= 4.5 && (
                <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                  <TrendingUp className="w-3 h-3" />
                  Trending
                </div>
              )}
            </div>
          )}

          {/* Price and Stock */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-slate-500 line-through">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {product.stock > 0 ? (
                <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  In Stock
                </span>
              ) : (
                <span className="text-xs text-red-600 font-medium">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Seller info */}
          {product.seller && (
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-semibold text-blue-600">
                  {product.seller.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-xs text-slate-600 font-medium">
                {product.seller.store_name || product.seller.name}
              </span>
              {product.seller.is_verified && (
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};