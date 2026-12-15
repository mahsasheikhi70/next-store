'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ImagePlus } from 'lucide-react';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch('/api/categories', {
          cache: 'no-store',
        });

        const data = await response.json();

        if (response.ok) {
          setCategories(data);
        }
      } catch (error) {
        console.error('Load categories error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9ff]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* HEADER */}
        <div className="mb-7 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 sm:text-sm sm:tracking-[0.2em]">
            Categories
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            Explore our categories.
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:mt-3 sm:text-base">
            Browse our products by category and find exactly what you
            are looking for.
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="aspect-[4/5] animate-pulse rounded-2xl bg-gray-100 sm:rounded-[2rem]"
              />
            ))}
          </div>
        )}

        {/* EMPTY */}
        {!loading && categories.length === 0 && (
          <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center sm:p-10">
            <p className="text-sm text-gray-500 sm:text-base">
              No categories found.
            </p>
          </div>
        )}

        {/* CATEGORIES */}
        {!loading && categories.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-2xl
                  bg-[#f7f5ff]
                  shadow-sm
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-xl
                  hover:shadow-violet-100
                  sm:rounded-[2rem]
                "
              >
                {/* IMAGE */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-110
                      "
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-violet-100">
                      <ImagePlus
                        size={30}
                        className="text-violet-300 sm:h-10 sm:w-10"
                      />
                    </div>
                  )}

                  {/* GRADIENT */}
                  <div
                    className="
                      absolute
                      inset-x-0
                      bottom-0
                      h-1/2
                      bg-gradient-to-t
                      from-black/70
                      via-black/20
                      to-transparent
                    "
                  />

                  {/* CONTENT */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <div className="flex items-end justify-between gap-2 sm:gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-medium uppercase tracking-wider text-white/70 sm:text-xs">
                          Category
                        </p>

                        <h2 className="mt-0.5 truncate text-sm font-bold text-white sm:mt-1 sm:text-xl">
                          {category.name}
                        </h2>

                        <p className="mt-0.5 text-[10px] font-medium text-white/70 sm:mt-1 sm:text-xs">
                          {category.productCount || 0} Products
                        </p>
                      </div>

                      <div
                        className="
                          flex
                          h-8
                          w-8
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-white
                          text-gray-900
                          transition-all
                          duration-300
                          group-hover:-translate-y-1
                          group-hover:bg-violet-600
                          group-hover:text-white
                          sm:h-10
                          sm:w-10
                        "
                      >
                        <ArrowUpRight
                          size={15}
                          className="sm:h-[18px] sm:w-[18px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}