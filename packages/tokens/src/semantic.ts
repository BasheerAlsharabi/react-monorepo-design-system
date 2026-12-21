import { primitiveColors } from "./primitives.js";

export type SemanticColorTokens = {
  surface: {
    canvas: string;
    default: string;
    subtle: string;
    elevated: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
  };
  border: {
    subtle: string;
    default: string;
    strong: string;
  };
  action: {
    primary: string;
    primaryHover: string;
    primaryText: string;
    focusRing: string;
  };
  status: {
    success: string;
    successSubtle: string;
    warning: string;
    warningSubtle: string;
    danger: string;
    dangerSubtle: string;
    info: string;
    infoSubtle: string;
  };
};

/**
 * Default semantic color mapping (light polarity).
 * Runtime theme overrides (dark, custom brands) live in `@rds/theme`.
 */
export const semanticColors: SemanticColorTokens = {
  surface: {
    canvas: primitiveColors.neutral[50],
    default: primitiveColors.white,
    subtle: primitiveColors.neutral[100],
    elevated: primitiveColors.white,
  },
  text: {
    primary: primitiveColors.neutral[900],
    secondary: primitiveColors.neutral[700],
    muted: primitiveColors.neutral[500],
    inverse: primitiveColors.white,
  },
  border: {
    subtle: primitiveColors.neutral[200],
    default: primitiveColors.neutral[300],
    strong: primitiveColors.neutral[400],
  },
  action: {
    primary: primitiveColors.blue[600],
    primaryHover: primitiveColors.blue[700],
    primaryText: primitiveColors.white,
    focusRing: primitiveColors.blue[500],
  },
  status: {
    success: primitiveColors.green[700],
    successSubtle: primitiveColors.green[50],
    warning: primitiveColors.amber[700],
    warningSubtle: primitiveColors.amber[50],
    danger: primitiveColors.red[700],
    dangerSubtle: primitiveColors.red[50],
    info: primitiveColors.blue[700],
    infoSubtle: primitiveColors.blue[50],
  },
};
