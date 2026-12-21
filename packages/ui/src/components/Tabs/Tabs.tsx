import { cn } from "@rds/utils";
import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type TabsContextValue = {
  activeValue: string;
  setActiveValue: (value: string) => void;
  baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error("Tabs compound components must be used inside <Tabs>.");
  }
  return ctx;
}

export type TabsProps = HTMLAttributes<HTMLDivElement> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
};

export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  className,
  children,
  ...rest
}: TabsProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const baseId = useId();

  const activeValue = value ?? uncontrolledValue;
  const setActiveValue = (next: string) => {
    if (value === undefined) {
      setUncontrolledValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, baseId }}>
      <div className={cn("rds-tabs", className)} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabListProps = HTMLAttributes<HTMLDivElement>;

export function TabList({ className, onKeyDown, children, ...rest }: TabListProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }

    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) {
      return;
    }

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'),
    );
    if (tabs.length === 0) {
      return;
    }

    const currentIndex = tabs.indexOf(document.activeElement as HTMLButtonElement);
    let nextIndex = 0;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = currentIndex <= 0 ? tabs.length - 1 : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    const nextTab = tabs[nextIndex];
    if (nextTab) {
      event.preventDefault();
      nextTab.focus();
      nextTab.click();
    }
  };

  return (
    <div
      role="tablist"
      className={cn("rds-tabs__list", className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {children}
    </div>
  );
}

export type TabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  value: string;
};

export function Tab({ value, className, onClick, children, ...rest }: TabProps) {
  const { activeValue, setActiveValue, baseId } = useTabsContext();
  const isSelected = activeValue === value;

  return (
    <button
      id={`${baseId}-tab-${value}`}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      className={cn("rds-tabs__tab", { "rds-tabs__tab--active": isSelected }, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setActiveValue(value);
        }
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

export type TabPanelProps = HTMLAttributes<HTMLDivElement> & {
  value: string;
};

export function TabPanel({ value, className, children, ...rest }: TabPanelProps) {
  const { activeValue, baseId } = useTabsContext();
  const isSelected = activeValue === value;

  return (
    <div
      id={`${baseId}-panel-${value}`}
      role="tabpanel"
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={!isSelected}
      tabIndex={0}
      className={cn("rds-tabs__panel", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
