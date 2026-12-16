import type { Account, Page, DeleteResult, ListParams } from "@/types/domain";
import type { AccountInput } from "@/types/inputs";
import http from "@/lib/http";

const prefix = "admin/account";

const accountService = {
  getAccounts: (params: ListParams = {}) =>
    http.get<Page<Account>>(`${prefix}/accounts`, { params }),
  getDeletedAccounts: (params: ListParams = {}) =>
    http.get<Page<Account>>(`${prefix}/accounts-deleted`, { params }),
  getAccountDetail: (id: string) =>
    http.get<{ account: Account }>(`${prefix}/account-detail/${id}`),
  createAccount: (data: AccountInput) => http.post<Account>(prefix, data),
  updateAccount: (id: string, data: Partial<AccountInput>) =>
    http.patch<Account>(`${prefix}/${id}`, data),
  updateAccountStatus: (id: string, data: { status: "active" | "inactive" }) =>
    http.patch<Account>(`${prefix}/change-status/${id}`, data),
  changeAccountPassword: (id: string, data: { newPassword: string }) =>
    http.patch<Account>(`${prefix}/change-password/${id}`, data),
  restoreAccount: (data: { ids: string[] }) =>
    http.patch<null>(`${prefix}/restore`, data),
  deleteAccount: (id: string) => http.delete<DeleteResult>(`${prefix}/${id}`),
  permanentDeleteAccount: (id: string) =>
    http.delete<DeleteResult>(`${prefix}/delete/${id}`),
};

export default accountService;
