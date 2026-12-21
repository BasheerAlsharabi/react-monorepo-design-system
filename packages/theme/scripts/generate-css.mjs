import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { darkTheme, lightTheme, themeToCss } from "../dist/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "../dist");

const css = [
  themeToCss(lightTheme, {
    selector: ':root,\n:root[data-theme="light"],\n[data-theme="light"]',
  }),
  themeToCss(darkTheme, {
    selector: ':root[data-theme="dark"],\n[data-theme="dark"]',
  }),
].join("\n");

mkdirSync(distDir, { recursive: true });
writeFileSync(resolve(distDir, "themes.css"), css, "utf8");
