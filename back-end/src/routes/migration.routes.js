import { Router } from "express";

import {
  getMultipleCandidates,
  migrateImageUrls,
} from "../controllers/migration.controller.js";

const router = Router();

router.get("/multiple-candidates", getMultipleCandidates);

router.post("/migrate-image-urls", migrateImageUrls);

export default router;
