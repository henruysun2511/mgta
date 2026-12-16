import type { Entity, Ref } from "@/types/api.types";
import type { Account } from "@/features/accounts/types/accounts.types";
export interface Comment extends Entity {
  accountId: Ref<Account>;
  exerciseId: string;
  content: string;
  commentId?: string;
}
