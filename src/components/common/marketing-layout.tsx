import type { CSSProperties, ReactNode } from "react";
export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-7xl px-5 md:px-10">{children}</div>;
}
export function Title({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-14 text-center">
      <h2 className="mb-4 text-3xl font-bold uppercase md:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-6 h-1 w-28 rounded bg-pink-300" />
    </div>
  );
}
export function Grid({
  children,
  gutter = 16,
  className,
  align,
}: {
  children?: ReactNode;
  gutter?: number | number[];
  className?: string;
  align?: string;
}) {
  return (
    <div
      className={`marketing-grid ${className ?? ""}`}
      style={{
        gap: Array.isArray(gutter)
          ? `${gutter[0]}px ${gutter[1]}px`
          : `${gutter}px`,
        alignItems: align,
      }}
    >
      {children}
    </div>
  );
}
export function GridCell({
  children,
  span = 24,
  xs,
  sm,
  md,
  lg,
  xl,
}: {
  children?: ReactNode;
  span?: number;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
}) {
  return (
    <div
      className="marketing-grid-cell"
      style={
        {
          "--span-xs": xs ?? span,
          "--span-sm": sm ?? xs ?? span,
          "--span-md": md ?? sm ?? xs ?? span,
          "--span-lg": lg ?? md ?? sm ?? xs ?? span,
          "--span-xl": xl ?? lg ?? md ?? sm ?? xs ?? span,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
