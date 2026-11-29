"use strict";

const saveCart = function (cart) {
  localStorage.setItem("cartData", JSON.stringify(cart));
};

const loadCart = function () {
  let cart = localStorage.getItem("cartData");
  if (cart !== null) {
    try {
      cart = JSON.parse(cart);
      return cart;
    } catch (error) {
      localStorage.removeItem("cartData");
      return [];
    }
  }
  return [];
};

export { saveCart, loadCart };
