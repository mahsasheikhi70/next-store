'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function Categories() {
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
        console.error('Failed to load categories:', error);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  if (loading) {
    return (
      <section className="px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-10 w-64 animate-pulse rounded bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-[2rem] bg-gray-100"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!categories.length) {
    return null;
  }

  return (
    <section className="px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              Shop by category
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
              Find what you need.
            </h2>

            <p className="mt-3 max-w-xl text-gray-500">
              Explore our collection by category and discover products
              made for your everyday needs.
            </p>
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group relative overflow-hidden rounded-[2rem] bg-[#f7f5ff]"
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
                    <span className="text-sm text-violet-400">
                      No image
                    </span>
                  </div>
                )}

                {/* GRADIENT */}
                <div
                  className="
                    absolute inset-x-0 bottom-0
                    h-1/2
                    bg-gradient-to-t
                    from-black/60
                    via-black/20
                    to-transparent
                  "
                />

                {/* CONTENT */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-white/70">
                        Category
                      </p>

                      <h3 className="mt-1 text-xl font-bold text-white">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-white/70">
                       {category.productCount} Products
                      </p>
                    </div>

                    <div
                      className="
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-full
                        bg-white
                        text-gray-900
                        transition-all
                        duration-300
                        group-hover:-translate-y-1
                        group-hover:bg-violet-600
                        group-hover:text-white
                      "
                    >
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}