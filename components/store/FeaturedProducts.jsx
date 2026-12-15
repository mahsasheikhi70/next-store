"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const sliderRef = useRef(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    }

    loadProducts();
  }, []);

  /*
   * Products are rendered 3 times:
   *
   * [Products] [Products] [Products]
   *
   * We start from the middle set.
   * This allows us to move infinitely in both directions.
   */
  const repeatedProducts = [
    ...products,
    ...products,
    ...products,
  ];

  const getSliderInfo = () => {
    if (!sliderRef.current) return null;

    const slider = sliderRef.current;
    const card = slider.querySelector("[data-product-card]");

    if (!card || products.length === 0) {
      return null;
    }

    const cardWidth = card.offsetWidth;
    const gap = 24;
    const step = cardWidth + gap;

    const setWidth = products.length * step;

    return {
      slider,
      step,
      setWidth,
    };
  };

  const scrollProducts = (direction) => {
    const info = getSliderInfo();

    if (!info) return;

    const {
      slider,
      step,
      setWidth,
    } = info;

    const currentScroll = slider.scrollLeft;

    /*
     * Going forward:
     * If we are near the end of the middle/third set,
     * silently move back to the middle set first.
     */
    if (
      direction === "next" &&
      currentScroll >= setWidth * 2 - step
    ) {
      slider.scrollTo({
        left: setWidth,
        behavior: "auto",
      });

      requestAnimationFrame(() => {
        slider.scrollBy({
          left: step,
          behavior: "smooth",
        });
      });

      return;
    }

    /*
     * Going backward:
     * If we are near the beginning,
     * silently move to the middle set first.
     */
    if (
      direction === "prev" &&
      currentScroll <= step
    ) {
      slider.scrollTo({
        left: setWidth,
        behavior: "auto",
      });

      requestAnimationFrame(() => {
        slider.scrollBy({
          left: -step,
          behavior: "smooth",
        });
      });

      return;
    }

    slider.scrollBy({
      left:
        direction === "next"
          ? step
          : -step,
      behavior: "smooth",
    });
  };

  /*
   * Start from the middle copy of the products.
   */
  useEffect(() => {
    if (products.length === 0) return;

    const timer = setTimeout(() => {
      const info = getSliderInfo();

      if (!info) return;

      info.slider.scrollTo({
        left: info.setWidth,
        behavior: "auto",
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [products]);

  /*
   * Automatic sliding
   */
  useEffect(() => {
    if (products.length <= 1) return;

    const interval = setInterval(() => {
      if (!isHoveredRef.current) {
        scrollProducts("next");
      }
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [products]);

  return (
    <section className="relative overflow-hidden bg-[#faf9ff] py-24">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-purple-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1500px] px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-sm font-medium text-violet-600 shadow-sm">
              <Sparkles size={15} />
              Our Collection
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
              Featured
              <span className="ml-2 text-violet-600">
                Products
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-gray-500 md:text-lg">
              Discover our most popular products, carefully selected
              to bring style, quality and comfort to your everyday life.
            </p>
          </div>

          {/* Desktop controls */}
          <div className="hidden items-center gap-3 md:flex">

            <button
              onClick={() => scrollProducts("prev")}
              aria-label="Previous products"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:-translate-x-1 hover:border-violet-600 hover:bg-violet-600 hover:text-white hover:shadow-lg hover:shadow-violet-200"
            >
              <ArrowLeft
                size={19}
                className="transition-transform group-hover:-translate-x-0.5"
              />
            </button>

            <button
              onClick={() => scrollProducts("next")}
              aria-label="Next products"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:translate-x-1 hover:border-violet-600 hover:bg-violet-600 hover:text-white hover:shadow-lg hover:shadow-violet-200"
            >
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <a
              href="/products"
              className="ml-3 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-200"
            >
              View All
            </a>
          </div>
        </div>

        {/* Infinite Products Slider */}
        <div
          ref={sliderRef}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {repeatedProducts.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              data-product-card
              className="w-[82vw] min-w-[82vw] snap-start sm:w-[310px] sm:min-w-[310px] lg:w-[320px] lg:min-w-[320px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-2 flex items-center justify-between">

          {/* Mobile arrows */}
          <div className="flex gap-2 md:hidden">

            <button
              onClick={() => scrollProducts("prev")}
              aria-label="Previous products"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-violet-600 hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              onClick={() => scrollProducts("next")}
              aria-label="Next products"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-violet-600 hover:text-white"
            >
              <ArrowRight size={18} />
            </button>

          </div>

          {/* Mobile View All */}
          <a
            href="/products"
            className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-violet-500 hover:text-violet-600 md:hidden"
          >
            View All Products
          </a>

          {/* Desktop hint */}
          <p className="hidden text-sm text-gray-400 md:block">
            Explore our latest collection
          </p>

        </div>
      </div>
    </section>
  );
}