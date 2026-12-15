'use client';
import Link from 'next/link';

import { useCart } from '../../components/store/CartContext';

export default function CartPage() {
  const { cart, updateQuantity } = useCart();
  const total = cart.reduce(
  (sum, product) => sum + product.price * product.quantity,
  0
  );

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>

      <div className="mt-8">
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((product, index) => (
              <div
                key={`${product.id}-${index}`}
                className="flex items-center gap-4 rounded-xl border p-4"
              >
                <img
                  src={product.image || '/products/placeholder.jpg'}
                  alt={product.name}
                  className="h-24 w-24 object-contain"
                />

                <div>
                  <h2 className="text-lg font-semibold">
                    {product.name}
                  </h2>

                  <p className="mt-1 text-violet-600">
                    ${product.price}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                     <button
                         type="button"
                         onClick={() => updateQuantity(product.id, -1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border text-lg hover:bg-gray-100"
                    >
                      −
                    </button>

                    <span className="min-w-8 text-center font-medium">
                       {product.quantity}
                    </span>

                    <button
                       type="button"
                       onClick={() => updateQuantity(product.id, 1)}
                       className="flex h-9 w-9 items-center justify-center rounded-lg border text-lg hover:bg-gray-100"
                    >
                        +
                    </button>
                </div>

                </div>
              </div>
              
            ))}
          </div>
          
        )}
        <div className="mt-8 rounded-xl border p-6">
           <div className="flex items-center justify-between">
               <span className="text-lg font-medium">Total</span>
               <span className="text-2xl font-bold text-violet-600">
                ${total}
               </span>
            </div>
            <Link
              href="/checkout"
              className="mt-5 block w-full rounded-xl bg-violet-600 px-6 py-4 text-center font-semibold text-white transition hover:bg-violet-700"
            >
            Checkout
            </Link>
        </div>
      </div>
    </main>
  );
}