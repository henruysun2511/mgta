import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { StateArt } from "./state-art";
import styles from "./states.module.css";

export function LoadingState({
  label = "Đang tải dữ liệu…",
  framed = false,
}: {
  label?: string;
  framed?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`${styles.state} ${framed ? styles.frame : ""}`}
    >
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.title}>{label}</p>
    </div>
  );
}
export function EmptyState({
  message = "Chưa có dữ liệu",
  variant = "empty",
  framed = false,
}: {
  message?: string;
  variant?: "empty" | "search" | "bell";
  framed?: boolean;
}) {
  return (
    <div className={`${styles.state} ${framed ? styles.frame : ""}`}>
      <StateArt kind={variant} className={styles.art} />
      <p className={styles.title}>{message}</p>
    </div>
  );
}
export function ErrorState({
  message,
  retry,
  framed = false,
  action,
}: {
  message: string;
  retry?: () => void;
  framed?: boolean;
  action?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={`${styles.state} ${styles.error} ${framed ? styles.frame : ""}`}
    >
      {framed && <span className={styles.badge}>SỰ CỐ</span>}
      <StateArt kind="error" className={styles.art} />
      <p className={styles.title}>{message}</p>
      {(retry || action) && (
        <div className={styles.actions}>
          {retry && (
            <Button variant="outline" onClick={retry}>
              Thử lại
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
export function StateSkeleton() {
  return (
    <div
      role="status"
      aria-label="Đang tải bài viết"
      className={styles.skeletonGrid}
    >
      {[0, 1, 2].map((item) => (
        <div key={item} className={styles.skeletonCard}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
