import type { ReactNode } from "react";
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
      <h2 className="mb-4 text-3xl leading-tight font-bold uppercase md:text-5xl md:leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-6 h-1 w-28 rounded bg-pink-300" />
    </div>
  );
}
