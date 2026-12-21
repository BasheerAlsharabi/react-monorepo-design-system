export type ClassDictionary = Record<string, boolean | null | undefined>;

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassDictionary
  | ClassValue[];

function collectClassNames(value: ClassValue, classes: string[]): void {
  if (!value) {
    return;
  }

  if (typeof value === "string" || typeof value === "number") {
    const normalized = String(value).trim();
    if (normalized) {
      classes.push(normalized);
    }
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectClassNames(item, classes);
    }
    return;
  }

  if (typeof value === "object") {
    for (const [key, enabled] of Object.entries(value)) {
      if (enabled) {
        const normalized = key.trim();
        if (normalized) {
          classes.push(normalized);
        }
      }
    }
  }
}

/**
 * Joins truthy class name values into a single space-delimited string.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    collectClassNames(input, classes);
  }

  return classes.join(" ");
}
