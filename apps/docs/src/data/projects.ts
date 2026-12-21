export type ProjectCategory = "Application" | "Design System" | "Utility";
export type ProjectStatus = "stable" | "beta" | "planned";

export type ProjectEntry = {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  internalRoute: string;
  externalHref?: string;
  importExample: string;
  packageName?: string;
};

function readEnvUrl(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

const playgroundUrl = readEnvUrl(import.meta.env.VITE_PLAYGROUND_URL);
const exampleAppUrl = readEnvUrl(import.meta.env.VITE_EXAMPLE_APP_URL);

/**
 * Single source of truth for apps and publishable packages in the monorepo.
 * External deployment URLs come strictly from environment variables (never hardcoded localhost).
 */
export const projects: ProjectEntry[] = [
  {
    id: "docs",
    name: "Design System Docs",
    description:
      "Documentation website covering architecture, live token swatches, theming, and all 16 @rds/ui component APIs.",
    category: "Application",
    status: "stable",
    tags: ["docs", "tokens", "api", "accessibility"],
    internalRoute: "/docs",
    packageName: "@rds/docs",
    importExample: "pnpm --filter @rds/docs dev",
  },
  {
    id: "playground",
    name: "Component Playground",
    description:
      "Interactive prop sandbox for previewing all 16 @rds/ui components with live JSX snippets and theme switching.",
    category: "Application",
    status: "stable",
    tags: ["playground", "interactive", "jsx", "themes"],
    internalRoute: "/playground",
    externalHref: playgroundUrl,
    packageName: "@rds/playground",
    importExample: "pnpm --filter @rds/playground dev",
  },
  {
    id: "example-app",
    name: "Example Consumer App",
    description:
      "Reference consumer application verifying public dist/ exports and featuring the TanStack Table registry dashboard.",
    category: "Application",
    status: "stable",
    tags: ["dashboard", "consumer", "tanstack-table", "exports"],
    internalRoute: "/projects/example-app",
    externalHref: exampleAppUrl,
    packageName: "@rds/example-app",
    importExample: "pnpm --filter @rds/example-app dev",
  },
  {
    id: "tokens",
    name: "@rds/tokens",
    description:
      "Framework-agnostic primitive and semantic design tokens exported as TypeScript definitions, CSS variables, and JSON.",
    category: "Design System",
    status: "stable",
    tags: ["tokens", "css-variables", "json", "typescript"],
    internalRoute: "/docs?section=tokens",
    packageName: "@rds/tokens",
    importExample:
      'import "@rds/tokens/tokens.css";\nimport { spacing, semanticColors } from "@rds/tokens";',
  },
  {
    id: "theme",
    name: "@rds/theme",
    description:
      "Theme contract, built-in light/dark palettes, custom theme builder, SSR-safe runtime switching, and optional React provider.",
    category: "Design System",
    status: "stable",
    tags: ["theme", "dark-mode", "react", "css-variables"],
    internalRoute: "/docs?section=theming",
    packageName: "@rds/theme",
    importExample:
      'import "@rds/theme/themes.css";\nimport { ThemeProvider, useTheme } from "@rds/theme/react";',
  },
  {
    id: "ui",
    name: "@rds/ui",
    description:
      "16 accessible React components built with semantic HTML, ARIA patterns, keyboard navigation, and token-driven CSS.",
    category: "Design System",
    status: "stable",
    tags: ["react", "components", "a11y", "ui"],
    internalRoute: "/docs?section=components",
    packageName: "@rds/ui",
    importExample:
      'import "@rds/ui/styles.css";\nimport { Button, Card, Dialog, Input } from "@rds/ui";',
  },
  {
    id: "icons",
    name: "@rds/icons",
    description:
      "11 minimal MIT SVG icons plus a createIcon helper enforcing decorative aria-hidden or labeled img semantics.",
    category: "Design System",
    status: "stable",
    tags: ["icons", "svg", "a11y", "react"],
    internalRoute: "/docs?section=icons-hooks",
    packageName: "@rds/icons",
    importExample: 'import { SearchIcon, SunIcon, MoonIcon } from "@rds/icons";',
  },
  {
    id: "hooks",
    name: "@rds/hooks",
    description:
      "Reusable React hooks (useControllableState, useDisclosure, useMediaQuery) with SSR guards and listener cleanup.",
    category: "Utility",
    status: "stable",
    tags: ["hooks", "react", "ssr", "state"],
    internalRoute: "/docs?section=icons-hooks",
    packageName: "@rds/hooks",
    importExample:
      'import { useControllableState, useDisclosure, useMediaQuery } from "@rds/hooks";',
  },
  {
    id: "utils",
    name: "@rds/utils",
    description:
      "Zero-dependency, framework-agnostic TypeScript helpers including cn, isDefined, and assertNever.",
    category: "Utility",
    status: "stable",
    tags: ["utils", "typescript", "classnames", "guards"],
    internalRoute: "/projects/utils",
    packageName: "@rds/utils",
    importExample: 'import { cn, isDefined, assertNever } from "@rds/utils";',
  },
];

export const projectCategories: ProjectCategory[] = ["Application", "Design System", "Utility"];
export const projectStatuses: ProjectStatus[] = ["stable", "beta", "planned"];

export function getProjectById(id: string): ProjectEntry | undefined {
  return projects.find((project) => project.id === id);
}
