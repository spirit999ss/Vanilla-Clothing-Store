import { Router } from "express";
import imagesRoutes from "./images.routes.js";
import productsRoutes from "./products.routes.js";
import migrationRoutes from "./migration.routes.js";

const router = Router();

router.use(imagesRoutes);
router.use(productsRoutes);
router.use(migrationRoutes);

export default router;
