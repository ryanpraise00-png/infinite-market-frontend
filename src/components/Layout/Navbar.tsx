import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  ShoppingBag,
  User,
  LogOut,
  Menu,
  X,
  ShoppingCart,
  Package,
  Wallet,
  Settings,
  Users,
  Shield,
  Store,
  FileText,
  Search,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const getRoleLinks = () => {
    if (!user) return [];

    switch (user.role) {
      case 'buyer':
        return [
          { to: '/cart', label: 'Cart', icon: ShoppingCart },
          { to: '/orders', label: 'Orders', icon: Package },
          { to: '/profile', label: 'Profile', icon: User },
        ];
      case 'seller':
        return [
          { to: '/seller/dashboard', label: 'Dashboard', icon: Store },
          { to: '/seller/products', label: 'Products', icon: Package },
          { to: '/seller/orders', label: 'Orders', icon: ShoppingBag },
          { to: '/seller/wallet', label: 'Wallet', icon: Wallet },
          { to: '/profile', label: 'Profile', icon: User },
        ];
      case 'admin':
        return [
          { to: '/admin/dashboard', label: 'Dashboard', icon: Shield },
          { to: '/admin/users', label: 'Users', icon: Users },
          { to: '/admin/sellers', label: 'Sellers', icon: Store },
          { to: '/admin/products', label: 'Products', icon: Package },
          { to: '/admin/orders', label: 'Orders', icon: FileText },
          { to: '/profile', label: 'Profile', icon: User },
        ];
      default:
        return [];
    }
  };

  const roleLinks = getRoleLinks();

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-lg blur-md opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-lg shadow-medium">
                  <ShoppingBag className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-bold text-gradient-primary">Infinite Market</span>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Sparkles className="w-3 h-3 text-purple-500" />
                  <span>Premium Commerce</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
              </div>
            </form>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link
              to="/products"
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-white/50 transition-all duration-300 flex items-center gap-2"
            >
              <Package className="h-4 w-4" />
              Products
            </Link>

            {user ? (
              <>
                {roleLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-white/50 transition-all duration-300 flex items-center gap-2"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-white/50 transition-all duration-300"
                  >
                    <div className="relative">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-medium">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      {user.role === 'admin' && (
                        <div className="absolute -top-1 -right-1 h-3 w-3 bg-purple-500 rounded-full flex items-center justify-center">
                          <Shield className="h-2 w-2 text-white" />
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{user.name}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`} />
                  </button>

                  {userMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setUserMenuOpen(false)}
                      ></div>
                      <div className="absolute right-0 mt-2 w-56 glass rounded-2xl shadow-lg py-2 z-20 animate-slide-down">
                        <Link
                          to="/profile"
                          className="block px-4 py-3 text-sm text-slate-700 hover:bg-white/50 transition-colors flex items-center gap-3"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <User className="h-4 w-4 text-slate-600" />
                          </div>
                          <div>
                            <div className="font-medium">Profile</div>
                            <div className="text-xs text-slate-500">Manage your account</div>
                          </div>
                        </Link>
                        <Link
                          to="/settings"
                          className="block px-4 py-3 text-sm text-slate-700 hover:bg-white/50 transition-colors flex items-center gap-3"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <Settings className="h-4 w-4 text-slate-600" />
                          </div>
                          <div>
                            <div className="font-medium">Settings</div>
                            <div className="text-xs text-slate-500">Preferences & more</div>
                          </div>
                        </Link>
                        <div className="border-t border-slate-200 my-2"></div>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3"
                        >
                          <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                            <LogOut className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-medium">Logout</div>
                            <div className="text-xs text-slate-500">Sign out of your account</div>
                          </div>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-white/50 transition-all duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-white/50 transition-all duration-300"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 animate-slide-down">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </form>

            <div className="flex flex-col space-y-2">
              <Link
                to="/products"
                className="px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 transition-colors flex items-center gap-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Package className="h-5 w-5" />
                Products
              </Link>
              
              {user ? (
                <>
                  {roleLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 transition-colors flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="px-4 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50 transition-colors text-left flex items-center gap-3"
                  >
                    <LogOut className="h-5 w-5" />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2">
                  <Link
                    to="/login"
                    className="px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-white/50 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};