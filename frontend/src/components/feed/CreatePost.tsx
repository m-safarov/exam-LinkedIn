// OWNER: DEV 2 — Post composer trigger and modal for creating a new feed post.
"use client"

import { ArrowRight, SquarePen } from "lucide-react"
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
    <Card className="relative gap-0 rounded-[20px] border border-[#cbddeb] bg-[#dfeef8] p-3 shadow-[inset_0_1px_0_white,0_3px_8px_#1b45670a] ring-0
      sm:px-6 sm:py-5 bg-[image:linear-gradient(105deg,#b3d8ef,#edf6fb_42%,#dbecf9_65%,#a9cbeb)] before:pointer-events-none
      before:absolute before:inset-0 before:z-0
      before:bg-[image:repeating-linear-gradient(123deg,#ffffffae_0px,#ffffff45_3px,#4276b015_23px,#245e9c44_27px,#c6e2f8_28px)]
      before:[mask-image:linear-gradient(95deg,black,transparent_26%,transparent_65%,black)] after:pointer-events-none
      after:absolute after:inset-0 after:z-0 after:bg-[image:linear-gradient(160deg,#ffffff80,transparent_44%,#177eb735)]
      motion-safe:after:transition-opacity motion-safe:after:duration-300 focus-within:after:opacity-0">
      <Button
        type="button"
        variant="outline"
        className="group relative z-[1] h-auto min-h-14 w-full justify-start gap-3 rounded-2xl border-white bg-white px-3 py-2 text-base!
          font-semibold! text-[#10243e]! shadow-[0_2px_4px_#124b7615,0_10px_24px_-9px_#15477747]
          hover:border-blue-300 hover:bg-white hover:text-[#0a66c2]! focus-visible:ring-2 focus-visible:ring-blue-600
          focus-visible:ring-offset-2 duration-200 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
          motion-reduce:transition-none motion-reduce:active:translate-none!"
        onClick={() => setOpen(true)}
      >
        <SquarePen className="size-9 p-2 shrink-0 rounded-2xl border border-white bg-linear-to-br from-white via-sky-50 to-blue-200 text-[#0960aa]
          shadow-[inset_0_-2px_4px_#0267c01c,0_0_0_1px_#c9daee,0_3px_0_#bfd4e8,0_8px_12px_-5px_#0b427439]
          motion-safe:transition-transform motion-safe:group-hover:rotate-[-4deg]" />
        Start a post
        <ArrowRight className="ml-auto mr-1 size-5 text-[#0a66c2] motion-safe:transition-transform motion-safe:group-hover:translate-x-[3px]" />
      </Button>
      <Modal open={open} onClose={() => !saving && closePost()} title="Start a post">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-1.5 text-slate-800 focus-within:text-[#0757a7] [&_label]:font-semibold">
            <Label htmlFor="post-text">Post text</Label>
            <Textarea className="min-h-28 max-h-[42dvh] min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900
              shadow-[inset_0_2px_3px_#132c4e0a] transition-[background-color,border-color,box-shadow] duration-[160ms]
              focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 motion-reduce:transition-none" id="post-text" name="text" required minLength={1} />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 text-slate-800 focus-within:text-[#0757a7] [&_label]:font-semibold">
            <Label htmlFor="post-image">Image URL</Label>
            <Input className="h-11 min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900 shadow-[inset_0_2px_3px_#132c4e0a]
              transition-[background-color,border-color,box-shadow] duration-[160ms] focus-visible:border-[#0a66c2]! focus-visible:bg-white
              focus-visible:ring-blue-100 motion-reduce:transition-none" id="post-image" name="imageUrl" />
          </div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
          <div className="flex flex-wrap justify-end gap-3">
            <Button
              type="button" variant="outline"
              className="h-11 rounded-xl border-slate-300 bg-white px-4 font-medium! text-slate-700 shadow-xs hover:bg-slate-50 active:shadow-none
                focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150
                ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
              disabled={saving} onClick={closePost}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-5 text-white font-semibold!
                shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
                active:shadow-[inset_0_2px_5px_#002f6659] disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100
                disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none focus-visible:border-blue-700 focus-visible:ring-2
                focus-visible:ring-blue-600 focus-visible:ring-offset-2 duration-150 ease-out active:duration-[80ms]
                motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px! motion-safe:active:scale-[0.98]
                motion-reduce:transition-none motion-reduce:active:translate-none!"
              disabled={saving}
            >
              Post
            </Button>
          </div>
        </form>
      </Modal>
    </Card>
  )
}
