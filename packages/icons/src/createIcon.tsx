import type { ReactNode, SVGProps } from "react";

export type IconSize = "sm" | "md" | "lg";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: IconSize | number;
  label?: string;
};

const sizeMap: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

function resolveSize(size: IconSize | number): number {
  return typeof size === "number" ? size : sizeMap[size];
}

export function createIcon(displayName: string, paths: ReactNode) {
  function Icon({ size = "md", label, className, ...rest }: IconProps) {
    const dimension = resolveSize(size);
    const isDecorative = !label;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        role={isDecorative ? undefined : "img"}
        aria-label={label}
        aria-hidden={isDecorative ? true : undefined}
        focusable="false"
        className={className}
        {...rest}
      >
        {paths}
      </svg>
    );
  }

  Icon.displayName = displayName;
  return Icon;
}
