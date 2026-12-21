import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const packagesDir = resolve(rootDir, "packages");
const appsDir = resolve(rootDir, "apps");

const errors = [];

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"));
}

function collectFiles(dir, result = []) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      collectFiles(fullPath, result);
    } else {
      result.push(fullPath);
    }
  }
  return result;
}

function collectExportTargets(value, targets = []) {
  if (typeof value === "string") {
    targets.push(value);
  } else if (value && typeof value === "object") {
    for (const nested of Object.values(value)) {
      collectExportTargets(nested, targets);
    }
  }
  return targets;
}

function listWorkspaceManifests(baseDir) {
  if (!existsSync(baseDir)) {
    return [];
  }
  return readdirSync(baseDir)
    .map((name) => resolve(baseDir, name, "package.json"))
    .filter((pkgJsonPath) => existsSync(pkgJsonPath))
    .map((pkgJsonPath) => ({
      dir: resolve(pkgJsonPath, ".."),
      pkgJsonPath,
      pkg: readJson(pkgJsonPath),
    }));
}

const packageEntries = listWorkspaceManifests(packagesDir);
const appEntries = listWorkspaceManifests(appsDir);
const appNames = new Set(appEntries.map((entry) => entry.pkg.name));
const packageNames = new Set(packageEntries.map((entry) => entry.pkg.name));

// 1. Validate publishable metadata, exports, dist hygiene, and React externalization.
for (const { dir, pkg } of packageEntries) {
  const label = pkg.name ?? dir;

  if (!pkg.name || !pkg.version) {
    errors.push(`${label}: missing name or version.`);
  }
  if (pkg.private === true) {
    errors.push(`${label}: package in packages/ must not be marked private.`);
  }
  if (!Array.isArray(pkg.files) || !pkg.files.includes("dist")) {
    errors.push(`${label}: "files" must include "dist".`);
  }
  if (!pkg.exports || typeof pkg.exports !== "object") {
    errors.push(`${label}: missing "exports" map.`);
  }

  for (const field of ["main", "module", "types"]) {
    if (typeof pkg[field] === "string") {
      const targetPath = resolve(dir, pkg[field]);
      if (!existsSync(targetPath)) {
        errors.push(`${label}: "${field}" target does not exist (${pkg[field]}).`);
      }
    }
  }

  for (const target of collectExportTargets(pkg.exports)) {
    const targetPath = resolve(dir, target);
    if (!existsSync(targetPath)) {
      errors.push(`${label}: export target does not exist (${target}).`);
    }
  }

  const distDir = resolve(dir, "dist");
  if (!existsSync(distDir)) {
    errors.push(`${label}: dist/ directory is missing. Run "pnpm build" first.`);
    continue;
  }

  const distFiles = collectFiles(distDir);
  for (const file of distFiles) {
    const normalized = file.replaceAll("\\", "/");
    if (/\.(test|spec)\.(js|d\.ts|mjs|cjs)(\.map)?$/.test(normalized)) {
      errors.push(`${label}: test file leaked into dist/ (${normalized}).`);
    }
    if (/\/test\//.test(normalized) || /\.env(\.|$)/.test(normalized)) {
      errors.push(`${label}: unintended file leaked into dist/ (${normalized}).`);
    }
    if (normalized.endsWith(".js")) {
      const content = readFileSync(file, "utf8");
      if (content.includes("__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED")) {
        errors.push(`${label}: appears to bundle React internals inside ${normalized}.`);
      }
    }
  }

  const allRuntimeDeps = {
    ...pkg.dependencies,
    ...pkg.optionalDependencies,
  };
  for (const depName of Object.keys(allRuntimeDeps)) {
    if (appNames.has(depName)) {
      errors.push(`${label}: forbidden dependency on app "${depName}".`);
    }
    if (depName === "react" || depName === "react-dom") {
      errors.push(`${label}: "${depName}" should be in peerDependencies, not dependencies.`);
    }
  }
}

// 2. Detect circular dependencies across internal packages.
const graph = new Map();
for (const { pkg } of packageEntries) {
  const internalDeps = Object.keys({
    ...pkg.dependencies,
    ...pkg.peerDependencies,
    ...pkg.optionalDependencies,
  }).filter((depName) => packageNames.has(depName));
  graph.set(pkg.name, internalDeps);
}

const visiting = new Set();
const visited = new Set();

function dfs(node, trail) {
  if (visiting.has(node)) {
    errors.push(`Circular dependency detected: ${[...trail, node].join(" -> ")}`);
    return;
  }
  if (visited.has(node)) {
    return;
  }
  visiting.add(node);
  for (const next of graph.get(node) ?? []) {
    dfs(next, [...trail, node]);
  }
  visiting.delete(node);
  visited.add(node);
}

for (const name of packageNames) {
  dfs(name, []);
}

// 3. Smoke-test native Node ESM import of main entry points.
for (const { dir, pkg } of packageEntries) {
  const mainEntry = pkg.exports?.["."]?.import ?? pkg.main;
  if (typeof mainEntry !== "string") {
    continue;
  }
  const entryUrl = pathToFileURL(resolve(dir, mainEntry)).href;
  try {
    const mod = await import(entryUrl);
    if (Object.keys(mod).length === 0) {
      errors.push(`${pkg.name}: main ESM export has zero named exports.`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    errors.push(`${pkg.name}: failed native ESM import of ${mainEntry} (${message}).`);
  }
}

if (errors.length > 0) {
  console.error("Package distribution verification failed:\n");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Verified ${packageEntries.length} publishable packages (${packageEntries.map((p) => p.pkg.name).join(", ")}) — exports, dist hygiene, dependency graph, and ESM imports OK.`,
);
