'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  Folder,
  Users,
  ShoppingCart,
  Settings,
  X,
  Menu,
  LogOut,
} from 'lucide-react';
import { Hanuman } from 'next/font/google';

export default function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

useEffect(() => {
  async function checkAdmin() {
    const response = await fetch('/api/auth/me');

    if (!response.ok) {
      return;
    }

    const data = await response.json();

    if (data.user?.role?.toUpperCase() === 'ADMIN') {
      setIsAdmin(true);
    }
  }

  checkAdmin();
}, []);

  async function handleLogout() {
    await fetch('/api/auth/logout', {
      method: 'POST',
    });

    window.location.href = '/login';
  }
    if (!isAdmin) {
       return null;
    }
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-5 top-24 z-40 flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 font-medium text-white shadow-lg transition hover:bg-violet-700"
      >
        <Menu size={20} />
        Admin Panel
      </button>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 transform bg-white shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold text-gray-900">
            Admin Panel
          </h2>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-4">
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/admin/products"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
            <Package size={20} />
            Products
          </Link>
          <Link
            href="/admin/categories"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
            <Folder size={20} className="text-gray-500" />
             Categories
          </Link>
          <Link
            href="/admin/users"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
             <Users size={20} />
             Users
          </Link>
          <Link
           href="/admin/orders"
           onClick={() => setOpen(false)}
           className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
          <ShoppingCart size={20} />
           Orders
          </Link>
          <Link
            href="/admin/settings"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-gray-100"
          >
           <Settings size={20} />
            Settings
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-8 flex w-full items-center gap-3 rounded-xl px-4 py-3 font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </aside>
    </>
  );
}