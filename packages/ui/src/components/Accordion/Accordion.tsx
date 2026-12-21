import { cn } from "@rds/utils";
import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

export type AccordionType = "single" | "multiple";

type AccordionContextValue = {
  openValues: string[];
  toggleItem: (value: string) => void;
};

type AccordionItemContextValue = {
  value: string;
  isOpen: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function useAccordionContext(): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error("Accordion components must be used inside <Accordion>.");
  }
  return ctx;
}

function useAccordionItemContext(): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext);
  if (!ctx) {
    throw new Error("AccordionTrigger/AccordionContent must be used inside <AccordionItem>.");
  }
  return ctx;
}

export type AccordionProps = HTMLAttributes<HTMLDivElement> & {
  type?: AccordionType;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (values: string[]) => void;
  children: ReactNode;
};

export function Accordion({
  type = "single",
  value,
  defaultValue = [],
  onValueChange,
  className,
  children,
  ...rest
}: AccordionProps) {
  const [uncontrolledValues, setUncontrolledValues] = useState<string[]>(defaultValue);
  const openValues = value ?? uncontrolledValues;

  const setOpenValues = (next: string[]) => {
    if (value === undefined) {
      setUncontrolledValues(next);
    }
    onValueChange?.(next);
  };

  const toggleItem = (itemValue: string) => {
    const isCurrentlyOpen = openValues.includes(itemValue);

    if (type === "single") {
      setOpenValues(isCurrentlyOpen ? [] : [itemValue]);
      return;
    }

    setOpenValues(
      isCurrentlyOpen
        ? openValues.filter((entry) => entry !== itemValue)
        : [...openValues, itemValue],
    );
  };

  return (
    <AccordionContext.Provider value={{ openValues, toggleItem }}>
      <div className={cn("rds-accordion", className)} {...rest}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export type AccordionItemProps = HTMLAttributes<HTMLDivElement> & {
  value: string;
  disabled?: boolean;
};

export function AccordionItem({
  value,
  disabled = false,
  className,
  children,
  ...rest
}: AccordionItemProps) {
  const { openValues } = useAccordionContext();
  const baseId = useId();
  const isOpen = openValues.includes(value);

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        isOpen,
        disabled,
        triggerId: `${baseId}-trigger`,
        contentId: `${baseId}-content`,
      }}
    >
      <div
        className={cn("rds-accordion__item", { "rds-accordion__item--open": isOpen }, className)}
        {...rest}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function AccordionTrigger({ className, onClick, children, ...rest }: AccordionTriggerProps) {
  const { toggleItem } = useAccordionContext();
  const { value, isOpen, disabled, triggerId, contentId } = useAccordionItemContext();

  return (
    <button
      id={triggerId}
      type="button"
      disabled={disabled}
      aria-expanded={isOpen}
      aria-controls={contentId}
      className={cn("rds-accordion__trigger", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !disabled) {
          toggleItem(value);
        }
      }}
      {...rest}
    >
      <span>{children}</span>
      <span
        className={cn("rds-accordion__chevron", { "rds-accordion__chevron--open": isOpen })}
        aria-hidden="true"
      >
        ▾
      </span>
    </button>
  );
}

export type AccordionContentProps = HTMLAttributes<HTMLDivElement>;

export function AccordionContent({ className, children, ...rest }: AccordionContentProps) {
  const { isOpen, triggerId, contentId } = useAccordionItemContext();

  return (
    <div
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      hidden={!isOpen}
      className={cn("rds-accordion__content", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
