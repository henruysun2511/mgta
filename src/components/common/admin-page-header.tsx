import type { ReactNode } from "react";

export function AdminPageHeader({
  title,
  description,
  eyebrow = "QUẢN TRỊ · MGTA",
  action,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <header className="admin-page-heading flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="admin-page-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && (
          <p className="admin-page-description">{description}</p>
        )}
      </div>
      {action}
    </header>
  );
}
