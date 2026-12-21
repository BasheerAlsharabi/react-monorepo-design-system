import { cn } from "@rds/utils";
import { forwardRef, useId, type InputHTMLAttributes } from "react";

export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label?: string;
  hint?: string;
  error?: string;
  size?: InputSize;
  wrapperClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    hint,
    error,
    size = "md",
    className,
    wrapperClassName,
    "aria-describedby": ariaDescribedByProp,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [ariaDescribedByProp, hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("rds-field", wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="rds-field__label">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "rds-input",
          `rds-input--${size}`,
          { "rds-input--error": Boolean(error) },
          className,
        )}
        {...rest}
      />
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
