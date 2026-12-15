'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);
  useEffect(() => {
  const savedWishlist = localStorage.getItem('wishlist');

  if (savedWishlist) {
    setWishlist(JSON.parse(savedWishlist));
  }
}, []);

  function addToCart(product) {
  setCart((currentCart) => {
    const existingProduct = currentCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      const newCart = currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      localStorage.setItem('cart', JSON.stringify(newCart));

      return newCart;
    }

    const newCart = [
      ...currentCart,
      {
        ...product,
        quantity: 1,
      },
    ];

    localStorage.setItem('cart', JSON.stringify(newCart));

    return newCart;
  });
}
function updateQuantity(productId, change) {
  setCart((currentCart) => {
    const newCart = currentCart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);

    localStorage.setItem('cart', JSON.stringify(newCart));

    return newCart;
  });
}
function toggleWishlist(product) {
  setWishlist((currentWishlist) => {
    const exists = currentWishlist.some(
      (item) => item.id === product.id
    );

    const newWishlist = exists
      ? currentWishlist.filter((item) => item.id !== product.id)
      : [...currentWishlist, product];

    localStorage.setItem(
      'wishlist',
      JSON.stringify(newWishlist)
    );

    return newWishlist;
  });
}
  function clearCart() {
  setCart([]);
  localStorage.removeItem('cart');
}
  return (
    <CartContext.Provider
     value={{
     cart,
     addToCart,
     updateQuantity,
     clearCart,
     wishlist,
     toggleWishlist,
  }}
>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}