import { jwtDecode } from "jwt-decode";
import type { SessionUser } from "@/types/domain";
export function getSessionUser(
  token: string,
  previous?: SessionUser | null,
): SessionUser {
  const claims = jwtDecode<{
    accountId?: string;
    sub?: string;
    roleId?: string;
  }>(token);
  const accountId = claims.accountId || claims.sub;
  if (!accountId || !claims.roleId)
    throw new Error("Phiên đăng nhập không hợp lệ");
  return {
    accountId,
    roleId: claims.roleId,
    username: previous?.accountId === accountId ? previous.username : undefined,
  };
}
export function createSingleFlight<T>() {
  let pending: Promise<T> | undefined;
  return (work: () => Promise<T>): Promise<T> =>
    (pending ??= Promise.resolve()
      .then(work)
      .finally(() => {
        pending = undefined;
      }));
}
