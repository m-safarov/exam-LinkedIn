// OWNER: DEV 1 — Profile cover banner image with edit action for own profile.

import { Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProfileCoverProps {
  coverUrl: string
  isOwner: boolean
  onEdit: () => void
}

export default function ProfileCover({ coverUrl, isOwner, onEdit }: ProfileCoverProps) {
  return (
    <div className="relative isolate h-36 overflow-hidden bg-[#083978] md:h-56
      bg-[image:radial-gradient(ellipse_62%_160%_at_8%_-72%,#092553_40%,#244c93_65%,#49b9e3_72%,#cffafe_72.5%,transparent_73%),radial-gradient(ellipse_82%_190%_at_94%_180%,#061d49_48%,#0a52ac_60%,#46c7eb_70%,#e1fcff_70.4%,transparent_71%),linear-gradient(125deg,#051732_5%,#0855b7_55%,#7be1f4)]
      before:absolute before:top-[16%] before:left-[62%] sm:before:left-[64%] before:-translate-x-1/2 before:aspect-square before:h-[68%] before:rounded-full
      md:before:top-[11%] md:before:h-[78%]
      before:bg-[image:radial-gradient(circle_at_32%_20%,#efffff_0%,#9ae9ff_7%,#45bbfa_18%,#1375d2_38%,#05235d_72%,#2997d7_96%)]
      before:shadow-[inset_-5px_-3px_10px_#7addff99,0_18px_32px_-8px_#001a4dc9]
      after:absolute after:top-[28%] after:left-[35%] sm:after:left-[37%] after:h-[46%] after:w-[52%] sm:after:w-[54%] after:rotate-[-18deg] after:rounded-full
      after:border-[2px] after:border-white/60
      after:shadow-[inset_0_-7px_6px_#cbfaff99,0_5px_0_#3189cd,0_7px_1px_#9dedff,0_10px_3px_#1b63ae,0_24px_18px_-6px_#041d6470]
      after:pointer-events-none after:[mask-image:linear-gradient(175deg,transparent_30%,black_54%)]
      motion-safe:before:transition-transform motion-safe:before:duration-[350ms] motion-safe:hover:before:-translate-y-[4px]
      motion-safe:after:transition-transform motion-safe:after:duration-[350ms] motion-safe:hover:after:rotate-[-14deg]
      has-[img]:bg-none has-[img]:bg-[#e3eff8] has-[img]:before:hidden has-[img]:after:hidden">
      {coverUrl && <img src={coverUrl} alt="" className="relative size-full object-cover" />}
      {isOwner && (
        <Button
          type="button"
          size="icon"
          aria-label="Change cover"
          className="absolute top-4 right-4 z-10 size-10 rounded-full border-white/60 bg-white/90 text-[#10386a]
            shadow-[inset_0_1px_0_white,0_4px_12px_#05204333] backdrop-blur-[10px] hover:bg-white
            focus-visible:ring-white duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
            motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
          onClick={onEdit}
        >
          <Camera className="size-[18px]" />
        </Button>
      )}
    </div>
  )
}
