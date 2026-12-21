export type DocsSectionId =
  "getting-started" | "architecture" | "tokens" | "theming" | "components" | "icons-hooks" | "a11y";

export const docsNavItems: Array<{ id: DocsSectionId; label: string }> = [
  { id: "getting-started", label: "Getting Started" },
  { id: "architecture", label: "Architecture" },
  { id: "tokens", label: "Design Tokens" },
  { id: "theming", label: "Theming" },
  { id: "components", label: "Components" },
  { id: "icons-hooks", label: "Icons & Hooks" },
  { id: "a11y", label: "Accessibility" },
];

const validSectionIds = new Set<DocsSectionId>(docsNavItems.map((item) => item.id));

export function parseDocsSection(raw: unknown): DocsSectionId {
  if (typeof raw === "string" && validSectionIds.has(raw as DocsSectionId)) {
    return raw as DocsSectionId;
  }
  return "getting-started";
}
