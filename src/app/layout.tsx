import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/be-vietnam-pro/latin-400.css";
import "@fontsource/be-vietnam-pro/latin-500.css";
import "@fontsource/be-vietnam-pro/latin-600.css";
import "@fontsource/be-vietnam-pro/latin-700.css";
import "@fontsource/be-vietnam-pro/latin-800.css";
import "@fontsource/be-vietnam-pro/latin-900.css";
import "@fontsource/be-vietnam-pro/vietnamese-400.css";
import "@fontsource/be-vietnam-pro/vietnamese-500.css";
import "@fontsource/be-vietnam-pro/vietnamese-600.css";
import "@fontsource/be-vietnam-pro/vietnamese-700.css";
import "@fontsource/be-vietnam-pro/vietnamese-800.css";
import "@fontsource/be-vietnam-pro/vietnamese-900.css";
import "@fontsource/patrick-hand/latin-400.css";
import "@fontsource/patrick-hand/vietnamese-400.css";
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
