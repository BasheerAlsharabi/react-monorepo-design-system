import { cn } from "@rds/utils";
import type { HTMLAttributes } from "react";

export type TextElement = "p" | "span" | "label" | "h1" | "h2" | "h3" | "div";
export type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
export type TextWeight = "regular" | "medium" | "semibold" | "bold";
export type TextTone =
  "primary" | "secondary" | "muted" | "success" | "warning" | "danger" | "info";
export type TextAlign = "start" | "center" | "end";

export type TextProps = HTMLAttributes<HTMLElement> & {
  as?: TextElement;
  size?: TextSize;
  weight?: TextWeight;
  tone?: TextTone;
  align?: TextAlign;
  htmlFor?: string;
};

export function Text({
  as = "p",
  size = "base",
  weight = "regular",
  tone = "primary",
  align = "start",
  className,
  children,
  ...rest
}: TextProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "rds-text",
        `rds-text--size-${size}`,
        `rds-text--weight-${weight}`,
        `rds-text--tone-${tone}`,
        `rds-text--align-${align}`,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
