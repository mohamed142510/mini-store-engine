"use strict";

const sectionEls = {
  homeSection: document.getElementById("homeSection"),
  cartSection: document.getElementById("cartSection"),
  productSection: document.getElementById("productSection"),
};

const switchSection = function (section) {
  sectionEls.homeSection.classList.add("hidden");
  sectionEls.cartSection.classList.add("hidden");
  sectionEls.productSection.classList.add("hidden");

  if (section.type === "homeSection") {
    sectionEls.homeSection.classList.remove("hidden");
  } else if (section.type === "cartSection") {
    sectionEls.cartSection.classList.remove("hidden");
  } else if (section.type === "productSection") {
    sectionEls.productSection.classList.add("hidden");
  }
};

export { switchSection };
