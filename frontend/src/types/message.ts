// OWNER: DEV 2 — Message and Conversation models matching backend/data/messages.json.

import type { UserSummary } from '@/types/user';

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  text: string;
  read: boolean;
  createdAt: string;
}

export interface Conversation {
  user: UserSummary;
  lastMessage: Message | null;
  unreadCount: number;
}
