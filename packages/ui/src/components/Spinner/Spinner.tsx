import { cn } from "@rds/utils";
import type { HTMLAttributes } from "react";

export type SpinnerSize = "sm" | "md" | "lg";

export type SpinnerProps = HTMLAttributes<HTMLSpanElement> & {
  size?: SpinnerSize;
  label?: string;
};

export function Spinner({ size = "md", label = "Loading...", className, ...rest }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("rds-spinner", `rds-spinner--${size}`, className)}
      {...rest}
    />
  );
}
