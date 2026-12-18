// OWNER: DEV 2 — Post composer trigger and modal for creating a new feed post.
"use client"

import { useState, type FormEvent } from "react"
import Modal from "@/components/ui/Modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createPost } from "@/server/posts.server.actions"

export default function CreatePost() {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const closePost = () => {
    setError("")
    setOpen(false)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSaving(true)
    const message = await createPost(new FormData(e.currentTarget))
    setSaving(false)
    if (message) return setError(message)

    closePost()
  }

  return (
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <Button
        type="button"
        variant="outline"
        className="justify-start rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        onClick={() => setOpen(true)}
      >
        Start a post
      </Button>
      <Modal open={open} onClose={() => !saving && closePost()} title="Start a post">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <Label htmlFor="post-text">Post text</Label>
            <Textarea id="post-text" name="text" required minLength={1} />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="post-image">Image URL</Label>
            <Input id="post-image" name="imageUrl" />
          </div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" className="rounded-full px-4" disabled={saving} onClick={closePost}>
              Cancel
            </Button>
            <Button type="submit" className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]" disabled={saving}>
              Post
            </Button>
          </div>
        </form>
      </Modal>
    </Card>
  )
}
