// OWNER: DEV 1 — Profile cover banner image with edit action for own profile.

import { Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProfileCoverProps {
  coverUrl: string
  isOwner: boolean
  onEdit: () => void
}

export default function ProfileCover({ coverUrl, isOwner, onEdit }: ProfileCoverProps) {
  return (
    <div className="relative h-[100px] bg-[#a0b4b7] md:h-[200px]">
      {coverUrl && <img src={coverUrl} alt="" className="size-full object-cover" />}
      {isOwner && (
        <Button
          type="button"
          size="icon"
          aria-label="Change cover"
          className="absolute top-[16px] right-[16px] rounded-full bg-white text-[#0a66c2] hover:bg-gray-100"
          onClick={onEdit}
        >
          <Pencil />
        </Button>
      )}
    </div>
  )
}
