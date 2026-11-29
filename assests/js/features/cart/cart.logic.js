"use strict";

const addToCart = function (id, prodcuts, cart) {
  const prodcut = prodcuts.find((item) => item.id === id);
  if (!prodcut || prodcut.stock === 0) return cart;

  const exsting = cart.find((item) => item.id === id);
  if (exsting && prodcut.stock >= exsting.qty) return cart;

  if (exsting) {
    return cart.map((item) =>
      item.id === exsting.id ? { ...item, qty: item.qty + 1 } : item,
    );
  }

  return [...cart, { id, qty: 1 }];
};

const decrementFromCart = function (id, cart) {
  const exsting = cart.find((item) => item.id === id);
  if (!exsting || exsting.qty <= 1) return cart;

  if (exsting) {
    return cart.map((item) =>
      item.id === exsting.id ? { ...item, qty: item.qty - 1 } : item,
    );
  }

  return cart;
};

const removeFormCart = function (id, cart) {
  const exsting = cart.find((item) => item.id === id);
  if (!exsting) return cart;

  const cartAfter = cart.filter((item) => item.id !== id);

  return cartAfter;
};

export { addToCart, decrementFromCart, removeFormCart };
