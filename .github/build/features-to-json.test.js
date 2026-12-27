const test = require("node:test");
const assert = require("node:assert/strict");
const {
  parseCSV,
  parseFeatureRows,
  mergeFeatureEntries,
  reconcileTiers,
  normalizeDocsUrl,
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

test("reconcileTiers aligns missing tier label with comparisonTiers flags", () => {
  const res = reconcileTiers("", {
    free: true,
    teamDesigner: true,
    teamOperator: true,
    enterprise: true,
  });
  assert.equal(res.subscriptionTier, "Free");
  assert.deepEqual(res.comparisonTiers, {
    free: true,
    teamDesigner: true,
    teamOperator: true,
    enterprise: true,
  });
});

test("reconcileTiers aligns missing comparisonTiers flags with subscriptionTier", () => {
  const designer = reconcileTiers("TeamDesigner", {});
  assert.equal(designer.subscriptionTier, "TeamDesigner");
  assert.deepEqual(designer.comparisonTiers, {
    free: false,
    teamDesigner: true,
    teamOperator: false,
    enterprise: true,
  });

  const team = reconcileTiers("Team", {});
  assert.equal(team.subscriptionTier, "TeamDesigner|TeamOperator");
  assert.deepEqual(team.comparisonTiers, {
    free: false,
    teamDesigner: true,
    teamOperator: true,
    enterprise: true,
  });
});

test("reconcileTiers resolves conflicts between subscriptionTier and comparisonTiers", () => {
  const res = reconcileTiers("Enterprise", {
    free: false,
    teamDesigner: false,
    teamOperator: true,
    enterprise: true,
  });
  assert.equal(res.subscriptionTier, "TeamOperator");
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

test("parseFeatureRows and mergeFeatureEntries preserve undocumented rows and tech column", () => {
  const primaryCsv = [
    "This sheet is for purposes of classifying features,,,,,,,",
    'Theme,"Category\nOrder",Category,"Function\nOrder",Function,Feature,Subscription Tier,Free,Team Designer,Team Operator,Enterprise,Exclude,Docs',
    ',0,Configuration Management,2,Export Designs,Export designs,,x,x,x,x,,https://docs.layer5.io/kanvas/designer/export-designs/',
    ",1,Kanvas,3,Layers,Manage layers,,x,x,x,x,,",
  ].join("\n");

  const permissionsCsv = [
    ",Entitlement,,,,,Authorization",
    "Theme (also: Keychain Name),Category,Function,Feature,Primary Persona,Source,Subscription Tier,Free Comparison Tier,TeamDesigner Comparison Tier,TeamOperator Comparison Tier,Enterprise Comparison Tier,Tech,Released in Version,Pricing page?,Video?,Documented?",
    "GitOps,Review,Snapshots,GitOps snapshots,Developer,Closed,Enterprise,,,,,Kanvas,,,,",
    "Kanvas,Components,Lock components,Lock canvas components,Designer,Closed,,,x,,x,Kanvas,,,,",
    "Configuration Management,Configuration Management,Export Designs,Export designs,,,Free,x,x,x,x,Kanvas,,,,https://docs.layer5.io/kanvas/designer/export-designs/",
  ].join("\n");

  const primary = parseFeatureRows(primaryCsv);
  const secondary = parseFeatureRows(permissionsCsv);
  const merged = mergeFeatureEntries(primary, secondary);

  assert.equal(merged.length, 4);
  assert.equal(merged[0].function, "Export Designs");
  assert.equal(merged[0].tech, "Kanvas");
  assert.equal(merged[0].subscriptionTier, "Free");
  assert.equal(merged[1].function, "Layers");
  assert.equal(merged[1].docs, "");
  assert.equal(merged[1].tech, "Kanvas");
  assert.equal(merged[2].function, "Snapshots");
  assert.equal(merged[2].tech, "Kanvas");
  assert.equal(merged[2].comparisonTiers.enterprise, true);
  assert.equal(merged[3].function, "Lock components");
  assert.equal(merged[3].subscriptionTier, "TeamDesigner");
});
