// OWNER: DEV 1 — Connection model matching backend/data/connections.json.

import type { User } from '@/types/user';

export type ConnectionStatus = 'pending' | 'accepted' | 'declined';

export interface Connection {
  id: number;
  senderId: number;
  receiverId: number;
  status: ConnectionStatus;
  createdAt: string;
  user?: User;
}
