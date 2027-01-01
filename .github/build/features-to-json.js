#!/usr/bin/env node
/**
 * Builds data/feature_data.json from two published Google Sheets CSV exports:
 *   1. Published Features (gid=1153419764) — primary/authoritative catalog
 *      rows (theme, ordering, category, function, feature, tiers, docs URL).
 *   2. Features & Permissions (gid=829069645) — secondary export used to
 *      enrich primary rows with `tech` and append distinct rows missing from
 *      the primary export (including undocumented rows).
 *
 * Merge precedence: primary entries keep their own fields and gain `tech`
 * from unambiguous secondary matches; secondary entries are appended unless
 * their full (category, function, feature, exact docs URL) key already exists.
 *
 * Tier reconciliation: when any comparisonTiers flag (`x`) is present, those
 * flags are authoritative and `subscriptionTier` is derived canonically from
 * them (e.g., "Free|TeamDesigner|TeamOperator|Enterprise"). Otherwise,
 * `subscriptionTier` shorthand is expanded via TIER_IMPLICATIONS and
 * re-encoded canonically.
 *
 * Tests: node --test .github/build/features-to-json.test.js
 */
const fs = require("fs").promises;
const path = require("path");

const TIER_KEYS = ["free", "teamDesigner", "teamOperator", "enterprise"];

const TIER_CANONICAL_NAME = {
  free: "Free",
  teamDesigner: "TeamDesigner",
  teamOperator: "TeamOperator",
  enterprise: "Enterprise",
};

const TIER_IMPLICATIONS = {
  free: { free: true, teamDesigner: true, teamOperator: true, enterprise: true },
  teamDesigner: { free: false, teamDesigner: true, teamOperator: false, enterprise: true },
  teamOperator: { free: false, teamDesigner: false, teamOperator: true, enterprise: true },
  enterprise: { free: false, teamDesigner: false, teamOperator: false, enterprise: true },
};

/**
 * Parse RFC-4180 CSV text into a 2D array of trimmed/raw cell strings,
 * preserving quoted embedded newlines such as "Category\nOrder".
 */
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const input = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (input[i + 1] === "\n") {
        i++;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (inQuotes) {
    throw new Error("Unclosed quoted field in CSV input");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function normalizeHeader(value) {
  return (value || "").replace(/\s+/g, " ").trim().toLowerCase();
}

function cleanText(value) {
  return (value || "").trim();
}

function normalizeDocsUrl(rawValue) {
  const text = cleanText(rawValue);
  if (!text) return "";
  const match = text.match(/https?:\/\/\S+/i);
  if (!match) return "";
  return match[0].replace(/[),.;]+$/, "");
}

function normalizeExactUrlKey(url) {
  return cleanText(url).replace(/\/+$/, "").toLowerCase();
}

function normalizeUrlKey(url) {
  return cleanText(url).split("#")[0].replace(/\/+$/, "").toLowerCase();
}

function parseBooleanFlag(value) {
  return cleanText(value).toLowerCase() === "x";
}

function parseSubscriptionTokens(rawTier) {
  const tokens = cleanText(rawTier)
    .split(/[|,]/)
    .map(part => part.trim())
    .filter(Boolean);

  const resolved = new Set();
  for (const token of tokens) {
    const lower = token.toLowerCase().replace(/\s+/g, "");
    if (lower === "free" || lower === "open") {
      resolved.add("free");
    } else if (lower === "teamdesigner") {
      resolved.add("teamDesigner");
    } else if (lower === "teamoperator") {
      resolved.add("teamOperator");
    } else if (lower === "team") {
      resolved.add("teamDesigner");
      resolved.add("teamOperator");
    } else if (lower === "enterprise") {
      resolved.add("enterprise");
    }
  }
  return [...resolved];
}

function deriveSubscriptionTier(flags) {
  return TIER_KEYS.filter(key => flags[key])
    .map(key => TIER_CANONICAL_NAME[key])
    .join("|");
}

function reconcileTiers(rawTier, rawFlags, { expandTierImplications = false } = {}) {
  const hasExplicitFlag = TIER_KEYS.some(key => Boolean(rawFlags[key]));
  if (hasExplicitFlag) {
    const comparisonTiers = {
      free: Boolean(rawFlags.free),
      teamDesigner: Boolean(rawFlags.teamDesigner),
      teamOperator: Boolean(rawFlags.teamOperator),
      enterprise: Boolean(rawFlags.enterprise),
    };
    return {
      subscriptionTier: deriveSubscriptionTier(comparisonTiers),
      comparisonTiers,
    };
  }

  const parsedTokens = parseSubscriptionTokens(rawTier);
  if (parsedTokens.length === 0) {
    return {
      subscriptionTier: "",
      comparisonTiers: {
        free: false,
        teamDesigner: false,
        teamOperator: false,
        enterprise: false,
      },
    };
  }

  const comparisonTiers = {
    free: false,
    teamDesigner: false,
    teamOperator: false,
    enterprise: false,
  };
  for (const token of parsedTokens) {
    if (expandTierImplications) {
      const implied = TIER_IMPLICATIONS[token];
      for (const key of TIER_KEYS) {
        if (implied[key]) {
          comparisonTiers[key] = true;
        }
      }
    } else {
      comparisonTiers[token] = true;
    }
  }

  return {
    subscriptionTier: deriveSubscriptionTier(comparisonTiers),
    comparisonTiers,
  };
}

function findColumnIndex(normalizedHeaders, candidates) {
  for (const candidate of candidates) {
    const exact = normalizedHeaders.indexOf(candidate);
    if (exact !== -1) return exact;
  }
  for (const candidate of candidates) {
    const prefix = normalizedHeaders.findIndex(h => h.startsWith(candidate));
    if (prefix !== -1) return prefix;
  }
  return -1;
}

function buildColumnMap(headerRow) {
  const norm = headerRow.map(normalizeHeader);
  return {
    theme: findColumnIndex(norm, ["theme", "theme (also: keychain name)"]),
    categoryOrder: findColumnIndex(norm, ["category order"]),
    category: findColumnIndex(norm, ["category"]),
    functionOrder: findColumnIndex(norm, ["function order"]),
    function: findColumnIndex(norm, ["function"]),
    feature: findColumnIndex(norm, ["feature"]),
    subscriptionTier: findColumnIndex(norm, ["subscription tier"]),
    free: findColumnIndex(norm, ["free", "free comparison tier"]),
    teamDesigner: findColumnIndex(norm, ["team designer", "teamdesigner comparison tier"]),
    teamOperator: findColumnIndex(norm, ["team operator", "teamoperator comparison tier"]),
    enterprise: findColumnIndex(norm, ["enterprise", "enterprise comparison tier"]),
    tech: findColumnIndex(norm, ["tech"]),
    docs: findColumnIndex(norm, ["docs", "documented?"]),
  };
}

function findHeaderRowIndex(rows, requiredHeaders = ["category", "function", "feature"]) {
  const required = requiredHeaders.map(normalizeHeader);
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const norm = rows[i].map(normalizeHeader);
    if (required.every(header => norm.includes(header))) {
      return i;
    }
  }
  return -1;
}

/**
 * Parse CSV text and verify that a header row within the first 10 rows
 * contains every required normalized header name (exact match, not substring).
 * Throws on unclosed quotes, non-CSV/HTML payloads, or missing headers.
 */
function validateCsvHeaders(csvText, requiredHeaders = ["category", "function", "feature"]) {
  const rows = parseCSV(csvText);
  const headerIdx = findHeaderRowIndex(rows, requiredHeaders);
  if (headerIdx === -1) {
    throw new Error(`Could not locate header row with columns: ${requiredHeaders.join(", ")}`);
  }
  return { rows, headerIdx };
}

/**
 * Parse CSV text, verify that a header row within the first 10 rows
 * contains every required normalized header name (exact match, not substring),
 * and ensure at least one non-empty feature row exists after the header.
 */
function validateExportCsv(csvText, requiredHeaders = ["category", "function", "feature"], label = "CSV") {
  const { rows, headerIdx } = validateCsvHeaders(csvText, requiredHeaders);
  const featureRows = parseFeatureRows(csvText);
  if (featureRows.length === 0) {
    throw new Error(`${label} contained no feature rows`);
  }
  return { rows, headerIdx, featureRows };
}

function parseFeatureRows(csvText) {
  const rows = parseCSV(csvText);
  const headerIdx = findHeaderRowIndex(rows);
  if (headerIdx === -1) {
    throw new Error("Could not locate header row with Category, Function, and Feature columns");
  }

  const cols = buildColumnMap(rows[headerIdx]);
  const cell = (row, idx) => (idx >= 0 && idx < row.length ? cleanText(row[idx]) : "");
  const entries = [];

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    const fn = cell(row, cols.function);
    const feature = cell(row, cols.feature);
    if (!fn && !feature) continue;

    const { subscriptionTier, comparisonTiers } = reconcileTiers(
      cell(row, cols.subscriptionTier),
      {
        free: parseBooleanFlag(cell(row, cols.free)),
        teamDesigner: parseBooleanFlag(cell(row, cols.teamDesigner)),
        teamOperator: parseBooleanFlag(cell(row, cols.teamOperator)),
        enterprise: parseBooleanFlag(cell(row, cols.enterprise)),
      },
      { expandTierImplications: true }
    );

    entries.push({
      theme: cell(row, cols.theme),
      categoryOrder: cell(row, cols.categoryOrder),
      category: cell(row, cols.category),
      functionOrder: cell(row, cols.functionOrder),
      function: fn,
      feature,
      tech: cell(row, cols.tech),
      subscriptionTier,
      comparisonTiers,
      docs: normalizeDocsUrl(cell(row, cols.docs)),
    });
  }

  return entries;
}

function addLookup(map, key, tech) {
  if (!key || !tech) return;
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(tech);
}

function pickUniqueTech(set) {
  if (!set || set.size !== 1) return "";
  return [...set][0];
}

function inferFallbackTech(entry) {
  if (entry.category.toLowerCase() === "kanvas") {
    return "Kanvas";
  }
  if (/^https?:\/\/docs\.layer5\.io\/kanvas(?:\/|#|$)/i.test(cleanText(entry.docs))) {
    return "Kanvas";
  }
  return "";
}

function buildFeatureKey(entry) {
  return `${entry.category.toLowerCase()}||${entry.function.toLowerCase()}||${entry.feature.toLowerCase()}||${cleanText(entry.docs)}`;
}

function mergeFeatureEntries(primaryEntries, secondaryEntries) {
  const hasSecondary = Array.isArray(secondaryEntries) && secondaryEntries.length > 0;
  const techByCatFn = new Map();
  const techByFn = new Map();
  const techByExactDocs = new Map();
  const techByDocs = new Map();

  if (hasSecondary) {
    for (const item of secondaryEntries) {
      const catFnKey = `${item.category.toLowerCase()}||${item.function.toLowerCase()}`;
      const fnKey = item.function.toLowerCase();
      const exactDocsKey = normalizeExactUrlKey(item.docs);
      const docsKey = normalizeUrlKey(item.docs);
      addLookup(techByCatFn, catFnKey, item.tech);
      addLookup(techByFn, fnKey, item.tech);
      addLookup(techByExactDocs, exactDocsKey, item.tech);
      addLookup(techByDocs, docsKey, item.tech);
    }
  }

  const seenKeys = new Set();
  const merged = primaryEntries.map(item => {
    const catFnKey = `${item.category.toLowerCase()}||${item.function.toLowerCase()}`;
    const fnKey = item.function.toLowerCase();
    const exactDocsKey = normalizeExactUrlKey(item.docs);
    const docsKey = normalizeUrlKey(item.docs);
    seenKeys.add(buildFeatureKey(item));

    const tech =
      item.tech ||
      pickUniqueTech(techByCatFn.get(catFnKey)) ||
      pickUniqueTech(techByExactDocs.get(exactDocsKey)) ||
      pickUniqueTech(techByFn.get(fnKey)) ||
      pickUniqueTech(techByDocs.get(docsKey)) ||
      inferFallbackTech(item);

    return {
      theme: item.theme,
      categoryOrder: item.categoryOrder,
      category: item.category,
      functionOrder: item.functionOrder,
      function: item.function,
      feature: item.feature,
      tech,
      subscriptionTier: item.subscriptionTier,
      comparisonTiers: item.comparisonTiers,
      docs: item.docs,
    };
  });

  if (!hasSecondary) {
    return merged;
  }

  for (const item of secondaryEntries) {
    const key = buildFeatureKey(item);
    if (seenKeys.has(key)) {
      continue;
    }
    seenKeys.add(key);
    const tech = item.tech || inferFallbackTech(item);
    merged.push(tech === item.tech ? item : { ...item, tech });
  }

  return merged;
}

async function generateFeatureData({
  csvFilePath = ".github/build/spreadsheet.csv",
  featuresFile = "data/feature_data.json",
  permissionsCsvPathArg,
} = {}) {
  const defaultPermissionsPath = ".github/build/features-permissions.csv";

  const primaryCsvText = await fs.readFile(csvFilePath, "utf8");
  const primaryEntries = parseFeatureRows(primaryCsvText);
  if (primaryEntries.length === 0) {
    throw new Error(`Primary features CSV contained no feature rows: ${csvFilePath}`);
  }

  let secondaryEntries = [];
  const permissionsCsvPath =
    permissionsCsvPathArg ||
    (await fs
      .access(defaultPermissionsPath)
      .then(() => defaultPermissionsPath)
      .catch(() => null));

  if (permissionsCsvPath) {
    console.log("Reading tech & permissions features from: " + permissionsCsvPath);
    const secondaryCsvText = await fs.readFile(permissionsCsvPath, "utf8");
    secondaryEntries = parseFeatureRows(secondaryCsvText);
    if (secondaryEntries.length === 0) {
      throw new Error(`Permissions CSV contained no feature rows: ${permissionsCsvPath}`);
    }
  }

  const mergedData = mergeFeatureEntries(primaryEntries, secondaryEntries);

  await fs.mkdir(path.dirname(featuresFile), { recursive: true });
  await fs.writeFile(featuresFile, JSON.stringify(mergedData, null, 2) + "\n");
  console.log(`Successfully wrote ${mergedData.length} features to ${featuresFile}`);
  return mergedData;
}

async function processCSV() {
  try {
    const csvFilePath = process.argv[2] || ".github/build/spreadsheet.csv";
    const featuresFile = process.argv[3] || "data/feature_data.json";
    const permissionsCsvPathArg = process.argv[4];

    if (process.argv[2]) {
      console.log("Reading features from: " + csvFilePath);
    }
    if (process.argv[3]) {
      console.log("Outputting JSON to: " + featuresFile);
    }

    await generateFeatureData({ csvFilePath, featuresFile, permissionsCsvPathArg });
  } catch (error) {
    console.error("Error processing CSV:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  processCSV();
}

module.exports = {
  parseCSV,
  parseFeatureRows,
  mergeFeatureEntries,
  reconcileTiers,
  normalizeDocsUrl,
  validateCsvHeaders,
  validateExportCsv,
  generateFeatureData,
  processCSV,
};
