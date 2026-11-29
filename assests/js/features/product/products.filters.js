"use strict";

const filter = function (products, filterState) {
  let filteredProducts = [];

  filteredProducts = catagorySet(products, filterState.category);
  if (filterState.onlyInStock) filteredProducts = stockSet(filteredProducts);

  filteredProducts = priceSet(
    filteredProducts,
    filterState.minPrice,
    filterState.maxPrice,
  );
  filteredProducts = saerchSet(filteredProducts, filterState.search);

  return filteredProducts;
};

const defindeCategorys = function (products) {
  let categorys = ["all"];
  for (const product of products)
    if (!categorys.includes(product.category)) categorys.push(product.category);

  return categorys;
};

const saerchSet = function (products, searchText) {
  let filteredProducts = [];
  for (const product of products) {
    let index = product.name.toLowerCase().indexOf(searchText.toLowerCase());
    if (index !== -1) {
      filteredProducts.push(product);
    }
  }
  return filteredProducts;
};

const catagorySet = function (products, option) {
  if (option === "all") {
    return products;
  } else {
    let filteredProducts = [];
    for (const product of products) {
      if (product.category === option) {
        filteredProducts.push(product);
      }
    }
    return filteredProducts;
  }
};

const stockSet = function (products) {
  let filteredProducts = [];
  for (const product of products) {
    if (product.stock) {
      filteredProducts.push(product);
    }
  }
  return filteredProducts;
};

const priceSet = function (products, min, max) {
  let filteredProducts = [];

  if (max === 0) {
    for (const product of products)
      if (min <= product.price) filteredProducts.push(product);
    return filteredProducts;
  } else if (min === 0) {
    for (const product of products)
      if (max >= product.price) filteredProducts.push(product);
    return filteredProducts;
  } else {
    for (const product of products)
      if (min <= product.price && max >= product.price)
        filteredProducts.push(product);
    return filteredProducts;
  }
};

const resetFilters = function (filterState) {
  filterState.search = "";
  filterState.category = "all";
  filterState.onlyInStock = false;
  filterState.minPrice = 0;
  filterState.maxPrice = Infinity;
};

let numOfProduct = 0;

const numOfRendredProduct = function (filterdProduct, products) {
  if (!filterdProduct || !products) return;
  if (products !== numOfProduct) {
    numOfProduct = 0;
    products.forEach(() => numOfProduct++);
  }

  let renderedProduct = 0;
  filterdProduct.forEach(() => renderedProduct++);

  if (renderedProduct > numOfProduct) {
    numOfProduct = 0;
    renderedProduct = 0;
    return { numOfProduct, renderedProduct };
  }

  return { numOfProduct, renderedProduct };
};

export { filter, defindeCategorys, resetFilters, numOfRendredProduct };
