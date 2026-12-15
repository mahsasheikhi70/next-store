"use client";

import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { useCart } from "./CartContext";

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div className="group relative h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-100 hover:shadow-[0_20px_50px_rgba(109,40,217,0.12)] sm:rounded-[2rem]">

        {/* Image */}
        <Link href={`/products/${product.slug}`}>
          <div className="relative aspect-square overflow-hidden bg-[#f7f5ff]">

            {/* Background Glow */}
            <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/40 blur-3xl transition-all duration-700 group-hover:h-44 group-hover:w-44 group-hover:bg-violet-300/40 sm:h-48 sm:w-48 sm:group-hover:h-60 sm:group-hover:w-60" />

            {/* Featured */}
            <div className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-violet-700 shadow-sm backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-xs">
              Featured
            </div>

            {/* Wishlist */}
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleWishlist(product);
              }}
              aria-label="Add to wishlist"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
            >
              <Heart
                size={17}
                className={
                  isWishlisted
                    ? "fill-red-500 text-red-500"
                    : "text-gray-700"
                }
              />
            </button>

            {/* Product Image */}
            <img
              src={
                product.image ||
                "/products/placeholder.jpg"
              }
              alt={product.name}
              className="relative z-10 h-full w-full object-contain p-7 drop-shadow-[0_18px_20px_rgba(0,0,0,0.12)] transition-transform duration-700 group-hover:scale-105 sm:p-10 sm:group-hover:scale-110"
            />

            {/* Arrow */}
            <div className="absolute bottom-3 right-3 z-10 hidden h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-gray-700 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </Link>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">

          {/* Category */}
          <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-500 sm:text-xs">
            {product.category || "Product"}
          </p>

          {/* Product Name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-6 text-gray-900 transition-colors group-hover:text-violet-600 sm:mt-2 sm:text-lg">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="mt-2.5 flex items-center gap-1.5 sm:mt-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  className="fill-amber-400 text-amber-400 sm:h-[14px] sm:w-[14px]"
                />
              ))}
            </div>

            <span className="text-[11px] text-gray-400 sm:text-xs">
              4.9
            </span>
          </div>

          {/* Price + Cart */}
          <div className="mt-auto flex items-end justify-between gap-3 pt-4 sm:pt-5">

            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 sm:text-xs">
                Price
              </p>

              <p className="mt-0.5 truncate text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                ${product.price}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-200 sm:h-11 sm:w-11 sm:rounded-2xl"
              aria-label="Add to cart"
            >
              <ShoppingCart size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}