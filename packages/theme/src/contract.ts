import type { SemanticColorTokens } from "@rds/tokens";

export type ThemeMode = "light" | "dark";
export type ThemePreference = ThemeMode | "system";

export type ThemeDefinition = {
  name: string;
  mode: ThemeMode;
  colors: SemanticColorTokens;
};

export type ThemeColorOverrides = {
  [Section in keyof SemanticColorTokens]?: Partial<SemanticColorTokens[Section]>;
};

export type CreateThemeOptions = {
  name: string;
  mode?: ThemeMode;
  extends?: ThemeDefinition;
  colors?: ThemeColorOverrides;
};
