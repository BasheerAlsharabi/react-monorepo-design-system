import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "../dist");

mkdirSync(distDir, { recursive: true });
copyFileSync(resolve(__dirname, "../src/styles/ui.css"), resolve(distDir, "styles.css"));
