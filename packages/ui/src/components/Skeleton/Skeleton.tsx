import { cn } from "@rds/utils";
import type { HTMLAttributes } from "react";

export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  width?: string | number;
  height?: string | number;
  rounded?: boolean;
};

export function Skeleton({
  width = "100%",
  height = "1rem",
  rounded = false,
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("rds-skeleton", { "rds-skeleton--rounded": rounded }, className)}
      style={{ width, height, ...style }}
      {...rest}
    />
  );
}
