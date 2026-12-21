import { primitiveColors, semanticColors, toCssVariablesMap } from "@rds/tokens";
import type { CreateThemeOptions, ThemeDefinition } from "./contract.js";

export const lightTheme: ThemeDefinition = {
  name: "light",
  mode: "light",
  colors: semanticColors,
};

export const darkTheme: ThemeDefinition = {
  name: "dark",
  mode: "dark",
  colors: {
    surface: {
      canvas: primitiveColors.neutral[950],
      default: primitiveColors.neutral[900],
      subtle: primitiveColors.neutral[800],
      elevated: primitiveColors.neutral[800],
    },
    text: {
      primary: primitiveColors.neutral[50],
      secondary: primitiveColors.neutral[300],
      muted: primitiveColors.neutral[400],
      inverse: primitiveColors.neutral[950],
    },
    border: {
      subtle: primitiveColors.neutral[800],
      default: primitiveColors.neutral[700],
      strong: primitiveColors.neutral[600],
    },
    action: {
      primary: primitiveColors.blue[500],
      primaryHover: primitiveColors.blue[400],
      primaryText: primitiveColors.neutral[950],
      focusRing: primitiveColors.blue[400],
    },
    status: {
      success: primitiveColors.green[500],
      successSubtle: primitiveColors.neutral[800],
      warning: primitiveColors.amber[500],
      warningSubtle: primitiveColors.neutral[800],
      danger: primitiveColors.red[500],
      dangerSubtle: primitiveColors.neutral[800],
      info: primitiveColors.blue[400],
      infoSubtle: primitiveColors.neutral[800],
    },
  },
};

export function createTheme(options: CreateThemeOptions): ThemeDefinition {
  const base = options.extends ?? lightTheme;
  const overrides = options.colors;

  return {
    name: options.name,
    mode: options.mode ?? base.mode,
    colors: {
      surface: { ...base.colors.surface, ...overrides?.surface },
      text: { ...base.colors.text, ...overrides?.text },
      border: { ...base.colors.border, ...overrides?.border },
      action: { ...base.colors.action, ...overrides?.action },
      status: { ...base.colors.status, ...overrides?.status },
    },
  };
}

export function themeToCssVariables(
  theme: ThemeDefinition,
  prefix = "rds",
): Record<string, string> {
  return toCssVariablesMap({ color: theme.colors }, prefix);
}

export function themeToCss(
  theme: ThemeDefinition,
  options: { selector?: string; prefix?: string } = {},
): string {
  const prefix = options.prefix ?? "rds";
  const selector =
    options.selector ?? `:root[data-theme="${theme.name}"],\n[data-theme="${theme.name}"]`;
  const variables = themeToCssVariables(theme, prefix);
  const declarations = [
    `  color-scheme: ${theme.mode};`,
    ...Object.entries(variables).map(([name, value]) => `  ${name}: ${value};`),
  ].join("\n");

  return `${selector} {\n${declarations}\n}\n`;
}
