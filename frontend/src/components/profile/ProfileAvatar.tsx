// OWNER: DEV 1 — Reusable user avatar component showing avatarUrl or initial letter.

import type { User } from '@/types';

interface ProfileAvatarProps {
  user: Pick<User, 'firstName' | 'lastName' | 'avatarUrl'>;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProfileAvatar({ user, size }: ProfileAvatarProps) {
  return null;
}
