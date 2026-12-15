import {
  findMultipleCandidates,
  runImageMigration,
} from "../services/migration.service.js";

// =====================================================
// Check unresolved duplicates
// =====================================================

export async function getMultipleCandidates(req, res) {
  try {
    const autoResolveDuplicates =
      req.query.autoResolveDuplicates === "true";

    const result = await findMultipleCandidates({
      autoResolveDuplicates,
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

// =====================================================
// Migration
// =====================================================

export async function migrateImageUrls(req, res) {
  const dryRun = req.query.dryRun !== "false";
  const removeImageUrl = req.query.removeImageUrl !== "false";
  const force = req.query.force === "true";
  const autoResolveDuplicates =
    req.query.autoResolveDuplicates === "true";

  try {
    const result = await runImageMigration({
      dryRun,
      removeImageUrl,
      force,
      autoResolveDuplicates,
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}
