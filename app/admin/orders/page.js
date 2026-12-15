'use client';

import { useEffect, useState } from 'react';
import {
  Package,
  Loader2,
  ChevronDown,
} from 'lucide-react';

const STATUSES = [
  'PENDING',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
];

function getStatusClasses(status) {
  switch (status) {
    case 'PROCESSING':
      return 'bg-blue-100 text-blue-700';

    case 'SHIPPED':
      return 'bg-purple-100 text-purple-700';

    case 'DELIVERED':
      return 'bg-green-100 text-green-700';

    case 'CANCELLED':
      return 'bg-red-100 text-red-700';

    default:
      return 'bg-yellow-100 text-yellow-700';
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  async function loadOrders() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/orders', {
        cache: 'no-store',
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load orders.');
        return;
      }

      const orderItemsResponse = await fetch(
        '/api/orders/items',
        {
          cache: 'no-store',
          credentials: 'include',
        }
      );

      let items = [];

      if (orderItemsResponse.ok) {
        items = await orderItemsResponse.json();
      }

      const ordersWithItems = data.map((order) => ({
        ...order,
        items: items.filter(
          (item) =>
            Number(item.orderId) === Number(order.id)
        ),
      }));

      setOrders(ordersWithItems);
    } catch (error) {
      console.error('Load admin orders error:', error);
      setError('Something went wrong while loading orders.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleStatusChange(orderId, status) {
    try {
      setUpdatingId(orderId);

      const response = await fetch('/api/orders', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          id: orderId,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Failed to update order.');
        return;
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          Number(order.id) === Number(orderId)
            ? {
                ...order,
                status: data.status,
              }
            : order
        )
      );
    } catch (error) {
      console.error('Update order status error:', error);
      alert('Something went wrong.');
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-medium text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-950">
            Orders
          </h1>

          <p className="mt-3 text-gray-500">
            Manage customer orders and update their status.
          </p>
        </div>

        {error && (
          <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-10 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Orders
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {orders.length} orders
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center p-12 text-gray-500">
              <Loader2
                size={20}
                className="mr-3 animate-spin"
              />
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              No orders found.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50">
                        <Package
                          size={22}
                          className="text-violet-600"
                        />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          Order #{order.id}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          User ID: {order.userId}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                      <div className="text-left sm:text-right">
                        <p className="text-xs text-gray-400">
                          Total
                        </p>

                        <p className="text-2xl font-bold text-gray-900">
                          ${Number(order.total).toFixed(2)}
                        </p>
                      </div>

                      <div className="relative">
                        <select
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(event) =>
                            handleStatusChange(
                              order.id,
                              event.target.value
                            )
                          }
                          className={`appearance-none rounded-full border-0 py-2 pl-4 pr-9 text-xs font-semibold outline-none ring-1 ring-inset ring-transparent focus:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-60 ${getStatusClasses(
                            order.status
                          )}`}
                        >
                          {STATUSES.map((status) => (
                            <option
                              key={status}
                              value={status}
                            >
                              {status}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={14}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-gray-50 p-5">
                    <p className="mb-4 text-sm font-semibold text-gray-900">
                      Order Items
                    </p>

                    {order.items?.length ? (
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-4"
                          >
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.product?.name ||
                                  `Product #${item.productId}`}
                              </p>

                              <p className="mt-1 text-sm text-gray-500">
                                Quantity: {item.quantity}
                              </p>
                            </div>

                            <p className="font-semibold text-gray-900">
                              $
                              {(
                                Number(item.price) *
                                Number(item.quantity)
                              ).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        No order items found.
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}