"use strict";

const availableHashes = ["homeSection", "cartSection"];
const defaultHash = { type: "homeSection" };

const router = function (hash) {
  const cleanHash = hash.replace("#", "");
  const parts = cleanHash.split("/");

  for (const section of availableHashes) {
    if (parts[0] === "productSection" && parts.length === 2) {
      const id = Number(parts[1]);
      if (id && id > 0 && Number.isInteger(id)) {
        return { type: parts[0], id };
      }
    } else if (cleanHash === section) {
      return { type: cleanHash };
    }
  }

  return defaultHash;
};

export { router };
