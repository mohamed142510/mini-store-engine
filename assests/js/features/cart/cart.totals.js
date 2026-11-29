"use strict";

const compactTotals = function (cart, products) {
  let subTotal = [];
  let count = 0;

  for (const item of cart) {
    const exsting = products.find((element) => item.id === element.id);
    if (!exsting) continue;
    subTotal.push(exsting.price * item.qty);
    count += item.qty;
  }

  subTotal = subTotal.reduce((acc, cur) => acc + cur, 0);

  return { subTotal, count };
};

export { compactTotals };
