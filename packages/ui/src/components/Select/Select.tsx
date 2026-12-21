import { cn } from "@rds/utils";
import { forwardRef, useId, type SelectHTMLAttributes } from "react";

export type SelectSize = "sm" | "md" | "lg";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  label?: string;
  hint?: string;
  error?: string;
  size?: SelectSize;
  options?: SelectOption[];
  placeholder?: string;
  wrapperClassName?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id,
    label,
    hint,
    error,
    size = "md",
    options,
    placeholder,
    className,
    wrapperClassName,
    "aria-describedby": ariaDescribedByProp,
    children,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;

  const describedBy = [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("rds-field", wrapperClassName)}>
      {label && (
        <label htmlFor={selectId} className="rds-field__label">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "rds-select",
          `rds-input--${size}`,
          { "rds-input--error": Boolean(error) },
          className,
        )}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options?.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
        {children}
      </select>
      {hint && (
        <p id={hintId} className="rds-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="rds-field__error">
          {error}
        </p>
      )}
    </div>
  );
});
