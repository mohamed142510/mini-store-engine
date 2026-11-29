"use strict";

import {
  filter,
  defindeCategorys,
  numOfRendredProduct,
} from "./products.filters.js";
import { filterState } from "./products.state.js";
import { updateProductsUI, renderProductConut } from "./products.render.js";
import { products } from "./products.data.js";
import { productsEventInit } from "./products.events.js";

const frosenProducts = Object.freeze(products);
const getProducts = () => frosenProducts;

const productsInit = function (handleAdd) {
  productsEventInit(getProducts(), handleAdd);
};

document.addEventListener("cart:changed", () => {
  const filteredProducts = filter(getProducts(), filterState);
  const options = defindeCategorys(getProducts());
  const renderedProducts = numOfRendredProduct(filteredProducts, getProducts());
  renderProductConut(
    renderedProducts.numOfProduct,
    renderedProducts.renderedProduct,
  );
  updateProductsUI(filteredProducts, options);
});

export { productsInit, getProducts };
