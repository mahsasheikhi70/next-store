'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '../../components/store/CartContext';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const total = cart.reduce(
    (sum, product) =>
      sum + Number(product.price) * Number(product.quantity),
    0
  );

  async function handleSubmit(event) {
    event.preventDefault();

    if (!cart.length) {
      setError('Your cart is empty.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          items: cart.map((product) => ({
            productId: product.id,
            quantity: product.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to place order.');
        return;
      }

      clearCart();

      router.push('/order-success');
    } catch (error) {
      console.error('Place order error:', error);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">
            Order Summary
          </h2>

          <div className="mt-6 space-y-4">
            {cart.length === 0 ? (
              <p className="text-gray-500">
                Your cart is empty.
              </p>
            ) : (
              cart.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {product.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {product.quantity}
                    </p>
                  </div>

                  <p className="font-medium">
                    $
                    {(
                      Number(product.price) *
                      Number(product.quantity)
                    ).toFixed(2)}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 border-t pt-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium">
                Total
              </span>

              <span className="text-2xl font-bold text-violet-600">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">
            Customer Information
          </h2>

          <form
            className="mt-6 space-y-4"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full rounded-lg border p-3"
            />

            <input
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-lg border p-3"
            />

            <input
              type="text"
              required
              placeholder="Address"
              className="w-full rounded-lg border p-3"
            />

            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || cart.length === 0}
              className="w-full rounded-xl bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}