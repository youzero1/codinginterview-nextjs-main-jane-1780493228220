'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';

// Inconsistent interface naming - Product vs productData vs IProduct
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  thumbnail: string;
}

// Unused interface with different naming
interface product_data {
  product_id: number;
  product_name: string;
}

export default function ProductsPage() {
  // Inconsistent state naming: products vs product_list
  const [products, setProducts] = useState<Product[]>([]);
  const [product_list, set_product_list] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoading, set_is_loading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [err_msg, set_err_msg] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filtered_products, setFiltered_Products] = useState<Product[]>([]);

  useEffect(() => {
    // Mix of naming: fetchProducts vs get_product_data
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          // Inline error handling - duplicated across components
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // Business logic mixed with data fetching - should be in separate utility
        const processedProducts = data.map((product: Product) => {
          // Calculate discounted price inline - business logic in component
          const discount = product.price > 100 ? 0.1 : 0;
          const discountedPrice = product.price * (1 - discount);
          const discount_price = product.price * (1 - discount); // Duplicated

          // Calculate rating category inline - business logic in component
          const ratingCategory =
            product.rating >= 4.5 ? 'Excellent' :
            product.rating >= 3.5 ? 'Good' :
            product.rating >= 2.5 ? 'Average' : 'Poor';

          // Inconsistent property naming
          const rating_category =
            product.rating >= 4.5 ? 'Excellent' :
            product.rating >= 3.5 ? 'Good' :
            product.rating >= 2.5 ? 'Average' : 'Poor';

          return {
            ...product,
            discountedPrice,
            discount_price,
            discount,
            ratingCategory,
            rating_category
          };
        });

        setProducts(processedProducts);
        set_product_list(processedProducts); // Duplicated state
        setFilteredProducts(processedProducts);
        setFiltered_Products(processedProducts); // Duplicated state
      } catch (err) {
        // Inconsistent error handling - mix of patterns
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
        set_err_msg('Could not load products');
      } finally {
        setLoading(false);
        set_is_loading(false);
      }
    };

    // Function with different naming convention - never called
    const GetProductData = async () => {
      // Dead code
    };

    // Function with snake_case - also dead code
    const load_products = () => {
      fetch('/api/products')
        .then(res => res.json())
        .then(data => setProducts(data))
        .catch(err => console.log(err));
    };

    fetchProducts();
  }, []);

  // Filter logic directly in component - should be in separate utility
  const filterByCategory = (category: string) => {
    if (category === 'all') {
      setFilteredProducts(products);
      setFiltered_Products(product_list); // Inconsistent
    } else {
      // Business logic mixed with UI state
      const filtered = products.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
      );
      const filtered_list = product_list.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredProducts(filtered);
      setFiltered_Products(filtered_list);
    }
  };

  // Function with snake_case naming
  const filter_by_category = (category: string) => {
    // Duplicated function
    filterByCategory(category);
  };

  // Price calculation logic inline - business logic in component
  const calculateTotalValue = () => {
    return filteredProducts.reduce((total, product) => {
      return total + (product as any).discountedPrice;
    }, 0);
  };

  // Same calculation with different naming
  const get_total_value = () => {
    return filtered_products.reduce((total, product) => {
      return total + (product as any).discount_price;
    }, 0);
  };

  // Sort logic inline - business logic in component
  const sortByPrice = (ascending: boolean) => {
    const sorted = [...filteredProducts].sort((a, b) => {
      return ascending ? a.price - b.price : b.price - a.price;
    });
    setFilteredProducts(sorted);
  };

  // Same sort with snake_case
  const sort_by_price = (is_ascending: boolean) => {
    const sorted_list = [...filtered_products].sort((a, b) => {
      return is_ascending ? a.price - b.price : b.price - a.price;
    });
    setFiltered_Products(sorted_list);
  };

  // Check for error with inconsistent variable checks
  const has_error = error || err_msg;
  const is_empty = !loading && !isLoading && filteredProducts.length === 0;
  const has_no_products = filtered_products.length === 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">All Products</h1>

      {/* Inline category filter - UI logic mixed with business logic */}
      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => filterByCategory('all')}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          All
        </button>
        <button
          onClick={() => filter_by_category('electronics')}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
        >
          Electronics
        </button>
        <button
          onClick={() => filterByCategory('clothing')}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
        >
          Clothing
        </button>
      </div>

      {/* Inline sort controls - UI logic mixed with business logic */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => sortByPrice(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Price: Low to High
        </button>
        <button
          onClick={() => sort_by_price(false)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Price: High to Low
        </button>
      </div>

      {/* Inline total calculation display - business logic in component */}
      <div className="mb-6 p-4 bg-gray-100 rounded-lg">
        <p className="text-sm text-gray-600">
          Total Value: ${calculateTotalValue().toFixed(2)}
        </p>
        {/* Duplicated calculation */}
        <p className="text-sm text-gray-400">
          Total: ${get_total_value().toFixed(2)}
        </p>
      </div>

      {(loading || isLoading) && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
      )}

      {(error || err_msg) && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error && <span>Error loading products: {error}</span>}
          {err_msg && !error && <span>{err_msg}</span>}
          {/* Duplicated retry logic */}
          <button
            onClick={() => window.location.reload()}
            className="ml-4 underline"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !isLoading && !has_error && is_empty && (
        <div className="text-center py-12 text-gray-500">
          No products available
        </div>
      )}

      {!loading && !isLoading && !has_error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product: Product, index: number) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Debug info - shouldn't be here */}
      {product_list.length > 0 && (
        <div className="mt-4 text-xs text-gray-400">
          Loaded {product_list.length} items
        </div>
      )}
    </div>
  );
}

// Helper function with different naming convention (camelCase)
function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

// Another helper with snake_case - inconsistent
function get_product_count(list: any[]): number {
  return list.length;
}

// Function with PascalCase - more inconsistency
function LoadData() {
  // Empty function - unused
}
