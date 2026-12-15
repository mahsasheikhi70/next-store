'use client';

import { useCart } from './CartContext';

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  function handleAddToCart() {
  addToCart(product);
  
}

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className="mt-8 w-full rounded-xl bg-violet-600 px-6 py-4 font-semibold text-white transition hover:bg-violet-700"
    >
      Add to Cart
    </button>
  );
}