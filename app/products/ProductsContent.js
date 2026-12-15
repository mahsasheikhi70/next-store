"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ProductCard from "../../components/store/ProductCard";

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const search = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "newest";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [minPriceInput, setMinPriceInput] = useState(minPrice);
  const [maxPriceInput, setMaxPriceInput] = useState(maxPrice);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch("/api/categories", {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok) {
          setCategories(data);
        }
      } catch (error) {
        console.error("Load categories error:", error);
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {
    setMinPriceInput(minPrice);
    setMaxPriceInput(maxPrice);
  }, [minPrice, maxPrice]);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);

        const params = new URLSearchParams();

        if (selectedCategory) {
          params.set("category", selectedCategory);
        }

        if (search) {
          params.set("search", search);
        }

        if (sort) {
          params.set("sort", sort);
        }

        if (minPrice) {
          params.set("minPrice", minPrice);
        }

        if (maxPrice) {
          params.set("maxPrice", maxPrice);
        }

        const query = params.toString();

        const response = await fetch(
          query ? `/api/products?${query}` : "/api/products"
        );

        const data = await response.json();

        if (!response.ok) {
          setProducts([]);
          return;
        }

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Load products error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [
    search,
    selectedCategory,
    sort,
    minPrice,
    maxPrice,
  ]);

  function handlePriceFilter() {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (selectedCategory) {
      params.set("category", selectedCategory);
    }

    if (sort) {
      params.set("sort", sort);
    }

    if (minPriceInput) {
      params.set("minPrice", minPriceInput);
    }

    if (maxPriceInput) {
      params.set("maxPrice", maxPriceInput);
    }

    const query = params.toString();

    router.push(
      query ? `/products?${query}` : "/products"
    );
  }

  function handleClearFilters() {
    setMinPriceInput("");
    setMaxPriceInput("");

    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    const query = params.toString();

    router.push(
      query ? `/products?${query}` : "/products"
    );
  }

  function handleCategoryChange(slug) {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (slug) {
      params.set("category", slug);
    }

    if (sort) {
      params.set("sort", sort);
    }

    const query = params.toString();

    router.push(
      query ? `/products?${query}` : "/products"
    );
  }

  function handleSortChange(value) {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (selectedCategory) {
      params.set("category", selectedCategory);
    }

    if (value) {
      params.set("sort", value);
    }

    const query = params.toString();

    router.push(
      query ? `/products?${query}` : "/products"
    );
  }

  const activeCategory = categories.find(
    (category) => category.slug === selectedCategory
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#faf9ff]">
      <div className="mx-auto w-full max-w-[1500px] overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* ================= HEADER ================= */}
        <div className="mb-7 sm:mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 sm:text-sm sm:tracking-[0.2em]">
            Shop
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            {activeCategory
              ? activeCategory.name
              : "All Products"}
          </h1>

          {search && (
            <p className="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base">
              Search results for "{search}"
            </p>
          )}
        </div>

        {/* ================= CATEGORIES ================= */}
        <div className="mb-7 min-w-0 sm:mb-10">
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              Browse Categories
            </h2>

            {selectedCategory && (
              <button
                type="button"
                onClick={() => handleCategoryChange("")}
                className="text-xs font-semibold text-violet-600 hover:text-violet-700 sm:text-sm"
              >
                View all
              </button>
            )}
          </div>

          <div className="flex max-w-full gap-3 overflow-x-auto pb-3 scrollbar-hide sm:gap-4">
            {/* ALL PRODUCTS */}
            <button
              type="button"
              onClick={() => handleCategoryChange("")}
              className={`group w-[145px] min-w-[145px] shrink-0 overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300 sm:w-[150px] sm:min-w-[150px] ${
                !selectedCategory
                  ? "border-violet-500 shadow-lg shadow-violet-100"
                  : "border-gray-100 hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
              }`}
            >
              <div className="flex h-20 items-center justify-center bg-[#f0edff] sm:h-24">
                <span className="text-2xl sm:text-3xl">
                  ✦
                </span>
              </div>

              <div className="p-2.5 sm:p-3">
                <p className="truncate text-sm font-semibold text-gray-900">
                  All Products
                </p>

                <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
                  {products.length} products
                </p>
              </div>
            </button>

            {/* CATEGORIES */}
            {categories.map((category) => {
              const isActive =
                selectedCategory === category.slug;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(category.slug)
                  }
                  className={`group w-[145px] min-w-[145px] shrink-0 overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300 sm:w-[150px] sm:min-w-[150px] ${
                    isActive
                      ? "border-violet-500 shadow-lg shadow-violet-100"
                      : "border-gray-100 hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
                  }`}
                >
                  <div className="h-20 overflow-hidden bg-[#f7f5ff] sm:h-24">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="text-[11px] text-gray-400">
                          No image
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-2.5 sm:p-3">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {category.name}
                    </p>

                    <p className="mt-1 text-[11px] text-gray-400 sm:text-xs">
                      {category.productCount ?? 0} products
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= PRICE FILTER ================= */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:mb-8 sm:p-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-violet-600">
                Price Filter
              </p>

              <h2 className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">
                Find products in your budget
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-end">

              {/* MIN */}
              <div>
                <label
                  htmlFor="minPrice"
                  className="mb-1.5 block text-xs font-medium text-gray-500"
                >
                  Minimum
                </label>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    $
                  </span>

                  <input
                    id="minPrice"
                    type="number"
                    min="0"
                    value={minPriceInput}
                    onChange={(event) =>
                      setMinPriceInput(event.target.value)
                    }
                    placeholder="0"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-7 pr-2 text-sm font-medium text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100 sm:w-32 sm:pr-3"
                  />
                </div>
              </div>

              {/* MAX */}
              <div>
                <label
                  htmlFor="maxPrice"
                  className="mb-1.5 block text-xs font-medium text-gray-500"
                >
                  Maximum
                </label>

                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    $
                  </span>

                  <input
                    id="maxPrice"
                    type="number"
                    min="0"
                    value={maxPriceInput}
                    onChange={(event) =>
                      setMaxPriceInput(event.target.value)
                    }
                    placeholder="1500"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-7 pr-2 text-sm font-medium text-gray-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100 sm:w-32 sm:pr-3"
                  />
                </div>
              </div>

              {/* APPLY */}
              <button
                type="button"
                onClick={handlePriceFilter}
                className="col-span-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-600 sm:col-span-1"
              >
                Apply
              </button>

              {/* CLEAR */}
              {(minPrice ||
                maxPrice ||
                selectedCategory ||
                sort !== "newest") && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="col-span-2 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:col-span-1"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ================= TOOLBAR ================= */}
        <div className="mb-6 flex min-w-0 flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-gray-900">
                {products.length}
              </span>{" "}
              products
            </p>

            {activeCategory && (
              <p className="mt-1 truncate text-xs text-gray-400">
                Category: {activeCategory.name}
              </p>
            )}
          </div>

          <div className="flex min-w-0 items-center justify-between gap-3 sm:justify-start">
            <label
              htmlFor="sort"
              className="shrink-0 text-sm font-medium text-gray-600"
            >
              Sort by
            </label>

            <select
              id="sort"
              value={sort}
              onChange={(event) =>
                handleSortChange(event.target.value)
              }
              className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:flex-none sm:px-4"
            >
              <option value="newest">
                Newest
              </option>

              <option value="price-asc">
                Price: Low to High
              </option>

              <option value="price-desc">
                Price: High to Low
              </option>
            </select>
          </div>
        </div>

        {/* ================= PRODUCTS ================= */}
        {loading ? (
          <div className="grid min-w-0 grid-cols-2 gap-3 overflow-hidden sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[330px] animate-pulse rounded-2xl bg-gray-100 sm:h-[420px] sm:rounded-[2rem]"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[2rem] border border-gray-100 bg-white p-10 text-center sm:p-16">
            <h2 className="text-xl font-bold text-gray-900">
              No products found
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Try another category or search term.
            </p>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-2 gap-3 overflow-hidden sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}