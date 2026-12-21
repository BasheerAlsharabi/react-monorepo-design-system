import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { toCssCustomProperties, tokens } from "../dist/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "../dist");

mkdirSync(distDir, { recursive: true });
writeFileSync(resolve(distDir, "tokens.css"), toCssCustomProperties("rds", ":root"), "utf8");
writeFileSync(resolve(distDir, "tokens.json"), `${JSON.stringify(tokens, null, 2)}\n`, "utf8");
