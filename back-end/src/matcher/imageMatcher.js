import {
  getExpectedKeyFromProduct,
  getCloudinaryKey,
} from "../utils/imageKeys.js";

const imageManualMap = {};

export function buildCloudinaryImageData(cloudinaryImage, product) {
  return {
    publicId: cloudinaryImage.public_id,
    version: cloudinaryImage.version,
    format: cloudinaryImage.format,
    alt: product.alt || product.name || cloudinaryImage.public_id,
    width: cloudinaryImage.width || null,
    height: cloudinaryImage.height || null,
    bytes: cloudinaryImage.bytes || null,
  };
}

function findManualMapImage(productDocId, cloudinaryImages) {
  const manualPublicId = imageManualMap[productDocId];

  if (!manualPublicId) return null;

  return (
    cloudinaryImages.find((img) => img.public_id === manualPublicId) || null
  );
}

function autoResolveDuplicateByProductId(productDocId, candidates) {
  if (!candidates || candidates.length === 0) return null;

  const sortedCandidates = [...candidates].sort((a, b) => {
    return a.version - b.version;
  });

  if (productDocId.startsWith("HOM-")) {
    return sortedCandidates[sortedCandidates.length - 1];
  }

  if (productDocId.startsWith("MUJ-")) {
    return sortedCandidates[0];
  }

  return null;
}

export function findBestCloudinaryMatch(
  productDocId,
  product,
  cloudinaryImages,
  options = {},
) {
  const { autoResolveDuplicates = false } = options;

  const manualImage = findManualMapImage(productDocId, cloudinaryImages);

  if (manualImage) {
    return {
      status: "matched",
      mode: "manual_map",
      image: manualImage,
      candidates: [manualImage],
      expectedKey: getExpectedKeyFromProduct(product),
    };
  }

  const expectedKey = getExpectedKeyFromProduct(product);

  if (!expectedKey) {
    return {
      status: "not_found",
      reason: "no_expected_key",
      image: null,
      candidates: [],
      expectedKey,
    };
  }

  const exactCandidates = cloudinaryImages.filter((img) => {
    const cloudinaryKey = getCloudinaryKey(img);
    return cloudinaryKey === expectedKey;
  });

  if (exactCandidates.length === 1) {
    return {
      status: "matched",
      mode: "exact_base_name",
      image: exactCandidates[0],
      candidates: exactCandidates,
      expectedKey,
    };
  }

  if (exactCandidates.length > 1) {
    if (autoResolveDuplicates) {
      const resolvedImage = autoResolveDuplicateByProductId(
        productDocId,
        exactCandidates,
      );

      if (resolvedImage) {
        return {
          status: "matched",
          mode: "auto_resolved_duplicate_by_product_id",
          image: resolvedImage,
          candidates: exactCandidates,
          expectedKey,
        };
      }
    }

    return {
      status: "multiple_exact_candidates",
      reason: "same_base_name_more_than_once",
      image: null,
      candidates: exactCandidates,
      expectedKey,
    };
  }

  return {
    status: "not_found",
    reason: "no_exact_match",
    image: null,
    candidates: [],
    expectedKey,
  };
}
