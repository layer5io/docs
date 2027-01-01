const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const {
  parseCSV,
  parseFeatureRows,
  mergeFeatureEntries,
  reconcileTiers,
  normalizeDocsUrl,
  validateCsvHeaders,
  validateExportCsv,
  generateFeatureData,
} = require("./features-to-json");

test("parseCSV handles quoted embedded newlines and commas", () => {
  const csv = [
    'Title,"ignore,me"',
    'Theme,"Category\nOrder",Category,Function,Feature',
    'Collaboration,1,Design,"Create, Edit","Edit designs on canvas"',
  ].join("\n");

  const rows = parseCSV(csv);
  assert.equal(rows.length, 3);
  assert.equal(rows[1][1], "Category\nOrder");
  assert.equal(rows[2][3], "Create, Edit");
});

test("reconcileTiers encodes and decodes tier flags bijectively", () => {
  const allFour = reconcileTiers("", {
    free: true,
    teamDesigner: true,
    teamOperator: true,
    enterprise: true,
  });
  assert.equal(allFour.subscriptionTier, "Free|TeamDesigner|TeamOperator|Enterprise");
  assert.deepEqual(reconcileTiers(allFour.subscriptionTier, {}), allFour);

  const freeOnly = reconcileTiers("", {
    free: true,
    teamDesigner: false,
    teamOperator: false,
    enterprise: false,
  });
  assert.equal(freeOnly.subscriptionTier, "Free");
  assert.deepEqual(reconcileTiers(freeOnly.subscriptionTier, {}), freeOnly);
});

test("reconcileTiers expands minimum-plan shorthand when requested", () => {
  const designer = reconcileTiers("TeamDesigner", {}, { expandTierImplications: true });
  assert.equal(designer.subscriptionTier, "TeamDesigner|Enterprise");
  assert.deepEqual(designer.comparisonTiers, {
    free: false,
    teamDesigner: true,
    teamOperator: false,
    enterprise: true,
  });
  assert.deepEqual(reconcileTiers(designer.subscriptionTier, {}), designer);

  const team = reconcileTiers("Team", {}, { expandTierImplications: true });
  assert.equal(team.subscriptionTier, "TeamDesigner|TeamOperator|Enterprise");
  assert.deepEqual(team.comparisonTiers, {
    free: false,
    teamDesigner: true,
    teamOperator: true,
    enterprise: true,
  });
  assert.deepEqual(reconcileTiers(team.subscriptionTier, {}), team);
});

test("reconcileTiers resolves conflicts between subscriptionTier and comparisonTiers", () => {
  const res = reconcileTiers("Enterprise", {
    free: false,
    teamDesigner: false,
    teamOperator: true,
    enterprise: true,
  });
  assert.equal(res.subscriptionTier, "TeamOperator|Enterprise");
  assert.deepEqual(res.comparisonTiers, {
    free: false,
    teamDesigner: false,
    teamOperator: true,
    enterprise: true,
  });
});

test("normalizeDocsUrl handles empty, MISSING, and NEEDS IMPROVEMENT prefixes", () => {
  assert.equal(normalizeDocsUrl(""), "");
  assert.equal(normalizeDocsUrl("MISSING"), "");
  assert.equal(
    normalizeDocsUrl("NEEDS IMPROVEMENT - https://docs.layer5.io/cloud/identity/teams/"),
    "https://docs.layer5.io/cloud/identity/teams/"
  );
});

test("parseFeatureRows and mergeFeatureEntries preserve undocumented rows, exact Docs tech precedence, and distinct secondary features", () => {
  const primaryCsv = [
    "This sheet is for purposes of classifying features,,,,,,,",
    'Theme,"Category\nOrder",Category,"Function\nOrder",Function,Feature,Subscription Tier,Free,Team Designer,Team Operator,Enterprise,Exclude,Docs',
    ',0,Designs,2,Export,Export designs,,x,x,x,x,,https://docs.layer5.io/kanvas/designer/export-designs/',
    ",1,Kanvas,3,Layers,Manage layers,,x,x,x,x,,",
  ].join("\n");

  const permissionsCsv = [
    ",Entitlement,,,,,Authorization",
    "Theme (also: Keychain Name),Category,Function,Feature,Primary Persona,Source,Subscription Tier,Free Comparison Tier,TeamDesigner Comparison Tier,TeamOperator Comparison Tier,Enterprise Comparison Tier,Tech,Released in Version,Pricing page?,Video?,Documented?",
    "Views,Views,Export,Export views,Operator,Closed,,,x,,x,Server,,,,https://docs.layer5.io/kanvas/operator/views/",
    "Designs,Catalog,Export,Export YAML,Designer,Closed,,,x,,x,Kanvas,,,,https://docs.layer5.io/kanvas/designer/export-designs/#yaml",
    "Designs,Catalog,Export,Export OCI,Designer,Closed,,,x,,x,Kanvas,,,,https://docs.layer5.io/kanvas/designer/export-designs/#oci",
    "Designs,Catalog,Export,Export designs,Designer,Closed,Free,x,x,x,x,Kanvas,,,,https://docs.layer5.io/kanvas/designer/export-designs/",
    "GitOps,Review,Snapshots,GitOps snapshots,Developer,Closed,Enterprise,,,,,Kanvas,,,,",
    "Kanvas,Components,Lock components,Lock canvas components,Designer,Closed,,,x,,x,Kanvas,,,,",
  ].join("\n");

  const primary = parseFeatureRows(primaryCsv);
  const secondary = parseFeatureRows(permissionsCsv);
  const merged = mergeFeatureEntries(primary, secondary);

  assert.equal(merged[0].function, "Export");
  assert.equal(merged[0].tech, "Kanvas");
  assert.equal(merged[0].subscriptionTier, "Free|TeamDesigner|TeamOperator|Enterprise");
  assert.equal(merged[1].function, "Layers");
  assert.equal(merged[1].tech, "Kanvas");
  assert.equal(merged[1].docs, "");

  const secondaryExports = merged.filter(x => x.category === "Catalog" && x.function === "Export");
  assert.equal(secondaryExports.length, 3);
  assert.ok(secondaryExports.some(x => x.feature === "Export YAML"));
  assert.ok(secondaryExports.some(x => x.feature === "Export OCI"));
  assert.ok(merged.some(x => x.function === "Snapshots" && x.tech === "Kanvas"));
  assert.ok(merged.some(x => x.function === "Lock components" && x.subscriptionTier === "TeamDesigner|Enterprise"));
});

test("parseCSV rejects input ending inside an unclosed quoted field", () => {
  assert.throws(
    () => parseCSV('Category,Function,Feature\nDesigns,Export,"unclosed field\nmore text'),
    /Unclosed quoted field/
  );
  assert.throws(
    () => parseCSV('Category,Function,Feature\n"'),
    /Unclosed quoted field/
  );
});

test("mergeFeatureEntries keeps distinct secondary rows sharing category and function with primary", () => {
  const primaryCsv = [
    "Category,Function,Feature,Subscription Tier,Free,Team Designer,Team Operator,Enterprise,Docs",
    "Designs,Export,Export YAML,,x,x,x,x,https://docs.layer5.io/yaml/",
  ].join("\n");

  const permissionsCsv = [
    "Category,Function,Feature,Subscription Tier,Free Comparison Tier,TeamDesigner Comparison Tier,TeamOperator Comparison Tier,Enterprise Comparison Tier,Tech,Documented?",
    "Designs,Export,Export YAML,Free,x,x,x,x,Kanvas,https://docs.layer5.io/yaml/",
    "Designs,Export,Export OCI,TeamDesigner,,x,,x,Kanvas,https://docs.layer5.io/oci/",
  ].join("\n");

  const merged = mergeFeatureEntries(
    parseFeatureRows(primaryCsv),
    parseFeatureRows(permissionsCsv)
  );

  assert.equal(merged.length, 2);
  assert.equal(merged[0].feature, "Export YAML");
  assert.equal(merged[0].tech, "Kanvas");
  assert.equal(merged[1].feature, "Export OCI");
  assert.equal(merged[1].docs, "https://docs.layer5.io/oci/");
});

test("validateCsvHeaders accepts multiline headers and HTML text in cells while rejecting HTML pages and substring header matches", () => {
  const validCsv = [
    'Theme,"Category\nOrder",Category,Function,Feature,Subscription Tier,Tech',
    'UI,1,Designs,Export,"Render <html> preview",Free,Kanvas',
  ].join("\n");

  assert.doesNotThrow(() =>
    validateCsvHeaders(validCsv, ["category", "function", "feature", "subscription tier"])
  );
  assert.doesNotThrow(() =>
    validateCsvHeaders(validCsv, ["category", "function", "feature", "tech"])
  );

  const htmlWithLeadingBlankLine = "\n<!DOCTYPE html>\n<html><body><table><tr><th>Category</th><th>Function</th><th>Feature</th><th>Subscription Tier</th></tr></table></body></html>";
  assert.throws(
    () => validateCsvHeaders(htmlWithLeadingBlankLine, ["category", "function", "feature", "subscription tier"]),
    /Could not locate header row/
  );

  const techSubstringCsv = "Category,Function,Feature,Technology\nDesigns,Export,Export YAML,Kanvas";
  assert.throws(
    () => validateCsvHeaders(techSubstringCsv, ["category", "function", "feature", "tech"]),
    /Could not locate header row/
  );
});

test("validateExportCsv requires comparison-tier columns and non-empty feature rows", () => {
  const missingTiers = "Category,Function,Feature,Subscription Tier\nDesigns,Export,Export YAML,Free";
  assert.throws(
    () =>
      validateExportCsv(
        missingTiers,
        ["category", "function", "feature", "subscription tier", "free", "team designer", "team operator", "enterprise"],
        "Pricing CSV"
      ),
    /Could not locate header row/
  );

  const headerOnly = [
    "This sheet is for purposes of classifying features,,,,,,,",
    "Category,Function,Feature,Subscription Tier,Free,Team Designer,Team Operator,Enterprise",
    " , , , , , , , ",
  ].join("\n");
  assert.throws(
    () =>
      validateExportCsv(
        headerOnly,
        ["category", "function", "feature", "subscription tier", "free", "team designer", "team operator", "enterprise"],
        "Pricing CSV"
      ),
    /contained no feature rows/
  );
});

test("buildFeatureKey keeps case-sensitive docs path/fragment and infers Kanvas tech for documented Kanvas guides", () => {
  const primaryCsv = [
    "Category,Function,Feature,Subscription Tier,Free,Team Designer,Team Operator,Enterprise,Docs",
    "Configuration Management,Infrastructure as Design,Visual designer,Free,x,x,x,x,https://docs.layer5.io/kanvas/#what-is-kanvas",
    "Collaboration,Collaborative Infrastructure Design,Real-time collab,TeamDesigner,,x,,x,https://docs.layer5.io/kanvas/designer/sharing/",
    "CaseCheck,DocsCase,Same feature,Free,x,x,x,x,https://docs.layer5.io/kanvas/Page#YAML",
  ].join("\n");

  const permissionsCsv = [
    "Category,Function,Feature,Subscription Tier,Free Comparison Tier,TeamDesigner Comparison Tier,TeamOperator Comparison Tier,Enterprise Comparison Tier,Tech,Documented?",
    "CaseCheck,DocsCase,Same feature,Free,x,x,x,x,Kanvas,https://docs.layer5.io/kanvas/page#yaml",
  ].join("\n");

  const merged = mergeFeatureEntries(parseFeatureRows(primaryCsv), parseFeatureRows(permissionsCsv));
  assert.equal(merged[0].tech, "Kanvas");
  assert.equal(merged[1].tech, "Kanvas");
  assert.equal(merged.length, 4);
  assert.equal(merged[2].docs, "https://docs.layer5.io/kanvas/Page#YAML");
  assert.equal(merged[3].docs, "https://docs.layer5.io/kanvas/page#yaml");
});

test("generateFeatureData rejects an empty primary CSV without overwriting output", async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "features-to-json-"));
  const primaryPath = path.join(tmpDir, "primary.csv");
  const permissionsPath = path.join(tmpDir, "permissions.csv");
  const outPath = path.join(tmpDir, "feature_data.json");

  await fs.writeFile(primaryPath, "Category,Function,Feature,Subscription Tier\n");
  await fs.writeFile(permissionsPath, "Category,Function,Feature,Tech\nDesigns,Export,Export YAML,Kanvas\n");
  await fs.writeFile(outPath, '[{"keep":"existing"}]\n');

  await assert.rejects(
    () => generateFeatureData({ csvFilePath: primaryPath, featuresFile: outPath, permissionsCsvPathArg: permissionsPath }),
    /Primary features CSV contained no feature rows/
  );
  assert.equal(await fs.readFile(outPath, "utf8"), '[{"keep":"existing"}]\n');
  await fs.rm(tmpDir, { recursive: true, force: true });
});
