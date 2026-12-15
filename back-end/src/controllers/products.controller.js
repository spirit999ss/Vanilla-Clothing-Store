import { db } from "../config/firebase.js";

import {
  getCloudinaryImageUrl,
  getCloudinaryOriginalUrl,
} from "../utils/cloudinaryUrls.js";

import {
  getProductsSnapshot,
  mapProductWithImages,
} from "../services/products.service.js";

export async function checkFirebase(req, res) {
  try {
    const snapshot = await db.collection("products").limit(10).get();

    const sample = snapshot.docs.map((doc) => ({
      firestoreId: doc.id,
      ...doc.data(),
    }));

    res.json({
      success: true,
      totalSample: sample.length,
      sample,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

export async function getProductsWithImages(req, res) {
  try {
    const snapshot = await getProductsSnapshot();

    const products = snapshot.docs.map(mapProductWithImages);

    res.json({
      success: true,
      total: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "No se pudieron cargar los productos.",
    });
  }
}

export async function getImageUrls(req, res) {
  try {
    const snapshot = await getProductsSnapshot();

    const urls = snapshot.docs.map((doc) => {
      const product = doc.data();

      return {
        productId: doc.id,
        name: product.name || "",
        gender: product.gender || "",
        category: product.category || "",
        publicId: product.image?.publicId || null,

        thumbnailUrl: getCloudinaryImageUrl(product.image, {
          width: 300,
          height: 300,
        }),

        cardUrl: getCloudinaryImageUrl(product.image, {
          width: 500,
          height: 500,
        }),

        largeUrl: getCloudinaryImageUrl(product.image, {
          width: 900,
          height: 900,
        }),

        originalUrl: getCloudinaryOriginalUrl(product.image),
      };
    });

    res.json({
      success: true,
      total: urls.length,
      urls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

export async function getImageUrlsText(req, res) {
  try {
    const snapshot = await getProductsSnapshot();

    const text = snapshot.docs
      .map((doc) => {
        const product = doc.data();

        const cardUrl = getCloudinaryImageUrl(product.image, {
          width: 500,
          height: 500,
        });

        return `${doc.id} - ${cardUrl}`;
      })
      .join("\n");

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send(text);
  } catch (error) {
    res.status(500).send(`Error: ${error.message}`);
  }
}
