import { cn } from "@rds/utils";
import type { HTMLAttributes } from "react";

export type CardElement = "div" | "section" | "article";
export type CardVariant = "default" | "subtle" | "elevated";
export type CardPadding = "none" | "sm" | "md" | "lg";

export type CardProps = HTMLAttributes<HTMLElement> & {
  as?: CardElement;
  variant?: CardVariant;
  padding?: CardPadding;
  highlighted?: boolean;
};

export function Card({
  as = "div",
  variant = "default",
  padding = "md",
  highlighted = false,
  className,
  children,
  ...rest
}: CardProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "rds-card",
        `rds-card--${variant}`,
        `rds-card--padding-${padding}`,
        { "rds-card--highlighted": highlighted },
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export type CardSectionProps = HTMLAttributes<HTMLDivElement>;

export function CardHeader({ className, children, ...rest }: CardSectionProps) {
  return (
    <div className={cn("rds-card__header", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardBody({ className, children, ...rest }: CardSectionProps) {
  return (
    <div className={cn("rds-card__body", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...rest }: CardSectionProps) {
  return (
    <div className={cn("rds-card__footer", className)} {...rest}>
      {children}
    </div>
  );
}
