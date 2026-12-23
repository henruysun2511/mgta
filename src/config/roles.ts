export const ADMIN_ROLE_ID = "68ada708a19888b3462e7a6f";
export const STUDENT_ROLE_ID = "68a29c2aedfc0eb3a39c37ac";
export const isAdminRole = (roleId?: string) => roleId === ADMIN_ROLE_ID;
/** Admin và nhân viên (mọi vai trò do admin tạo thêm) được vào khu quản trị */
export const isManagerRole = (roleId?: string) =>
  Boolean(roleId) && roleId !== STUDENT_ROLE_ID;
/** "PATCH /api/v1/admin/class/:classId" → "PATCH admin/class/:id" */
export const permissionKey = (permission: string) =>
  permission.replace("/api/v1/", "").replace(/:\w+/g, ":id");
