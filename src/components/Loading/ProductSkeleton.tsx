export const ProductSkeleton = () => {
  return (
    <div className="card animate-pulse-soft">
      <div className="relative aspect-square w-full bg-gradient-to-br from-secondary-100 to-secondary-200 overflow-hidden">
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-pulse"></div>
        {/* Simulated image placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-secondary-200 rounded-lg animate-pulse"></div>
        </div>
      </div>
      <div className="p-5 space-y-3">
        {/* Category placeholder */}
        <div className="h-3 bg-secondary-200 rounded w-1/4 animate-pulse"></div>
        
        {/* Title placeholder */}
        <div className="space-y-2">
          <div className="h-5 bg-secondary-200 rounded w-full animate-pulse"></div>
          <div className="h-5 bg-secondary-200 rounded w-3/4 animate-pulse"></div>
        </div>
        
        {/* Rating placeholder */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div key={star} className="w-4 h-4 bg-secondary-200 rounded animate-pulse"></div>
            ))}
          </div>
          <div className="h-3 bg-secondary-200 rounded w-12 animate-pulse"></div>
        </div>
        
        {/* Price and stock placeholder */}
        <div className="flex items-center justify-between pt-2">
          <div className="h-7 bg-secondary-200 rounded w-20 animate-pulse"></div>
          <div className="h-4 bg-secondary-200 rounded w-16 animate-pulse"></div>
        </div>
        
        {/* Seller info placeholder */}
        <div className="flex items-center gap-2 pt-2 border-t border-secondary-100">
          <div className="w-6 h-6 bg-secondary-200 rounded-full animate-pulse"></div>
          <div className="h-3 bg-secondary-200 rounded w-24 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className="animate-fade-in"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <ProductSkeleton />
        </div>
      ))}
    </div>
  );
};

// Additional skeleton components
export const ButtonSkeleton = ({ width = 'w-20', height = 'h-10' }: { width?: string; height?: string }) => {
  return (
    <div className={`${width} ${height} bg-secondary-200 rounded-xl animate-pulse-soft`}></div>
  );
};

export const TextSkeleton = ({ width = 'w-full', height = 'h-4', lines = 1 }: { width?: string; height?: string; lines?: number }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${height} bg-secondary-200 rounded animate-pulse ${
            i === lines - 1 ? 'w-3/4' : width
          }`}
        ></div>
      ))}
    </div>
  );
};

export const AvatarSkeleton = ({ size = 'w-8 h-8' }: { size?: string }) => {
  return (
    <div className={`${size} bg-secondary-200 rounded-full animate-pulse-soft`}></div>
  );
};

export const CardSkeleton = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="card animate-pulse-soft">
      {children || (
        <div className="p-6 space-y-4">
          <div className="h-6 bg-secondary-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-secondary-200 rounded w-full animate-pulse"></div>
          <div className="h-4 bg-secondary-200 rounded w-2/3 animate-pulse"></div>
        </div>
      )}
    </div>
  );
};

// Loading spinner component
export const LoadingSpinner = ({ size = 'w-6 h-6', className = '' }: { size?: string; className?: string }) => {
  return (
    <div className={`${size} animate-spin rounded-full border-2 border-secondary-200 border-t-primary-500 ${className}`}></div>
  );
};

// Pulse loading dots
export const LoadingDots = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`flex gap-1 ${className}`}>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce-soft" style={{ animationDelay: '0ms' }}></div>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce-soft" style={{ animationDelay: '150ms' }}></div>
      <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce-soft" style={{ animationDelay: '300ms' }}></div>
    </div>
  );
};

// Full page loader
export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-secondary-200 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <div className="text-secondary-600 font-medium">Loading...</div>
        <LoadingDots className="justify-center" />
      </div>
    </div>
  );
};