"use strict";

import { formatNumbers } from "../../shared/format.js";
import { cartEls } from "./cart.dom.js";

const buildCartItem = function (item, product) {
  const li = document.createElement("li");
  li.dataset.is = item.id;
  li.id = "cartItem";

  const divCart = document.createElement("div");
  divCart.className = "cart-detail";
  li.appendChild(divCart);

  const itemName = document.createElement("p");
  itemName.className = "cart-item-name m-0";
  itemName.textContent = product.name;
  divCart.appendChild(itemName);

  const itemPrice = document.createElement("p");
  itemPrice.className = "cart-item-price";
  itemPrice.textContent = `$${formatNumbers(product.price)}`;
  divCart.appendChild(itemPrice);

  const divCartActions = document.createElement("div");
  divCartActions.className = "cart-detail";
  li.append(divCartActions);

  const div = document.createElement("div");
  div.className = "d-flex align-items-center gap-1";
  divCartActions.appendChild(div);

  const btnIncrement = document.createElement("button");
  btnIncrement.className = "btn";
  btnIncrement.dataset.id = item.id;
  btnIncrement.disabled = item.qty >= product.stock ? true : false;
  btnIncrement.dataset.action = "increment";
  btnIncrement.textContent = "+";
  div.appendChild(btnIncrement);

  const itemQty = document.createElement("p");
  itemQty.className = "cart-item-qty m-0";
  itemQty.textContent = `x${item.qty}`;
  div.appendChild(itemQty);

  const btnDecrement = document.createElement("button");
  btnDecrement.className = "btn";
  btnDecrement.dataset.id = item.id;
  btnDecrement.disabled = item.qty === 1 ? true : false;
  btnDecrement.dataset.action = "decrement";
  btnDecrement.textContent = "-";
  div.appendChild(btnDecrement);

  const btnRemove = document.createElement("button");
  btnRemove.className = "btn";
  btnRemove.dataset.id = item.id;
  btnRemove.dataset.action = "remove";

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-trash-can";
  btnRemove.appendChild(icon);

  div.appendChild(btnRemove);

  const itemTotalPrice = document.createElement("p");
  itemTotalPrice.className = "cart-item-total-price";
  itemTotalPrice.textContent = `$${formatNumbers(item.qty * product.price)}`;
  divCartActions.appendChild(itemTotalPrice);

  return li;
};

const renderCartBadge = function (total) {
  cartEls.badgeEl.textContent = total.count;
};

const renderCart = function (cart, products) {
  cartEls.itemsEl.innerHTML = "";

  for (const item of cart) {
    const product = products.find((element) => element.id === item.id);
    if (!product) {
      continue;
    }
    const productItem = buildCartItem(item, product);
    cartEls.itemsEl.appendChild(productItem);
  }

  if (cartEls.itemsEl.children.length === 0) {
    const p = document.createElement("p");
    p.textContent = "No item in the cart";
    cartEls.itemsEl.appendChild(p);
  }
};

const renderCartTotal = function (total) {
  cartEls.subtotalEl.textContent = `subTotal: $${formatNumbers(total.subTotal)}`;
  cartEls.countEl.textContent = `count: ${total.count}`;
  cartEls.clearBtnEl.className = total.count === 0 ? "hidden" : "btn btn-dark";
};

const updateCartUI = function (cart, products, total) {
  renderCartBadge(total);
  renderCart(cart, products);
  renderCartTotal(total);
};

export { updateCartUI };
