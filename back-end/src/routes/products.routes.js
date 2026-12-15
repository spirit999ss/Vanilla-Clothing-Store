import { Router } from "express";

import {
  checkFirebase,
  getProductsWithImages,
  getImageUrls,
  getImageUrlsText,
} from "../controllers/products.controller.js";

const router = Router();

router.get("/check-firebase", checkFirebase);
router.get("/products-with-images", getProductsWithImages);
router.get("/image-urls", getImageUrls);
router.get("/image-urls-text", getImageUrlsText);

export default router;
