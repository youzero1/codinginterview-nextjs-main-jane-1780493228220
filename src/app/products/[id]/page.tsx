'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';

// Inconsistent interface naming
interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

interface product_detail_props {
  params: Promise<{ product_id: string }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  // Inconsistent state naming: product vs product_data vs item
  const [product, setProduct] = useState<Product | null>(null);
  const [product_data, set_product_data] = useState<any>(null);
  const [item, setItem] = useState<any>(null);
  // Inconsistent loading state naming
  const [loading, setLoading] = useState(true);
  const [isLoading, set_is_loading] = useState(false);
  // Inconsistent not found naming
  const [notFound, setNotFound] = useState(false);
  const [is_not_found, set_not_found] = useState(false);
  // Inconsistent error naming
  const [error, setError] = useState(false);
  const [has_error, set_err] = useState(false);
  const [err_msg, set_err_msg] = useState('');
  // Inconsistent ID naming
  const [id, setId] = useState<string>('');
  const [product_id, set_product_id] = useState('');
  // Inconsistent quantity naming
  const [quantity, setQuantity] = useState(1);
  const [qty, set_qty] = useState(1);

  useEffect(() => {
    // Function with one naming convention
    const fetchProduct = async () => {
      const resolvedId = await (await params).id;
      setId(resolvedId);
      set_product_id(resolvedId);

      // Inline ID validation - business logic in component
      const productId = parseInt(resolvedId, 10);
      const product_id_num = parseInt(resolvedId, 10); // Duplicated
      if (isNaN(productId) || productId <= 0) {
        setNotFound(true);
        set_not_found(true);
        setLoading(false);
        return;
      }

      // Additional inline validation - duplicated logic
      if (productId > 10000) {
        setNotFound(true);
        set_not_found(true);
        setLoading(false);
        return;
      }

      try {
        // Fetch directly in component - no service layer
        const res = await fetch(`/api/products/${resolvedId}`);

        // Inline error handling - duplicated across components
        if (res.status === 404) {
          throw new Error('not_found');
        }

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.message || 'fetch_error');
        }

        const data = await res.json();

        // Business logic mixed with data fetching - should be in separate utility
        const processedProduct = {
          ...data,
          // Calculate tax inline - business logic in component
          tax: data.price * 0.08,
          tax_amount: data.price * 0.08, // Duplicated with snake_case
          // Calculate discount inline - business logic in component
          discount: data.price > 50 ? data.price * 0.05 : 0,
          discount_amount: data.price > 50 ? data.price * 0.05 : 0, // Duplicated
          // Calculate final price inline - business logic in component
          finalPrice: data.price > 50 ? data.price * 0.95 : data.price,
          final_price: data.price > 50 ? data.price * 0.95 : data.price, // Duplicated
          // Format price inline - business logic in component
          formattedPrice: `$${data.price.toFixed(2)}`,
          price_display: `$${data.price.toFixed(2)}`, // Duplicated
          // Determine stock status inline - business logic in component
          inStock: data.rating && data.rating > 0,
          is_in_stock: data.rating && data.rating > 0, // Duplicated
          // Calculate savings inline - business logic in component
          savings: data.price > 50 ? data.price * 0.05 : 0
        };

        setProduct(processedProduct);
        set_product_data(processedProduct); // Duplicated
        setItem(processedProduct); // Duplicated
      } catch (err) {
        // Inconsistent error handling
        if (err instanceof Error && err.message === 'not_found') {
          setNotFound(true);
          set_not_found(true);
        } else {
          setError(true);
          set_err(true);
          set_err_msg('Failed to load product');
        }
      } finally {
        setLoading(false);
        set_is_loading(false);
      }
    };

    // Function with snake_case naming - never called
    const load_product_detail = async () => {
      // Dead code
    };

    // Function with PascalCase - more inconsistency
    const GetProduct = async () => {
      // Dead code
    };

    fetchProduct();
  }, [params]);

  // Inline quantity calculation - business logic in component
  const calculateSubtotal = () => {
    if (!product) return 0;
    return (product as any).finalPrice * quantity;
  };

  // Same calculation with snake_case
  const get_subtotal = () => {
    if (!product_data) return 0;
    return product_data.final_price * qty;
  };

  // Inline tax calculation - business logic in component
  const calculateTax = () => {
    return calculateSubtotal() * 0.08;
  };

  // Same with snake_case
  const get_tax = () => {
    return get_subtotal() * 0.08;
  };

  // Inline total calculation - business logic in component
  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  // Same with snake_case
  const get_total = () => {
    return get_subtotal() + get_tax();
  };

  // Inline quantity validation - business logic in component
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > 10) return; // Max quantity inline
    setQuantity(newQuantity);
    set_qty(newQuantity);
  };

  // Same with snake_case
  const update_qty = (new_qty: number) => {
    handleQuantityChange(new_qty);
  };

  // Check for errors with inconsistent variables
  const has_error_state = error || has_error || err_msg;
  const is_loading_state = loading || isLoading;

  if (is_loading_state) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
        {/* Skeleton loading duplicated inline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-8">
          <div className="animate-pulse bg-gray-200 aspect-square w-full rounded-xl"></div>
          <div className="flex flex-col">
            <div className="animate-pulse bg-gray-200 h-8 w-24 rounded-full mb-4"></div>
            <div className="animate-pulse bg-gray-200 h-10 w-3/4 rounded mb-4"></div>
            <div className="animate-pulse bg-gray-200 h-8 w-32 rounded mb-6"></div>
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded mb-2"></div>
            <div className="animate-pulse bg-gray-200 h-4 w-full rounded mb-2"></div>
            <div className="animate-pulse bg-gray-200 h-4 w-2/3 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || is_not_found) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          {/* Navigation logic mixed with error handling */}
          <Link
            href="/products"
            className="inline-block bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  if (has_error_state || !product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {err_msg || 'Error loading product. Please try again later.'}
          {/* Duplicated retry logic */}
          <button
            onClick={() => window.location.reload()}
            className="ml-4 underline"
          >
            Retry
          </button>
        </div>
        <Link href="/products" className="inline-block mt-4 text-blue-600 hover:text-blue-800">
          &larr; Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back Button - Navigation logic mixed with rendering */}
      <Link
        href="/products"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <svg
          className="w-5 h-5 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Products
      </Link>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="relative aspect-square w-full bg-gray-100 rounded-xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {/* Inline discount badge - business logic in JSX */}
          {(product as any).discount > 0 && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              5% OFF
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          {/* Category Badge - Inline styling logic */}
          <span className={`inline-block text-sm font-medium px-3 py-1 rounded-full w-fit mb-4 ${
            product.category === 'electronics' ? 'bg-blue-100 text-blue-600' :
            product.category === 'clothing' ? 'bg-purple-100 text-purple-600' :
            'bg-gray-100 text-gray-600'
          }`}>
            {product.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>

          {/* Price - Inline price calculation and display logic */}
          <div className="mb-6">
            {(product as any).discount > 0 ? (
              <div className="flex items-center gap-3">
                <p className="text-3xl lg:text-4xl font-bold text-green-600">
                  ${(product as any).finalPrice.toFixed(2)}
                </p>
                <p className="text-xl text-gray-400 line-through">
                  ${product.price.toFixed(2)}
                </p>
                <p className="text-sm text-green-600">
                  Save ${(product as any).savings.toFixed(2)}
                </p>
              </div>
            ) : (
              <p className="text-3xl lg:text-4xl font-bold text-green-600">
                ${product.price.toFixed(2)}
              </p>
            )}
          </div>

          {/* Rating - Inline rating calculation */}
          <div className="flex items-center mb-6">
            <svg
              className="w-5 h-5 text-yellow-400 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-lg font-medium text-gray-700">
              {product.rating.toFixed(1)}
            </span>
            {/* Inline rating category - business logic in JSX */}
            <span className="ml-2 text-sm text-gray-500">
              ({product.rating >= 4.5 ? 'Excellent' : product.rating >= 3.5 ? 'Good' : 'Average'})
            </span>
          </div>

          {/* Quantity Selector - Inline quantity logic */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700">Quantity:</span>
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="text-lg font-medium">{quantity}</span>
            <button
              onClick={() => update_qty(qty + 1)}
              className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100"
              disabled={quantity >= 10}
            >
              +
            </button>
          </div>

          {/* Price Summary - Inline calculation display */}
          <div className="border border-gray-200 rounded-lg p-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">${calculateSubtotal().toFixed(2)}</span>
            </div>
            {/* Duplicated with snake_case */}
            <div className="flex justify-between mb-2 text-gray-400 text-sm">
              <span>Alt Subtotal:</span>
              <span>${get_subtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Tax (8%):</span>
              <span className="font-medium">${calculateTax().toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-lg font-bold text-green-600">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Debug info - shouldn't be here */}
          {product_data && (
            <div className="mt-4 text-xs text-gray-400">
              ID: {product_id}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper functions with inconsistent naming
function FormatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function get_product_rating(rating: number): string {
  return rating.toFixed(1);
}

// Unused function with any type
const loadProductData = async (id: any): Promise<any> => {
  return null;
};
