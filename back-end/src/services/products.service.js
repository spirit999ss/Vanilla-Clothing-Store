import { db } from "../config/firebase.js";

import {
  getCloudinaryImageUrl,
  getCloudinaryOriginalUrl,
} from "../utils/cloudinaryUrls.js";

export async function getProductsSnapshot() {
  return db.collection("products").get();
}

export function mapProductWithImages(doc) {
  const product = doc.data();

  const thumbnailUrl = getCloudinaryImageUrl(product.image, {
    width: 300,
    height: 300,
  });

  const cardUrl = getCloudinaryImageUrl(product.image, {
    width: 500,
    height: 500,
  });

  const largeUrl = getCloudinaryImageUrl(product.image, {
    width: 900,
    height: 900,
  });

  const originalUrl = getCloudinaryOriginalUrl(product.image);

  return {
    firestoreId: doc.id,
    id: product.id || doc.id,
    name: product.name || "",
    descripcion: product.descripcion || "",
    gender: product.gender || "",
    category: product.category || "",
    precio: product.precio ?? null,

    alt: product.image?.alt || product.alt || product.name || "",

    image: product.image || null,

    hasSizes: product.hasSizes === true,

    stock: product.hasSizes === false ? (product.stock ?? 0) : null,

    stockBySize:
      product.hasSizes === true
        ? {
            S: product.stockBySize?.S ?? 0,
            M: product.stockBySize?.M ?? 0,
            XL: product.stockBySize?.XL ?? 0,
          }
        : null,

    isActive: product.isActive !== false,

    createdAt: product.createdAt ?? null,
    updatedAt: product.updatedAt ?? null,

    urls: {
      thumbnailUrl,
      cardUrl,
      largeUrl,
      originalUrl,
    },
  };
}
