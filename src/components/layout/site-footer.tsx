import Link from "next/link";
import { mgtaContact } from "@/config/site-contact";
import styles from "./public-shell.module.css";

export function SiteFooter({ phone, email }: { phone: string; email: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <p>© 2025 · Lớp học tiếng Anh online MGTA</p>
          <Link
            className={styles.footerAttribution}
            href="https://henruysun2511.github.io/developer/test.html"
          >
            Bản quyền thuộc về Tác giả
          </Link>
        </div>
        <div className={styles.footerContacts}>
          <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>Hotline: {phone}</a>
          <a href={mgtaContact.zaloUrl}>Zalo: {mgtaContact.phone}</a>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </footer>
  );
}
