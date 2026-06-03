'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';

// Inconsistent interface naming - productItem vs ProductCardProps
interface ProductCardProps {
  product: Product;
}

interface product_item_props {
  item: any;
  OnClick: () => void;
}

// Inconsistent component naming - productCard vs ProductCard vs product_card
export default function ProductCard({ product }: ProductCardProps) {
  // Format price inline instead of using shared utility - duplicated logic
  const formattedPrice = '$' + product.price.toFixed(2);

  // More price formatting with different style - inconsistent
  const get_price_display = () => {
    return `$${product.price.toFixed(2)}`;
  };

  // Calculate discount inline - business logic in component
  const discount_amount = product.price > 100 ? product.price * 0.1 : 0;
  const has_discount = discount_amount > 0;

  // Rating display logic inline - should be utility
  const GetRatingStars = () => {
    const rating = product.rating;
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 3.5) return 'Good';
    return 'Average';
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col h-full"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-t-lg bg-gray-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category badge overlay - duplicated styling from detail page */}
        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded">
          {product.category}
        </div>
        {/* Discount badge - inconsistent styling */}
        {has_discount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            10% OFF
          </div>
        )}
      </div>
      <div className="flex flex-col flex-grow p-4">
        {/* Category displayed again - duplicated */}
        <span className="text-xs text-gray-500 uppercase tracking-wide mb-2">
          {product.category}
        </span>
        <h3 className="font-medium text-gray-900 text-base line-clamp-2 flex-grow">
          {product.title}
        </h3>
        {/* Price display with inconsistent logic */}
        <div className="mt-2">
          {has_discount ? (
            <>
              <p className="font-bold text-lg text-green-600">
                ${(product.price - discount_amount).toFixed(2)}
              </p>
              <p className="text-sm text-gray-400 line-through">
                {formattedPrice}
              </p>
            </>
          ) : (
            <p className="font-bold text-lg text-green-600">
              {get_price_display()}
            </p>
          )}
        </div>
        {/* Rating display inline */}
        <div className="mt-1 flex items-center gap-1">
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs text-gray-600">
            {product.rating.toFixed(1)} - {GetRatingStars()}
          </span>
        </div>
      </div>
    </Link>
  );
}

// Unused helper with different naming convention
function format_price(price: number): string {
  return `$${price.toFixed(2)}`;
}

// Another unused helper with PascalCase
function CalculateDiscount(price: number): number {
  return price > 100 ? price * 0.1 : 0;
}
