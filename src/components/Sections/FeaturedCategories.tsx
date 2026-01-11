import { Link } from 'react-router-dom';
import { categories, getCategoryIcon } from '../../data/categories';
import { ArrowRight } from 'lucide-react';

export const FeaturedCategories: React.FC = () => {
  const featuredCategories = categories.slice(0, 8);

  return (
    <section className="py-12 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-600 mt-1">Browse our wide range of product categories</p>
          </div>
          <Link
            to="/categories"
            className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            View All
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {featuredCategories.map((category) => {
            const IconComponent = getCategoryIcon(category.icon || 'Home');
            return (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group flex flex-col items-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm text-center group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                {category.product_count !== undefined && category.product_count > 0 && (
                  <p className="text-xs text-gray-500 mt-1">{category.product_count} items</p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};