import { cn } from "@rds/utils";
import { useId, type ButtonHTMLAttributes } from "react";

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "role"> & {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function Switch({
  id,
  label,
  checked,
  onCheckedChange,
  disabled = false,
  className,
  onClick,
  ...rest
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <div className={cn("rds-switch-field", className)}>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={cn("rds-switch", { "rds-switch--checked": checked })}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented && !disabled) {
            onCheckedChange(!checked);
          }
        }}
        {...rest}
      >
        <span className="rds-switch__thumb" aria-hidden="true" />
      </button>
      <label htmlFor={switchId} className="rds-check__label">
        {label}
      </label>
    </div>
  );
}
