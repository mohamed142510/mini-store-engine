"use strict";

import { filter, defindeCategorys, resetFilters } from "./products.filters.js";
import { renderRestFilters } from "./products.render.js";
import { productsEls } from "./products.dom.js";
import { filterState } from "./products.state.js";

const notifyCartChanged = function () {
  document.dispatchEvent(new CustomEvent("cart:changed"));
};

const productsEventInit = function (products, handleAdd) {
  productsEls.gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    handleAdd(Number(btn.dataset.addId), products);
  });

  // filters

  productsEls.searchEl.addEventListener("keyup", (e) => {
    filterState.search = e.target.value;
    notifyCartChanged();
  });

  productsEls.categoryEl.addEventListener("change", function () {
    filterState.category = this.value;
    notifyCartChanged();
  });

  productsEls.checkBoxEl.addEventListener("change", () => {
    if (productsEls.checkBoxEl.checked) {
      filterState.onlyInStock = true;
      notifyCartChanged();
    } else {
      filterState.onlyInStock = false;
      notifyCartChanged();
    }
  });

  productsEls.priceFilterSumbitBtnEl.addEventListener("click", () => {
    filterState.minPrice = Number(productsEls.minPriceInputEl.value);
    filterState.maxPrice = Number(productsEls.maxPriceInputEl.value);
    notifyCartChanged();
  });

  productsEls.resetBtnEl.addEventListener("click", () => {
    resetFilters(filterState);
    renderRestFilters();
    notifyCartChanged();
  });
  notifyCartChanged();
};

export { productsEventInit };
