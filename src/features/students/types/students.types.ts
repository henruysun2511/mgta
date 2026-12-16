import type { Entity, Ref } from "@/types/api.types";
import type { Account } from "@/features/accounts/types/accounts.types";
import type { Class } from "@/features/classes/types/classes.types";
export interface Student extends Entity {
  accountId: Ref<Account>;
  classId?: Ref<Class> | null;
  name: string;
  school: string;
  class: string;
  phone?: string;
  address: string;
  image?: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  previousEnglishScore?: number;
}
