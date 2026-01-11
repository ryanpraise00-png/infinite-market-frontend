# Infinite Market - E-Commerce Marketplace Platform

A modern, multi-vendor e-commerce marketplace built with React, TypeScript, and Tailwind CSS. The platform supports three user roles: Buyers, Sellers, and Administrators, with integrated payment processing and automated commission management.

## Features

### For Buyers
- Browse products from multiple sellers
- Shopping cart with multi-seller support
- Unified checkout process
- Order tracking and history
- Secure payment integration (Fapshi)

### For Sellers
- Dashboard with sales analytics
- Product management (add, edit, delete)
- Order management and fulfillment
- Wallet system with payout requests
- Commission tracking

### For Administrators
- User management
- Seller verification system
- Platform oversight and analytics
- Commission configuration

## Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API running (Python/Django backend)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCK_API=true  # Set to false to use real backend API
```

**Note:** By default, the app uses a mock API with localStorage for testing. You can register users, browse products, add to cart, and test all features without a backend. Set `VITE_USE_MOCK_API=false` in your `.env` file to use a real backend API.

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout/         # Layout components (Navbar, Footer)
├── contexts/           # React contexts (AuthContext)
├── pages/              # Page components
│   ├── admin/         # Admin pages
│   ├── seller/        # Seller pages
│   └── ...            # Public and buyer pages
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx            # Main app component with routing
```

## API Integration

The frontend expects a Django REST API backend with the following endpoints:

- Authentication: `/api/auth/login`, `/api/auth/register`, `/api/auth/refresh`
- Products: `/api/products`, `/api/seller/products`
- Cart: `/api/cart`, `/api/cart/items`
- Orders: `/api/orders`, `/api/seller/orders`
- Payments: `/api/payments/initiate`, `/api/webhooks/fapshi`
- Wallet: `/api/wallet`, `/api/wallet/transactions`, `/api/wallet/payout`
- Admin: `/api/admin/users`, `/api/admin/sellers`

See the backend documentation for detailed API specifications.

## Features Implementation

### Authentication
- JWT-based authentication with token refresh
- Role-based access control (RBAC)
- Protected routes for different user roles

### Shopping Experience
- Product browsing with search and filters
- Multi-seller cart management
- Order splitting by seller
- Payment integration with Fapshi

### Seller Dashboard
- Product CRUD operations
- Order management
- Wallet balance and transaction history
- Payout request system

### Admin Panel
- User management
- Seller verification workflow
- Platform analytics

## Styling

The application uses Tailwind CSS for styling with a modern, professional design. The color scheme is primarily blue-based with responsive layouts for all screen sizes.

## Environment Variables

- `VITE_API_BASE_URL`: Base URL for the backend API (default: `http://localhost:8000/api`)

## Development

The project uses:
- TypeScript for type safety
- ESLint for code quality
- Vite for fast development and building

## License

Private project - All rights reserved

## Support

For issues or questions, please contact the development team.