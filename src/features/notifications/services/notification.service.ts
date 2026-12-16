import type { Page, Notification, ListParams } from "@/types/domain";
import http from "@/lib/http";

const notificationService = {
  getNotifications: (params: ListParams = {}) =>
    http.get<{ notifications: Page<Notification> }>(
      "notification/notifications",
      { params },
    ),
};

export default notificationService;
