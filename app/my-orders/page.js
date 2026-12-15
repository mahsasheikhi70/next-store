'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Package,
  ChevronRight,
  Loader2,
  ShoppingBag,
} from 'lucide-react';

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadOrders() {
      try {
        const response = await fetch('/api/orders/my', {
          cache: 'no-store',
          credentials: 'include',
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || 'Failed to load orders.');
          return;
        }

        setOrders(data);
      } catch (error) {
        console.error('Load my orders error:', error);
        setError('Something went wrong while loading your orders.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            Account
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950">
            My Orders
          </h1>

          <p className="mt-3 text-gray-500">
            View your order history and purchased products.
          </p>
        </div>

        {loading ? (
          <div className="mt-10 flex items-center justify-center rounded-3xl border border-gray-100 bg-white p-16 shadow-sm">
            <div className="flex items-center gap-3 text-gray-500">
              <Loader2 className="animate-spin" size={20} />
              Loading your orders...
            </div>
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
            <p className="font-medium text-red-600">
              {error}
            </p>
          </div>
        ) : orders.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-50">
              <ShoppingBag
                size={28}
                className="text-violet-600"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-gray-900">
              No orders yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-5">
            {orders.map((order) => {
              const itemCount = order.items.reduce(
                (sum, item) => sum + Number(item.quantity),
                0
              );

              return (
                <div
                  key={order.id}
                  className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50">
                        <Package
                          size={22}
                          className="text-violet-600"
                        />
                      </div>

                      <div>
                        <h2 className="text-lg font-bold text-gray-900">
                          Order #{order.id}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          {itemCount}{' '}
                          {itemCount === 1 ? 'item' : 'items'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 md:justify-end">
                      <div>
                        <p className="text-xs text-gray-400">
                          Total
                        </p>

                        <p className="mt-1 text-xl font-bold text-gray-900">
                          ${Number(order.total).toFixed(2)}
                        </p>
                      </div>

                      <span className="rounded-full bg-yellow-100 px-3 py-1.5 text-xs font-semibold text-yellow-700">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900">
                              {item.product?.name ||
                                `Product #${item.productId}`}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                              {item.quantity} × $
                              {Number(item.price).toFixed(2)}
                            </p>
                          </div>

                          <p className="shrink-0 font-semibold text-gray-900">
                            $
                            {(
                              Number(item.price) *
                              Number(item.quantity)
                            ).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}