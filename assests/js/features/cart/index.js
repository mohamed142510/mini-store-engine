"use strict";

import { initCartEvents, handleAdd } from "./cart.event.js";
import { cartState } from "./cart.state.js";
import { loadCart } from "./cart.storage.js";

const cartInit = function (prodcuts) {
  cartState.items = loadCart();

  initCartEvents(prodcuts);
};

export { cartInit, handleAdd };
