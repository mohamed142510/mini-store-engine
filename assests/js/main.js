"use strict";

import { router } from "./core/router.js";
import { switchSection } from "./core/sections.dom.js";
import { cartInit, handleAdd } from "./features/cart/index.js";
import { productsInit, getProducts } from "./features/product/index.js";

productsInit(handleAdd);
cartInit(getProducts());

const updateRouter = function () {
  const hash = window.location.hash;
  const cleanHash = router(hash);

  switchSection(cleanHash);
};

updateRouter();

window.addEventListener("hashchange", updateRouter);
