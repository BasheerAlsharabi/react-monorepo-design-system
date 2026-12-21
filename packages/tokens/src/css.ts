type TokenLeaf = string;
export type TokenTree = { [key: string]: TokenLeaf | TokenTree };

function toKebabCase(segment: string): string {
  return segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

export function flattenTokens(
  tree: TokenTree,
  prefix: string,
  result: Record<string, string> = {},
): Record<string, string> {
  for (const [key, value] of Object.entries(tree)) {
    const varName = `${prefix}-${toKebabCase(key)}`;
    if (typeof value === "string") {
      result[varName] = value;
    } else {
      flattenTokens(value, varName, result);
    }
  }
  return result;
}

export function toCssVariablesMap(
  groups: Record<string, TokenTree>,
  prefix = "rds",
): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [groupName, tree] of Object.entries(groups)) {
    flattenTokens(tree, `--${prefix}-${toKebabCase(groupName)}`, vars);
  }
  return vars;
}

export function formatCssCustomProperties(
  variables: Record<string, string>,
  selector = ":root",
): string {
  const declarations = Object.entries(variables)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");

  return `${selector} {\n${declarations}\n}\n`;
}
