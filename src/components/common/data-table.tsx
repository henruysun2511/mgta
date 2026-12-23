import type { ReactNode } from "react";
import type { Entity } from "@/types/domain";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "./states";
export interface Column<T> {
  key: string;
  title: string;
  render: (row: T, index: number) => ReactNode;
}
export function DataTable<T extends Entity>({
  rows,
  columns,
  caption,
  loading = false,
  emptyState,
}: {
  rows: T[];
  columns: Column<T>[];
  caption: string;
  loading?: boolean;
  emptyState?: ReactNode;
}) {
  return (
    <div className="border-2 bg-card shadow-paper-mint" aria-busy={loading}>
      {loading && (
        <span role="status" className="sr-only">
          Đang tải {caption}
        </span>
      )}
      <Table className="min-w-[660px]">
        <caption className="sr-only">{caption}</caption>
        <TableHeader>
          <TableRow className="border-b-2 bg-yellow hover:bg-yellow">
            {columns.map((column) => (
              <TableHead className="font-extrabold" key={column.key}>
                {column.title}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            Array.from({ length: 4 }, (_, index) => (
              <TableRow key={index}>
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    <span
                      aria-hidden="true"
                      className="block h-3 w-3/4 animate-pulse bg-muted motion-reduce:animate-none"
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : rows.length ? (
            rows.map((row, index) => (
              <TableRow
                className="border-b-2 border-dashed border-pink/25"
                key={row._id}
              >
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    {column.render(row, index)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length}>
                {emptyState ?? <EmptyState />}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
