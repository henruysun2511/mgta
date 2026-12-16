export interface LoginResult {
  accessToken: string;
  username: string;
  refreshToken?: string;
}

export interface SessionUser {
  accountId: string;
  roleId: string;
  username?: string;
}
