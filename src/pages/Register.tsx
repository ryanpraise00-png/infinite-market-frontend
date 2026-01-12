import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserPlus, Mail, Lock, User, AlertCircle, Upload, FileImage, X, Eye, EyeOff, Store, ShoppingBag } from 'lucide-react';

export const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'buyer' as 'buyer' | 'seller',
    storeName: '',
    storeDescription: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [idCardPhoto, setIdCardPhoto] = useState<File | null>(null);
  const [idCardPreview, setIdCardPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }
      setIdCardPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdCardPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const removeIdCard = () => {
    setIdCardPhoto(null);
    setIdCardPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.role === 'seller') {
      if (!idCardPhoto) {
        setError('ID card photo is required for seller registration');
        return;
      }
      if (!formData.storeName.trim()) {
        setError('Store name is required for seller registration');
        return;
      }
    }

    setLoading(true);

    try {
      // Convert file to base64 for mock API (in real app, upload to server)
      let idCardBase64: string | undefined;
      if (idCardPhoto) {
        idCardBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(idCardPhoto);
        });
      }

      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        storeName: formData.role === 'seller' ? formData.storeName : undefined,
        storeDescription: formData.role === 'seller' ? formData.storeDescription : undefined,
        idCardPhoto: idCardBase64,
      });
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className={`max-w-4xl w-full space-y-8 animate-scale-in`}>
        {/* Logo and Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-medium mb-4">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gradient-primary mb-2">Join Infinite Market</h1>
          <p className="text-lg text-slate-600">Create your account and start shopping or selling</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 animate-slide-down">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {/* Registration Form */}
        <form className="max-w-2xl mx-auto mt-8 space-y-8" onSubmit={handleSubmit}>
          {/* Role Selection */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
            <label className="block text-sm font-semibold text-slate-700 mb-4">I want to</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'buyer' })}
                className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                  formData.role === 'buyer'
                    ? 'border-blue-500 bg-blue-50 shadow-medium'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    formData.role === 'buyer' ? 'bg-blue-500' : 'bg-slate-200'
                  }`}>
                    <ShoppingBag className={`w-6 h-6 ${formData.role === 'buyer' ? 'text-white' : 'text-slate-600'}`} />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-slate-900">Buy Products</h3>
                    <p className="text-sm text-slate-600 mt-1">Shop from thousands of sellers</p>
                  </div>
                </div>
                {formData.role === 'buyer' && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'seller' })}
                className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                  formData.role === 'seller'
                    ? 'border-purple-500 bg-purple-50 shadow-medium'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    formData.role === 'seller' ? 'bg-purple-500' : 'bg-slate-200'
                  }`}>
                    <Store className={`w-6 h-6 ${formData.role === 'seller' ? 'text-white' : 'text-slate-600'}`} />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-slate-900">Sell Products</h3>
                    <p className="text-sm text-slate-600 mt-1">Start your online store</p>
                  </div>
                </div>
                {formData.role === 'seller' && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Basic Information */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 space-y-6">
            <h3 className="font-semibold text-slate-900 text-lg">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="group">
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="group">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Password Field */}
              <div className="group">
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-12 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400"
                    placeholder="•••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                    ) : (
                      <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="group">
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-12 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-slate-400"
                    placeholder="•••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                    ) : (
                      <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Information */}
          {formData.role === 'seller' && (
            <div className="bg-purple-50/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-200 space-y-6">
              <h3 className="font-semibold text-slate-900 text-lg flex items-center gap-2">
                <Store className="w-5 h-5 text-purple-600" />
                Store Information
              </h3>
              
              <div className="space-y-6">
                {/* Store Name */}
                <div className="group">
                  <label htmlFor="storeName" className="block text-sm font-semibold text-slate-700 mb-2">
                    Store Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="storeName"
                    name="storeName"
                    type="text"
                    required
                    value={formData.storeName}
                    onChange={handleChange}
                    className="block w-full px-4 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 placeholder-slate-400"
                    placeholder="My Awesome Store"
                  />
                </div>

                {/* Store Description */}
                <div className="group">
                  <label htmlFor="storeDescription" className="block text-sm font-semibold text-slate-700 mb-2">
                    Store Description
                  </label>
                  <textarea
                    id="storeDescription"
                    name="storeDescription"
                    value={formData.storeDescription}
                    onChange={handleChange}
                    rows={3}
                    className="block w-full px-4 py-3.5 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 placeholder-slate-400 resize-none"
                    placeholder="Tell us about your store..."
                  />
                </div>

                {/* ID Card Upload */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    ID Card Photo <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-4">
                    {!idCardPreview ? (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50/50 transition-all duration-300 bg-white/30"
                      >
                        <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-700 font-medium mb-1">
                          Click to upload your ID card photo
                        </p>
                        <p className="text-sm text-slate-500">
                          PNG, JPG up to 5MB
                        </p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    ) : (
                      <div className="relative border-2 border-slate-300 rounded-xl p-4 bg-white/30">
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0">
                            <img
                              src={idCardPreview}
                              alt="ID Card preview"
                              className="w-32 h-20 object-cover rounded-lg border border-slate-200"
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex items-center gap-2 text-slate-700 mb-1">
                              <FileImage className="w-5 h-5" />
                              <span className="font-medium">{idCardPhoto?.name}</span>
                            </div>
                            <p className="text-sm text-slate-500">
                              {(idCardPhoto?.size || 0) / 1024 / 1024 < 1
                                ? `${Math.round((idCardPhoto?.size || 0) / 1024)} KB`
                                : `${((idCardPhoto?.size || 0) / 1024 / 1024).toFixed(2)} MB`}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={removeIdCard}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    )}
                    <p className="text-xs text-slate-500 bg-purple-100/50 rounded-lg p-3">
                      <strong>Verification Notice:</strong> Please upload a clear photo of your government-issued ID card. This will be reviewed by our admin team for verification. This process typically takes 1-2 business days.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="max-w-md mx-auto">
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-medium hover:shadow-lg hover:-translate-y-0.5"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span className="ml-2">Creating account...</span>
                </div>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 mr-2" />
                  Create Account
                </>
              )}
            </button>
          </div>

          {/* Sign In Link */}
          <div className="text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};