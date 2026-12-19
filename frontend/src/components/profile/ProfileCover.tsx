// OWNER: DEV 1 — Profile cover banner image with edit action for own profile.

import { Camera } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"

interface ProfileCoverProps {
  coverUrl: string
  isOwner: boolean
  onEdit: () => void
}

export default function ProfileCover({ coverUrl, isOwner, onEdit }: ProfileCoverProps) {
  const t = useTranslations("Profile")

  return (
    <div className="relative h-32 overflow-hidden bg-slate-100 md:h-48">
      <img src={coverUrl || "/photos/studio-valley.webp"} alt="" className="size-full object-cover" />
      {isOwner && (
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label={t("changeCover")}
          className="absolute top-4 right-4 rounded-full bg-white text-black/60 hover:bg-blue-50 hover:text-[#0a66c2]"
          onClick={onEdit}
        >
          <Camera className="size-[18px]" />
        </Button>
      )}
    </div>
  )
}
