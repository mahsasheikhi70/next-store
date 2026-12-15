'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  Package,
  Layers3,
  ShoppingBag,
  DollarSign,
  ArrowRight,
  Loader2,
  Clock3,
  CheckCircle2,
  Truck,
  XCircle,
} from 'lucide-react';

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

function getStatusIcon(status) {
  switch (status) {
    case 'PROCESSING':
      return <Clock3 size={14} />;

    case 'SHIPPED':
      return <Truck size={14} />;

    case 'DELIVERED':
      return <CheckCircle2 size={14} />;

    case 'CANCELLED':
      return <XCircle size={14} />;

    default:
      return <Clock3 size={14} />;
  }
}

export default function AdminDashboardPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  useEffect(() => {
  async function loadCurrentUser() {
    try {
      const response = await fetch('/api/auth/me', {
        cache: 'no-store',
        credentials: 'include',
      });

      if (!response.ok) return;

      const data = await response.json();
      setCurrentUser(data.user);
    } catch (error) {
      console.error('Load user error:', error);
    } finally {
      setUserLoading(false);
    }
  }

  loadCurrentUser();
}, []);
  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError('');

        const [
          productsResponse,
          categoriesResponse,
          ordersResponse,
        ] = await Promise.all([
          fetch('/api/products', {
            cache: 'no-store',
            credentials: 'include',
          }),

          fetch('/api/categories', {
            cache: 'no-store',
            credentials: 'include',
          }),

          fetch('/api/orders', {
            cache: 'no-store',
            credentials: 'include',
          }),
        ]);

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();
        const ordersData = await ordersResponse.json();

        if (!productsResponse.ok) {
          throw new Error(
            productsData.error || 'Failed to load products.'
          );
        }

        if (!categoriesResponse.ok) {
          throw new Error(
            categoriesData.error || 'Failed to load categories.'
          );
        }

        if (!ordersResponse.ok) {
          throw new Error(
            ordersData.error || 'Failed to load orders.'
          );
        }

        setProducts(
          Array.isArray(productsData) ? productsData : []
        );

        setCategories(
          Array.isArray(categoriesData)
            ? categoriesData
            : []
        );

        setOrders(
          Array.isArray(ordersData) ? ordersData : []
        );
      } catch (error) {
        console.error(
          'Load admin dashboard error:',
          error
        );

        setError(
          error.message ||
            'Something went wrong while loading the dashboard.'
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const totalRevenue = useMemo(() => {
    return orders
      .filter((order) => order.status !== 'CANCELLED')
      .reduce(
        (total, order) =>
          total + Number(order.total || 0),
        0
      );
  }, [orders]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort(
        (a, b) =>
          Number(b.id) - Number(a.id)
      )
      .slice(0, 5);
  }, [orders]);

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      href: '/admin/products',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
    {
      title: 'Categories',
      value: categories.length,
      icon: Layers3,
      href: '/admin/categories',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Total Orders',
      value: orders.length,
      icon: ShoppingBag,
      href: '/admin/orders',
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      title: 'Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      href: '/admin/orders',
      iconBg: 'bg-green-50',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf9ff] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-600">
            Admin Panel
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            {userLoading
              ? 'Welcome 👋'
              : currentUser?.role?.toLowerCase() === 'admin'
              ? 'Hi Admin 👋'
              : `Hi ${currentUser?.name || 'User'} 👋`}
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            Manage your store, products, categories and
            customer orders from one place.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-8 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="mt-12 flex items-center justify-center rounded-3xl border border-gray-100 bg-white p-16 shadow-sm">
            <Loader2
              size={22}
              className="mr-3 animate-spin text-violet-600"
            />

            <span className="text-gray-500">
              Loading dashboard...
            </span>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <Link
                    key={stat.title}
                    href={stat.href}
                    className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-lg hover:shadow-violet-100/50"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.iconBg}`}
                      >
                        <Icon
                          size={22}
                          className={stat.iconColor}
                        />
                      </div>

                      <ArrowRight
                        size={18}
                        className="text-gray-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-violet-500"
                      />
                    </div>

                    <p className="mt-6 text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <p className="mt-1 text-3xl font-bold tracking-tight text-gray-950">
                      {stat.value}
                    </p>
                  </Link>
                );
              })}
            </div>

            {/* Main content */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">

              {/* Recent Orders */}
              <section className="rounded-3xl border border-gray-100 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 p-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-950">
                      Recent Orders
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Latest customer orders
                    </p>
                  </div>

                  <Link
                    href="/admin/orders"
                    className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
                  >
                    View All
                    <ArrowRight size={15} />
                  </Link>
                </div>

                {recentOrders.length === 0 ? (
                  <div className="p-10 text-center">
                    <ShoppingBag
                      size={32}
                      className="mx-auto text-gray-300"
                    />

                    <p className="mt-4 font-medium text-gray-700">
                      No orders yet
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Customer orders will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50">
                            <Package
                              size={20}
                              className="text-violet-600"
                            />
                          </div>

                          <div>
                            <p className="font-bold text-gray-900">
                              Order #{order.id}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                              User ID: {order.userId}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-left sm:text-right">
                            <p className="font-bold text-gray-900">
                              $
                              {Number(
                                order.total || 0
                              ).toFixed(2)}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              Order total
                            </p>
                          </div>

                          <div
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusClasses(
                              order.status
                            )}`}
                          >
                            {getStatusIcon(order.status)}
                            {order.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Quick Actions */}
              <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-950">
                  Quick Actions
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage your store quickly.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/admin/products"
                    className="group flex items-center justify-between rounded-2xl border border-gray-100 p-4 transition hover:border-violet-200 hover:bg-violet-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                        <Package
                          size={18}
                          className="text-violet-600"
                        />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-900">
                          Products
                        </p>

                        <p className="text-xs text-gray-400">
                          Manage products
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={17}
                      className="text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-violet-600"
                    />
                  </Link>

                  <Link
                    href="/admin/categories"
                    className="group flex items-center justify-between rounded-2xl border border-gray-100 p-4 transition hover:border-violet-200 hover:bg-violet-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
                        <Layers3
                          size={18}
                          className="text-blue-600"
                        />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-900">
                          Categories
                        </p>

                        <p className="text-xs text-gray-400">
                          Manage categories
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={17}
                      className="text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-violet-600"
                    />
                  </Link>

                  <Link
                    href="/admin/orders"
                    className="group flex items-center justify-between rounded-2xl border border-gray-100 p-4 transition hover:border-violet-200 hover:bg-violet-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                        <ShoppingBag
                          size={18}
                          className="text-orange-600"
                        />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-900">
                          Orders
                        </p>

                        <p className="text-xs text-gray-400">
                          Manage customer orders
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      size={17}
                      className="text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-violet-600"
                    />
                  </Link>
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}