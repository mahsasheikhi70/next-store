"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-950 text-white">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <img
                src="/logoshop.png"
                alt="DigitalStore"
                className="h-full w-full object-cover object-left transition duration-300 group-hover:scale-105"
              />
            </div>

            <span className="text-xl font-bold">
              DigitalStore
            </span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-6 text-gray-400">
            Your trusted destination for quality
            products at the best prices.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-semibold text-white">
            Shop
          </h3>

          <div className="mt-5 space-y-3 text-sm">
            <Link
              href="/products"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              All Products
            </Link>

            <Link
              href="/products"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              New Arrivals
            </Link>

            <Link
              href="/products"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Best Sellers
            </Link>

            <Link
              href="/categories"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Categories
            </Link>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-white">
            Support
          </h3>

          <div className="mt-5 space-y-3 text-sm">
            <Link
              href="/contact"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Contact Us
            </Link>

            <Link
              href="/shipping"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Shipping Information
            </Link>

            <Link
              href="/returns"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Returns
            </Link>

            <Link
              href="/faq"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              FAQ
            </Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-white">
            Company
          </h3>

          <div className="mt-5 space-y-3 text-sm">
            <Link
              href="/about"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              About Us
            </Link>

            <Link
              href="/privacy"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="block text-gray-400 transition hover:translate-x-1 hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-gray-500 md:flex-row md:text-left">
          <p>
            © 2026 DigitalStore. All rights reserved.
          </p>

          <p className="text-gray-600">
            Shop with confidence.
          </p>
        </div>
      </div>
    </footer>
  );
}