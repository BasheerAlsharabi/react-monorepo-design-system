import { cn } from "@rds/utils";
import { forwardRef, useId, type InputHTMLAttributes } from "react";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  hint?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { id, label, hint, className, "aria-describedby": ariaDescribedByProp, ...rest },
  ref,
) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const hintId = hint ? `${checkboxId}-hint` : undefined;
  const describedBy = [ariaDescribedByProp, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("rds-check", className)}>
      <div className="rds-check__row">
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          aria-describedby={describedBy}
          className="rds-check__input"
          {...rest}
        />
        <label htmlFor={checkboxId} className="rds-check__label">
          {label}
        </label>
      </div>
      {hint && (
        <p id={hintId} className="rds-field__hint">
          {hint}
        </p>
      )}
    </div>
  );
});
