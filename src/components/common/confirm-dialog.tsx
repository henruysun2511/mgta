"use client";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
interface Request {
  title: string;
  description?: string;
  resolve: (confirmed: boolean) => void;
}
const Context = createContext<
  (
    title: string,
    description?: string,
    signal?: AbortSignal,
  ) => Promise<boolean>
>(async () => false);
export const useConfirm = () => useContext(Context);
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null);
  const active = useRef<Request | null>(null);
  const finish = useCallback((accepted: boolean, target = active.current) => {
    if (!target || target !== active.current) return;
    active.current = null;
    setRequest(null);
    target.resolve(accepted);
  }, []);
  const confirm = useCallback(
    (
      title: string,
      description?: string,
      signal?: AbortSignal,
    ): Promise<boolean> => {
      if (active.current) return Promise.resolve(false);
      return new Promise((resolve) => {
        const next = { title, description, resolve };
        active.current = next;
        setRequest(next);
        signal?.addEventListener("abort", () => finish(false, next), {
          once: true,
        });
      });
    },
    [finish],
  );
  return (
    <Context.Provider value={confirm}>
      {children}
      <AlertDialog
        open={Boolean(request)}
        onOpenChange={(open) => {
          if (!open) finish(false);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{request?.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {request?.description || "Vui lòng xác nhận trước khi tiếp tục."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={() => finish(false)}>
              Hủy
            </Button>
            <Button onClick={() => finish(true)}>Xác nhận</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Context.Provider>
  );
}
