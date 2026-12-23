import type { Metadata } from "next";
import { AccountsView } from "@/features/accounts/components/accounts-view";
export const metadata: Metadata = { title: "Tài khoản" };
export default function Page() {
  return <AccountsView />;
}
