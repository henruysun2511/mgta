import { env } from "./env";
export const ADMIN_ROLE_ID = "68ada708a19888b3462e7a6f";
export const isAdminRole = (roleId?: string) =>
  Boolean(roleId) && (roleId === ADMIN_ROLE_ID || roleId === env.ROLE_ID);
