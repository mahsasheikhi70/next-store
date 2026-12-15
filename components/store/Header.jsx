"use client";

import Link from "next/link";
import {
  Search,
  ShoppingCart,
  Sun,
  Menu,
  X,
  Heart,
} from "lucide-react";
import { useCart } from "./CartContext";
import { useState, useEffect } from "react";

export default function Header() {
  const { cart, wishlist } = useCart();
  const [currentUser, setCurrentUser] = useState(null);

useEffect(() => {
  async function loadUser() {
    try {
      const response = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "include",
      });

      if (!response.ok) {
        setCurrentUser(null);
        return;
      }

      const data = await response.json();
      setCurrentUser(data.user);
    } catch (error) {
      console.error("Load user error:", error);
    }
  }

  loadUser();
}, []);

  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/products?search=${encodeURIComponent(
      search.trim()
    )}`;
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        console.error("Logout failed");
        return;
      }

      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="h-10 w-10 overflow-hidden rounded-xl">
            <img
              src="/logoshop.png"
              alt="DigitalStore"
              className="h-full w-full object-cover object-left"
            />
          </div>

          <span className="text-lg font-bold tracking-tight text-gray-950 sm:text-xl">
            DigitalStore
          </span>
        </Link>

        {/* ================= DESKTOP ================= */}
        <div className="hidden items-center gap-6 md:flex">

          {/* Navigation */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            <Link
              href="/"
              className="font-medium text-violet-600"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="font-medium text-gray-900 transition hover:text-violet-600"
            >
              Shop
            </Link>

            <Link
              href="/wishlist"
              className="font-medium text-gray-900 transition hover:text-violet-600"
            >
              Wishlist ❤️ ({wishlist.length})
            </Link>

            <Link
              href="/categories"
              className="font-medium text-gray-900 transition hover:text-violet-600"
            >
              Categories
            </Link>

            <Link
              href="/about"
              className="font-medium text-gray-900 transition hover:text-violet-600"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="font-medium text-gray-900 transition hover:text-violet-600"
            >
              Contact
            </Link>
          </nav>

          {/* Search */}
          <div className="hidden h-10 w-52 items-center gap-2 rounded-lg border bg-gray-50 px-3 lg:flex xl:w-64">
            <Search
              size={18}
              className="shrink-0 text-gray-500"
            />

            <form
              onSubmit={handleSearch}
              className="flex w-full items-center"
            >
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="w-full bg-transparent text-sm outline-none"
              />
            </form>
          </div>
          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-gray-100"
          >
            <ShoppingCart size={21} />

            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-xs text-white">
                {cart.length}
              </span>
            )}
          </Link>

          {currentUser ? (
  <div className="flex items-center gap-3">
    <span className="whitespace-nowrap font-semibold text-violet-700">
      {currentUser.role?.toLowerCase() === "admin"
          ? "Hi Admin 👋"
          : `Hi ${currentUser.name || "User"} 👋`}
    </span>

    {currentUser.role?.toLowerCase() === "admin" && (
  <Link
    href="/admin"
    className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
  >
    Admin Dashboard
  </Link>
)}

    <button
      type="button"
      onClick={handleLogout}
      className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
    >
      Logout
    </button>
  </div>
) : (
  <>
    <Link
      href="/login"
      className="font-medium text-gray-700 transition hover:text-violet-600"
    >
      Login
    </Link>

    <Link
      href="/register"
      className="rounded-lg bg-violet-600 px-4 py-2 font-medium text-white transition hover:bg-violet-700"
    >
      Register
    </Link>
  </>
)}
        </div>

        {/* ================= MOBILE ================= */}
        <div className="flex items-center gap-1 md:hidden">

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gray-100"
          >
            <ShoppingCart size={21} />

            {cart.length > 0 && (
              <span className="absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-[10px] font-semibold text-white">
                {cart.length}
              </span>
            )}
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            aria-label={
              mobileMenuOpen
                ? "Close menu"
                : "Open menu"
            }
            onClick={() =>
              setMobileMenuOpen((value) => !value)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-900 transition hover:bg-gray-100"
          >
            {mobileMenuOpen ? (
              <X size={25} strokeWidth={2.2} />
            ) : (
              <Menu size={25} strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-4 shadow-lg md:hidden">

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mb-4 flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3"
          >
            <Search
              size={18}
              className="shrink-0 text-gray-500"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full bg-transparent text-sm outline-none"
            />
          </form>

          {/* Links */}
          <nav className="flex flex-col">

            <Link
              href="/"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-3.5 font-medium text-violet-600"
            >
              Home
            </Link>

            <Link
              href="/products"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-3.5 font-medium text-gray-800"
            >
              Shop
            </Link>

            <Link
              href="/wishlist"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 border-b border-gray-100 py-3.5 font-medium text-gray-800"
            >
              <Heart size={17} />
              Wishlist
              <span className="text-sm text-gray-400">
                ({wishlist.length})
              </span>
            </Link>

            <Link
              href="/categories"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-3.5 font-medium text-gray-800"
            >
              Categories
            </Link>

            <Link
              href="/about"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-3.5 font-medium text-gray-800"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-3.5 font-medium text-gray-800"
            >
              Contact
            </Link>

            {currentUser ? (
  <>
    <div className="border-b border-gray-100 py-4 font-semibold text-violet-700">
      {currentUser.role?.toLowerCase() === "admin"
        ? "Hi Admin 👋"
        : `Hi ${currentUser.name || "User"} 👋`}
    </div>
{currentUser.role?.toLowerCase() === "admin" && (
  <Link
    href="/admin"
    className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-700"
  >
    Admin Dashboard
  </Link>
)}
    <button
      type="button"
      onClick={handleLogout}
      className="mt-3 rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
    >
      Logout
    </button>
  </>
) : (
  <>
    <Link
      href="/login"
      onClick={closeMobileMenu}
      className="border-b border-gray-100 py-3.5 font-medium text-gray-700"
    >
      Login
    </Link>

    <Link
      href="/register"
      onClick={closeMobileMenu}
      className="mt-4 rounded-xl bg-violet-600 py-3 text-center font-semibold text-white transition hover:bg-violet-700"
    >
      Register
    </Link>
  </>
)}
          </nav>
        </div>
      )}
    </header>
  );
}