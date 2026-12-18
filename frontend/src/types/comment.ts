// OWNER: DEV 2 — Comment model matching backend/data/comments.json.

import type { UserSummary } from '@/types/user';

export interface Comment {
  id: number;
  postId: number;
  authorId: number;
  text: string;
  createdAt: string;
  author?: UserSummary;
}
