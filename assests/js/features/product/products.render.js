"use strict";

import { productsEls } from "./products.dom.js";
import { formatNumbers } from "../../shared/format.js";

const buildProductItem = function (product) {
  const divCard = document.createElement("a");
  divCard.href = `#productSection/${product.id}`;
  divCard.className = "card rounded-5 col-4";

  const divImg = document.createElement("div");
  divImg.className = "h-50 w-50";
  divCard.appendChild(divImg);

  const img = document.createElement("img");
  img.src = product.img;
  img.className = "card-img-top card-img";
  img.alt = "name";
  divImg.appendChild(img);

  const divCardBody = document.createElement("div");
  divCardBody.className = "card-body";
  divCard.appendChild(divCardBody);

  const title = document.createElement("h4");
  title.className = "card-title";
  title.textContent = product.name;
  divCardBody.appendChild(title);

  const disc = document.createElement("p");
  disc.textContent = ` ${formatNumbers(product.price)}`;
  divCardBody.appendChild(disc);

  const btn = document.createElement("button");
  btn.className = "btn btn-dark";
  btn.dataset.addId = product.id;
  btn.id = "addToCart";
  btn.textContent = "Add to Cart";
  divCardBody.appendChild(btn);

  if (product.stock === 0) {
    const divBadge = document.createElement("div");
    divBadge.className = "badge bg-danger";

    const badge = document.createElement("p");
    badge.className = "m-0";
    badge.textContent = "Out of Stock";
    divBadge.appendChild(badge);
    divCard.prepend(divBadge);

    divCard.className = "card rounded-5 col-4 not-avalibal";

    btn.disabled = true;
  }

  return divCard;
};

const render = function (products) {
  productsEls.gridEl.innerHTML = "";

  if (products.length === 0) {
    const p = document.createElement("p");
    p.textContent = "No product matching";
    productsEls.gridEl.appendChild(p);
  }

  for (const product of products) {
    const productElement = buildProductItem(product);
    productsEls.gridEl.appendChild(productElement);
  }
};

const renderCategorysName = function (options) {
  const currentValue = productsEls.categoryEl.value;

  productsEls.categoryEl.innerHTML = "";

  for (const option of options) {
    const optionElement = document.createElement("option");
    optionElement.value = option;
    optionElement.textContent = option;
    productsEls.categoryEl.appendChild(optionElement);
  }

  if (options.includes(currentValue))
    productsEls.categoryEl.value = currentValue;
};
const renderRestFilters = function () {
  productsEls.searchEl.value = "";
  productsEls.categoryEl.value = "all";
  productsEls.checkBoxEl.checked = false;
  productsEls.maxPriceInputEl.value = "";
  productsEls.minPriceInputEl.value = "";
};

const renderProductConut = function (numOfProduct, renderedProduct) {
  productsEls.productsCountEl.textContent = `${renderedProduct} of ${numOfProduct}`;
};
const updateProductsUI = function (products, options) {
  render(products);
  renderCategorysName(options);
};

export { updateProductsUI, renderRestFilters, renderProductConut };
