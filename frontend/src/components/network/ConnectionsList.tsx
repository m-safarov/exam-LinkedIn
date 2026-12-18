// OWNER: DEV 1 — Accepted connections list with remove connection action.
"use client"

import { Users } from "lucide-react"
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
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6">
      <h2 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">
        <Users className="size-5 text-[#0a66c2]" />
        Connections
      </h2>
      {connections.length === 0 && <p className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center mt-1 text-sm wrap-anywhere text-slate-600">Контакт нест</p>}
      <ul className="mt-2 divide-y divide-slate-100">
        {connections.map((el) => (
          <li key={el.id} className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 py-5 last:pb-0 sm:flex
            [&_[data-slot=avatar]]:shadow-[0_2px_4px_#0a304020] [&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#4385b1,#153b65)]
            even:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#34877f,#104850)]
            nth-[3n]:[&_[data-slot=avatar-fallback]]:bg-[image:linear-gradient(145deg,#8978bc,#463367)]">
            <ProfileAvatar user={el.user} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold wrap-anywhere text-slate-900">
                <Link className="rounded-md underline-offset-4 hover:text-[#0a66c2]! hover:underline! focus-visible:ring-2 focus-visible:ring-blue-600" href={`/profile/${el.user.id}`}>
                  {el.user.firstName} {el.user.lastName}
                </Link>
              </h3>
              <p className="mt-1 text-sm wrap-anywhere text-[#526174]">{el.user.headline}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="col-span-2 h-11 rounded-xl border-slate-200 bg-white px-4 text-slate-600 shadow-sm hover:bg-red-50 hover:text-[#b42318]
                hover:border-red-100 focus-visible:ring-red-300
                duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
              onClick={() => setDeleteId(el.id)}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <Modal open={deleteId !== null} onClose={closeDelete} title="Remove connection?">
        {deleteError && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{deleteError}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <Button type="button" variant="outline" className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
            focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
            duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
            motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!" onClick={closeDelete}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={saving}
            className="h-11 rounded-xl border-red-800 bg-linear-to-b from-[#c73731] to-[#ab211b] px-5 font-semibold! text-white shadow-[0_2px_0_#881a16]
              hover:brightness-[0.94] active:shadow-none
              focus-visible:ring-red-300 duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px
              motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
            onClick={handleDelete}
          >
            Remove
          </Button>
        </div>
      </Modal>
    </Card>
  )
}
