export interface Entity {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
  deleted?: boolean;
}

export type Ref<T extends Entity> = string | T;

export interface Pagination {
  currentPage: number;
  limit: number;
  count: number;
  totalPage: number;
}

export interface Page<T> {
  items: T[];
  pagination: Pagination;
}

export interface ApiEnvelope<T> {
  statusCode: number;
  message: string;
  messages?: string | { field?: string; message: string }[];
  data: T;
}

export interface DeleteResult {
  deletedCount?: number;
  modifiedCount?: number;
  matchedCount?: number;
  acknowledged?: boolean;
}

export type QueryValue = string | number | boolean | string[] | undefined;

export type ListParams = Record<string, QueryValue>;
