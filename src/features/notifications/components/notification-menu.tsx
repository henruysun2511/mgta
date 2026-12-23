"use client";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { usePermissions } from "@/features/auth/queries/use-permissions";
import { getSocket, SOCKET_EVENTS } from "@/lib/socket-client";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/common/states";
import { errorMessage } from "@/lib/api-error";
import service from "../services/notification.service";
export function NotificationMenu() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.accessToken);
  const client = useQueryClient();
  const allowed = usePermissions().can("GET notification/notifications");
  const [unread, setUnread] = useState(0);
  const [limit, setLimit] = useState(10);
  const query = useQuery({
    queryKey: ["notifications", user?.accountId, limit],
    queryFn: async () =>
      (await service.getNotifications({ page: 1, limit })).data.data
        .notifications,
    enabled: Boolean(token) && allowed,
  });
  useEffect(() => {
    if (!token) return;
    const socket = getSocket();
    const receive = (data: { message?: string }) => {
      setUnread((previous) => previous + 1);
      void client.invalidateQueries();
      if (data.message) toast.info(data.message);
    };
    SOCKET_EVENTS.forEach((event) => socket.on(event, receive));
    return () => {
      SOCKET_EVENTS.forEach((event) => socket.off(event, receive));
    };
  }, [token, client]);
  if (!token || !allowed) return null;
  return (
    <Popover
      onOpenChange={(open) => {
        if (open) {
          setUnread(0);
          setLimit(10);
          void query.refetch();
        }
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label={`Thông báo, ${unread} mới`}
          className="relative"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 rounded-full bg-destructive px-1.5 text-xs text-white">
              {unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="max-h-[70vh] w-80 overflow-auto">
        <h2 className="mb-3 font-bold">Thông báo</h2>
        {query.isPending ? (
          <LoadingState />
        ) : query.error ? (
          <ErrorState
            message={errorMessage(query.error)}
            retry={() => void query.refetch()}
          />
        ) : query.data?.items.length ? (
          query.data.items.map((item) => (
            <article key={item._id} className="border-b py-3">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.message}</p>
            </article>
          ))
        ) : (
          <EmptyState message="Chưa có thông báo" variant="bell" />
        )}
        {query.data &&
          query.data.items.length < query.data.pagination.count && (
            <Button
              variant="ghost"
              className="mt-3 w-full"
              onClick={() => setLimit((size) => size + 10)}
            >
              Xem thêm
            </Button>
          )}
      </PopoverContent>
    </Popover>
  );
}
