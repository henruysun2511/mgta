import styles from "./public-shell.module.css";

export function BrandText({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <span className={styles.brandText} role="img" aria-label="MGTA">
      <span aria-hidden="true">M</span>
      {!collapsed && (
        <>
          <span aria-hidden="true">G</span>
          <span aria-hidden="true">T</span>
          <span aria-hidden="true">A</span>
        </>
      )}
    </span>
  );
}
