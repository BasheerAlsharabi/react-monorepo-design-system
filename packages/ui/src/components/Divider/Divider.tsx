import { cn } from "@rds/utils";
import type { HTMLAttributes } from "react";

export type DividerProps = HTMLAttributes<HTMLHRElement> & {
  orientation?: "horizontal" | "vertical";
};

export function Divider({ orientation = "horizontal", className, ...rest }: DividerProps) {
  return (
    <hr
      aria-orientation={orientation}
      className={cn("rds-divider", `rds-divider--${orientation}`, className)}
      {...rest}
    />
  );
}
