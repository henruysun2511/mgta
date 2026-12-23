"use client";

import Link from "next/link";
import { mgtaContact } from "@/config/site-contact";
import { useGetSetting } from "@/features/settings/queries/use-setting-query";
import { ClockTower } from "./illustrations";
import styles from "./home.module.css";

export function TrialSection() {
  const { data: setting } = useGetSetting();
  const phone = setting?.phone || mgtaContact.phone;
  const email = setting?.email || mgtaContact.email;

  return (
    <section id="dangky" className={styles.trial}>
      <span
        className={`${styles.backgroundText} ${styles.handwriting}`}
        style={{ left: "4%", top: "10%" }}
        aria-hidden="true"
      >
        ABC
      </span>
      <span
        className={`${styles.backgroundText} ${styles.handwriting}`}
        style={{ right: "4%", bottom: "6%" }}
        aria-hidden="true"
      >
        123
      </span>
      <ClockTower />
      <div className={styles.container} style={{ position: "relative" }}>
        <h2>Giỏi tiếng Anh là mở cánh cửa ra thế giới</h2>
        <p>Đăng ký học thử 1:1 miễn phí để cô Trà tư vấn lộ trình cho con.</p>
        <div className={styles.buttonGroup}>
          <Link className={styles.button} href="/auth/register">
            Đăng ký học thử
          </Link>
          <a
            className={styles.button}
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          >
            Gọi {phone}
          </a>
          <a className={styles.button} href={mgtaContact.zaloUrl}>
            Nhắn Zalo
          </a>
        </div>
        <div className={styles.contact}>
          <a href={`mailto:${email}`}>Email: {email}</a>
          <span>Facebook: {setting?.fb || mgtaContact.facebook}</span>
        </div>
      </div>
    </section>
  );
}
