"use strict";

import { cartInit, handleAdd } from "./features/cart/index.js";
import { productsInit, getProducts } from "./features/product/index.js";

productsInit(handleAdd);
cartInit(getProducts());
