import { apiClient } from "./client";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}

export const getMyNotifications = async () => {
  const { data } = await apiClient.get<NotificationItem[]>("/notifications/me");
  return data;
};
