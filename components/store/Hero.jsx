"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Star,
} from "lucide-react";

const slides = [
  {
    image: "/products/headphonesbanner.jpg",
    badge: "New Arrival",
    title: "Upgrade Your",
    highlight: "Everyday Experience.",
    description:
      "Discover premium technology, smart devices, and accessories designed to make your everyday life better.",
    button: "Shop Now",
  },
  {
    image: "/products/watchbanner.jpg",
    badge: "Best Seller",
    title: "Stay Ahead",
    highlight: "Every Single Day.",
    description:
      "Discover smart devices designed to keep you connected, productive, and always in control.",
    button: "Explore Now",
  },
  {
    image: "/products/laptopbanner.jpg",
    badge: "Special Offer",
    title: "Build Your",
    highlight: "Perfect Setup.",
    description:
      "Premium technology and powerful devices made for work, creativity, and entertainment.",
    button: "View Collection",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative mx-4 mt-6 mb-16 h-[650px] overflow-hidden rounded-[2rem] lg:mx-8">
      
      {/* Background Image */}
      <div
        key={slide.image}
        className="absolute inset-0 animate-[fadeIn_.7s_ease-in-out]"
      >
        <img
          src={slide.image}
          alt={slide.title}
          className="h-full w-full object-cover"
        />

      
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1500px] items-center px-6 lg:px-10">
        
        <div
          key={current}
          className="max-w-2xl text-white animate-[slideUp_.6s_ease-out]"
        >
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-md">
            <Star
              size={15}
              className="fill-white"
            />

            {slide.badge}
          </div>

          {/* Title */}
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            {slide.title}
            <br />

            <span className="text-violet-300">
              {slide.highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-200">
            {slide.description}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="group flex items-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-violet-700"
            >
              {slide.button}

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/categories"
              className="rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              View Collections
            </Link>
          </div>
        </div>
      </div>

      {/* Previous */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
      >
        <ArrowLeft size={20} />
      </button>

      {/* Next */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
      >
        <ArrowRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              current === index
                ? "w-10 bg-white"
                : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}