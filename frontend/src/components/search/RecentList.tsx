// OWNER: DEV 1 — Recent searches dropdown with a remove button (people and jobs search).
"use client"

import { Clock, X } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface RecentListProps {
  recent: string[]
  onSelect: (value: string) => void
  onRemove: (value: string) => void
}

export default function RecentList({ recent, onSelect, onRemove }: RecentListProps) {
  const t = useTranslations("Search")

  return (
    <Card className="absolute inset-x-0 top-11 z-20 hidden gap-0 rounded-lg border border-gray-300 p-2 shadow-lg ring-0 group-focus-within:flex">
      <p className="px-2 py-1 text-sm font-semibold">{t("recent")}</p>
      {recent.map((el) => (
        <div key={el} className="relative flex [&:hover>button]:opacity-100 [&:hover>button:first-child>svg]:opacity-0">
          <Button type="button" variant="ghost" className="h-10 min-w-0 flex-1 justify-start gap-3 text-sm!" onClick={() => onSelect(el)}>
            <Clock className="[@media(hover:none)]:opacity-0" />
            <span className="truncate">{el}</span>
          </Button>
          {/* preventDefault: фокус дар майдон мемонад, рӯйхат пӯшида намешавад */}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t("remove", { name: el })}
            className="absolute top-1.5 left-1 rounded-full text-black/60 opacity-0 hover:bg-gray-200 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onRemove(el)}
          >
            <X className="size-[16px]" />
          </Button>
        </div>
      ))}
    </Card>
  )
}
