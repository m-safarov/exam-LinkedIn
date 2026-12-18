// OWNER: DEV 2 — Notification model matching backend/data/notifications.json.

import type { UserSummary } from '@/types/user';

export type NotificationType = 'like' | 'comment' | 'request' | 'accepted';

export interface Notification {
  id: number;
  userId: number;
  type: NotificationType;
  fromUserId: number;
  postId: number | null;
  read: boolean;
  createdAt: string;
  fromUser?: UserSummary;
}

export interface NotificationsResponse {
  notifications: Notification[];
  unreadCount: number;
}
