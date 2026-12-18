// OWNER: DEV 1 — Accepted connections list with remove connection action.
"use client"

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
      <h2 className="text-xl font-semibold text-black/90">Connections</h2>
      {connections.length === 0 && <p className="p-4 text-sm text-gray-500">Контакт нест</p>}
      <ul className="divide-y divide-gray-200">
        {connections.map((el) => (
          <li key={el.id} className="flex items-center gap-3 py-4 last:pb-0">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-break-word">
                <Link href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="text-sm text-black/60">{el.user.headline}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-full px-4"
              onClick={() => setDeleteId(el.id)}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <Modal open={deleteId !== null} onClose={closeDelete} title="Remove connection?">
        {deleteError && <p className="mb-4 text-sm text-red-600">{deleteError}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" className="rounded-full px-4" onClick={closeDelete}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={saving}
            className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
            onClick={handleDelete}
          >
            Remove
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
