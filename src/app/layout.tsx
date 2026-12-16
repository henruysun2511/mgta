import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import "./marketing.css";
import "./globals.css";
import { env } from "@/config/env";
export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),
  title: {
    default: "MGTA · Tiếng Anh cho học sinh mất gốc",
    template: "%s | MGTA",
  },
  description:
    "Lớp tiếng Anh online cho học sinh cấp 2 mất gốc. Học theo chương trình SGK, được đồng hành và luyện tập mỗi ngày.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
