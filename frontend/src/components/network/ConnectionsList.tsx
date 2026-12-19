// OWNER: DEV 1 — Accepted connections list with remove connection action.
"use client"

import { Users } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { useState } from "react"
import ProfileAvatar from "@/components/profile/ProfileAvatar"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { removeConnection } from "@/server/connections.server.actions"
import type { Connection } from "@/types"

interface ConnectionsListProps {
  connections: Connection[]
}

export default function ConnectionsList({ connections }: ConnectionsListProps) {
  const t = useTranslations("Network")
  const common = useTranslations("Common")
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState("")
  const [saving, setSaving] = useState(false)

  const closeDelete = () => {
    setDeleteError("")
    setDeleteId(null)
  }

  const handleDelete = async () => {
    setSaving(true)
    const message = await removeConnection(deleteId as number)
    setSaving(false)
    if (message) return setDeleteError(message)

    closeDelete()
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-black/90">
        <Users className="size-5 text-black/60" />
        {t("connections")}
      </h2>
      {connections.length === 0 && <p className="py-3 text-sm text-gray-500">{t("noConnections")}</p>}
      <ul className="divide-y divide-gray-200">
        {connections.map((el) => (
          <li key={el.id} className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 py-4 last:pb-0 sm:flex">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-anywhere">
                <Link className="hover:text-[#0a66c2]! hover:underline" href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="text-sm wrap-anywhere text-black/60">{el.user.headline}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="col-span-2 h-10 rounded-full px-4"
              onClick={() => setDeleteId(el.id)}
            >
              {t("remove")}
            </Button>
          </li>
        ))}
      </ul>
      <Modal open={deleteId !== null} onClose={closeDelete} title={t("removeTitle")}>
        {deleteError && <p className="mb-4 text-sm text-red-600">{deleteError}</p>}
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" className="h-10 rounded-full px-4" onClick={closeDelete}>
            {common("cancel")}
          </Button>
          <Button
            type="button"
            disabled={saving}
            className="h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            onClick={handleDelete}
          >
            {t("remove")}
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
