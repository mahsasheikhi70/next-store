'use client';

import { useCart } from '../../components/store/CartContext';

export default function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useCart();

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold">Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <p className="mt-8 text-gray-500">
          Your wishlist is empty.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border bg-white"
            >
              <div className="flex aspect-square items-center justify-center bg-gray-50 p-8">
                <img
                  src={product.image || '/products/placeholder.jpg'}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-5">
                <h2 className="text-lg font-semibold">
                  {product.name}
                </h2>

                <p className="mt-2 text-xl font-bold">
                  ${product.price}
                </p>
                <button
  type="button"
  onClick={() => addToCart(product)}
  className="mt-4 w-full rounded-lg bg-violet-600 px-4 py-3 font-medium text-white hover:bg-violet-700"
>
  Add to Cart
</button>
<button
  type="button"
  onClick={() => toggleWishlist(product)}
  className="mt-2 w-full rounded-lg border border-red-200 px-4 py-3 font-medium text-red-600 hover:bg-red-50"
>
  Remove from Wishlist
</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}