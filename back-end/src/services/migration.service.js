import { admin, db } from "../config/firebase.js";

import { getAllCloudinaryImages } from "./cloudinary.service.js";

import {
  findBestCloudinaryMatch,
  buildCloudinaryImageData,
} from "../matcher/imageMatcher.js";

// =====================================================
// Check unresolved duplicates
// =====================================================

export async function findMultipleCandidates(options = {}) {
  const { autoResolveDuplicates = false } = options;

  const cloudinaryImages = await getAllCloudinaryImages();
  const productsSnapshot = await db.collection("products").get();

  const multiples = [];
  const autoResolved = [];

  for (const productDoc of productsSnapshot.docs) {
    const product = productDoc.data();

    if (product.image?.publicId) continue;

    const match = findBestCloudinaryMatch(
      productDoc.id,
      product,
      cloudinaryImages,
      { autoResolveDuplicates },
    );

    if (match.status === "multiple_exact_candidates") {
      multiples.push({
        productId: productDoc.id,
        expectedKey: match.expectedKey,
        oldImageUrl: product.imageUrl || null,
        name: product.name || null,
        alt: product.alt || null,
        candidates: match.candidates.map((img) => ({
          publicId: img.public_id,
          version: img.version,
          format: img.format,
          secureUrl: img.secure_url,
        })),
      });
    }

    if (
      match.status === "matched" &&
      match.mode === "auto_resolved_duplicate_by_product_id"
    ) {
      autoResolved.push({
        productId: productDoc.id,
        expectedKey: match.expectedKey,
        image: {
          publicId: match.image.public_id,
          version: match.image.version,
          format: match.image.format,
          secureUrl: match.image.secure_url,
        },
        candidates: match.candidates.map((img) => ({
          publicId: img.public_id,
          version: img.version,
          format: img.format,
          secureUrl: img.secure_url,
        })),
      });
    }
  }

  return {
    success: true,
    autoResolveDuplicates,
    totalMultiples: multiples.length,
    totalAutoResolved: autoResolved.length,
    multiples,
    autoResolved,
  };
}

// =====================================================
// Migration
// =====================================================

export async function runImageMigration(options = {}) {
  const {
    dryRun = true,
    removeImageUrl = true,
    force = false,
    autoResolveDuplicates = false,
  } = options;

  const cloudinaryImages = await getAllCloudinaryImages();
  const productsSnapshot = await db.collection("products").get();

  let matched = 0;
  let updated = 0;
  let multiple = 0;
  let notFound = 0;
  let skipped = 0;

  const report = [];

  let batch = db.batch();
  let batchCount = 0;

  for (const productDoc of productsSnapshot.docs) {
    const product = productDoc.data();
    const productDocId = productDoc.id;

    if (product.image?.publicId && !force) {
      skipped++;

      report.push({
        productId: productDocId,
        status: "skipped_already_has_image",
        publicId: product.image.publicId,
      });

      continue;
    }

    const match = findBestCloudinaryMatch(
      productDocId,
      product,
      cloudinaryImages,
      { autoResolveDuplicates },
    );

    if (match.status === "matched") {
      matched++;

      const imageData = buildCloudinaryImageData(match.image, product);

      const updateData = {
        image: imageData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      if (removeImageUrl) {
        updateData.imageUrl = admin.firestore.FieldValue.delete();
      }

      report.push({
        productId: productDocId,
        status: "matched",
        mode: match.mode,
        expectedKey: match.expectedKey,
        oldImageUrl: product.imageUrl || null,
        image: imageData,
      });

      if (!dryRun) {
        batch.update(productDoc.ref, updateData);
        batchCount++;
        updated++;

        if (batchCount >= 450) {
          await batch.commit();
          batch = db.batch();
          batchCount = 0;
        }
      }

      continue;
    }

    if (match.status === "multiple_exact_candidates") {
      multiple++;

      report.push({
        productId: productDocId,
        status: "multiple_exact_candidates",
        reason: match.reason,
        expectedKey: match.expectedKey,
        oldImageUrl: product.imageUrl || null,
        name: product.name || null,
        alt: product.alt || null,
        candidates: match.candidates.map((img) => ({
          publicId: img.public_id,
          version: img.version,
          format: img.format,
          secureUrl: img.secure_url,
        })),
      });

      continue;
    }

    if (match.status === "not_found") {
      notFound++;

      report.push({
        productId: productDocId,
        status: "not_found",
        reason: match.reason,
        expectedKey: match.expectedKey,
        oldImageUrl: product.imageUrl || null,
        name: product.name || null,
        alt: product.alt || null,
      });

      continue;
    }
  }

  if (!dryRun && batchCount > 0) {
    await batch.commit();
  }

  return {
    success: true,
    dryRun,
    removeImageUrl,
    force,
    autoResolveDuplicates,
    summary: {
      totalProducts: productsSnapshot.size,
      cloudinaryImages: cloudinaryImages.length,
      matched,
      updated: dryRun ? 0 : updated,
      skipped,
      multiple,
      notFound,
    },
    report,
  };
}
