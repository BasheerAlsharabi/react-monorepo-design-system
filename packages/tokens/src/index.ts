import { formatCssCustomProperties, toCssVariablesMap } from "./css.js";
import {
  borderWidth,
  breakpoints,
  motion,
  primitiveColors,
  radii,
  shadows,
  spacing,
  typography,
  zIndex,
} from "./primitives.js";
import { semanticColors } from "./semantic.js";

export {
  borderWidth,
  breakpoints,
  motion,
  primitiveColors,
  radii,
  semanticColors,
  shadows,
  spacing,
  typography,
  zIndex,
};
export { flattenTokens, formatCssCustomProperties, toCssVariablesMap } from "./css.js";
export type { TokenTree } from "./css.js";
export type { SemanticColorTokens } from "./semantic.js";

export const tokens = {
  color: semanticColors,
  palette: primitiveColors,
  space: spacing,
  font: typography,
  radius: radii,
  borderWidth,
  shadow: shadows,
  zIndex,
  breakpoint: breakpoints,
  motion,
} as const;

export type DesignTokens = typeof tokens;

export function toCssCustomProperties(prefix = "rds", selector = ":root"): string {
  const variables = toCssVariablesMap(
    {
      palette: primitiveColors,
      color: semanticColors,
      space: spacing,
      font: typography,
      radius: radii,
      borderWidth,
      shadow: shadows,
      zIndex,
      breakpoint: breakpoints,
      motion,
    },
    prefix,
  );

  return formatCssCustomProperties(variables, selector);
}
