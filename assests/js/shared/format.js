"use strict";

export const formatNumbers = function (num) {
  const decimal = 2;
  return num.toLocaleString("en-US", {
    minimumFractionDigits: decimal,
    maximumFractionDigits: decimal,
  });
};
