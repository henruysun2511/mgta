import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./auth.module.css";

export function AuthFrame({
  title,
  description,
  children,
  wide = false,
}: {
  title: string;
  description: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={styles.page}>
      <div className={`${styles.grid} ${wide ? styles.wide : ""}`}>
        <section className={styles.intro}>
          <Link className={styles.back} href="/">
            <ArrowLeft aria-hidden="true" /> Trang chủ MGTA
          </Link>
          <span className={styles.eyebrow}>MGTA · LỚP HỌC TIẾNG ANH</span>
          <h1>
            Học từ gốc, <span>tự tin tiến bộ!</span>
          </h1>
          <p>
            Đồng hành cùng học sinh cấp 2 trên hành trình xây dựng nền tảng
            tiếng Anh vững chắc.
          </p>
          <div className={styles.notebook} aria-hidden="true">
            <span className={styles.paperTape} />
            <div className={styles.paperTitle}>Sổ tay học tập của em</div>
            <ul>
              <li>✓ &nbsp; Học theo lộ trình phù hợp</li>
              <li>✓ &nbsp; Luyện tập và theo dõi tiến bộ</li>
              <li>✓ &nbsp; Cô giáo đồng hành mỗi ngày</li>
            </ul>
            <div className={styles.paperNote}>
              Mỗi ngày tiến bộ một chút nhé!
            </div>
            <span className={styles.sticker}>Cố lên nhé!</span>
          </div>
        </section>
        <section className={styles.panel} aria-labelledby="auth-title">
          <span className={styles.panelTape} aria-hidden="true" />
          <div className={styles.panelTag}>
            <span className={styles.icon}>
              <Lock aria-hidden="true" />
            </span>
            <span>Sẵn sàng học cùng MGTA!</span>
          </div>
          <h2 id="auth-title">{title}</h2>
          <p className={styles.description}>{description}</p>
          {children}
          <p className={styles.support}>
            Cần hỗ trợ? Liên hệ MGTA qua{" "}
            <a href="https://zalo.me/0399978686">Zalo 03.999.78686</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
