// OWNER: DEV 2 — Server Actions уведомлений (/api/notifications).
'use server';

import { api } from '@/lib/api';
import type { NotificationsResponse } from '@/types';

// GET /api/notifications — получить список уведомлений и число непрочитанных (unreadCount)
export async function getNotifications() {
  return await api.get<NotificationsResponse>('/notifications');
}

// PUT /api/notifications/read-all — отметить все уведомления пользователя как прочитанные
export async function markAllRead() {
  return await api.put<{ message: string }>('/notifications/read-all');
}
