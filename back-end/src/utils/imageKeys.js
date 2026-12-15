export function removeExtension(value = "") {
  return value.replace(/\.[a-z0-9]+$/i, "");
}

export function removeCloudinarySuffix(value = "") {
  return value.replace(/[_-][a-z0-9]{5,}$/i, "");
}

export function getFileNameFromPathOrUrl(value = "") {
  if (!value) return "";

  try {
    const cleanValue = value.split("?")[0];
    const parts = cleanValue.split("/");
    const lastPart = parts[parts.length - 1] || "";
    return removeExtension(lastPart);
  } catch {
    return "";
  }
}

export function getBaseNameFromPublicId(publicId = "") {
  const parts = publicId.split("/");
  const lastPart = parts[parts.length - 1] || "";
  return removeExtension(lastPart);
}

export function normalizeImageKey(value = "") {
  return value
    .toString()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[_-][a-z0-9]{5,}$/i, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();
}

export function getExpectedKeyFromProduct(product) {
  if (product.imageUrl) {
    const fileName = getFileNameFromPathOrUrl(product.imageUrl);
    const key = normalizeImageKey(fileName);

    if (key) return key;
  }

  if (product.src) {
    const fileName = getFileNameFromPathOrUrl(product.src);
    const key = normalizeImageKey(fileName);

    if (key) return key;
  }

  if (product.alt) {
    const key = normalizeImageKey(product.alt);

    if (key) return key;
  }

  return "";
}

export function getCloudinaryKey(cloudinaryImage) {
  const baseName = getBaseNameFromPublicId(cloudinaryImage.public_id);
  const withoutSuffix = removeCloudinarySuffix(baseName);

  return normalizeImageKey(withoutSuffix);
}
