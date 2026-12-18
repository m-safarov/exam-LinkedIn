// OWNER: DEV 1 — Reusable user avatar component showing avatarUrl or initial letter.

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { User } from "@/types"

interface ProfileAvatarProps {
  user: Pick<User, "firstName" | "lastName" | "avatarUrl">
  size?: "sm" | "md" | "lg"
}

export default function ProfileAvatar({ user, size = "md" }: ProfileAvatarProps) {
  return (
    <Avatar
      className={cn(
        size === "sm" && "size-[48px]",
        size === "md" && "size-[72px]",
        size === "lg" && "size-[104px] md:size-[152px]",
      )}
    >
      <AvatarImage src={user.avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
      <AvatarFallback
        className={cn(
          "bg-[#56687a] font-semibold text-white",
          size === "sm" && "text-lg",
          size === "md" && "text-2xl",
          size === "lg" && "text-5xl",
        )}
      >
        {user.firstName.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  )
}
