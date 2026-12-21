import { cn } from "@rds/utils";
import type { HTMLAttributes, ReactNode } from "react";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
};

export function Alert({ tone = "info", title, className, children, ...rest }: AlertProps) {
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";

  return (
    <div role={role} className={cn("rds-alert", `rds-alert--${tone}`, className)} {...rest}>
      {title && <p className="rds-alert__title">{title}</p>}
      <div className="rds-alert__body">{children}</div>
    </div>
  );
}
