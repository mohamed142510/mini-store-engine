"use strict";

import { cartState } from "./cart.state.js";
import { saveCart } from "./cart.storage.js";
import { addToCart, decrementFromCart, removeFormCart } from "./cart.logic.js";
import { compactTotals } from "./cart.totals.js";
import { updateCartUI } from "./cart.render.js";
import { cartEls } from "./cart.dom.js";

const commit = function (products) {
  const total = compactTotals(cartState.items, products);
  saveCart(cartState.items);
  updateCartUI(cartState.items, products, total);
};

const handleAdd = function (id, products) {
  const before = cartState.items;
  const after = addToCart(id, products, cartState.items);

  if (before === after) return;

  cartState.items = after;
  commit(products);
};

const handleDecrement = function (id, products) {
  cartState.items = decrementFromCart(id, cartState.items);
  commit(products);
};

const handleRemove = function (id, products) {
  cartState.items = removeFormCart(id, cartState.items);
  commit(products);
};

const handleClear = function () {
  if (!window.confirm("Clear the cart?"));
  cartState.items = [];
  commit();
};

const initCartEvents = function (products) {
  cartEls.itemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.closest("[data-id]").dataset.id);

    if (btn.dataset.action === "increment") handleAdd(id, products);
    if (btn.dataset.action === "decrement") handleDecrement(id, products);
    if (btn.dataset.action === "remove") handleRemove(id, products);
  });

  cartEls.clearBtnEl.addEventListener("click", handleClear);
  commit(products);
};

export { initCartEvents, handleAdd };
