// OWNER: DEV 2 — Server Actions диалогов и личных сообщений (/api/conversations).
'use server';

import { api } from '@/lib/api';
import type { Conversation, Message } from '@/types';

// GET /api/conversations — получить список всех диалогов с последним сообщением и счётчиком непрочитанных
export async function getConversations() {
  return await api.get<Conversation[]>('/conversations');
}

// GET /api/conversations/:userId/messages — получить историю сообщений с конкретным пользователем
export async function getMessages(userId: number | string) {
  return await api.get<Message[]>(`/conversations/${userId}/messages`);
}

// POST /api/conversations/:userId/messages — отправить новое сообщение пользователю
export async function sendMessage(userId: number | string, text: string) {
  return await api.post<Message>(`/conversations/${userId}/messages`, { text });
}
