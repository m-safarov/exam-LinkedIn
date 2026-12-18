// OWNER: DEV 1 — Profile skills chips section with add and remove actions.
"use client"

import { useState, type FormEvent } from "react"
import { Plus, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { addSkill, deleteSkill } from "@/server/users.server.actions"

interface SkillsSectionProps {
  skills: string[]
  isOwner: boolean
}

export default function SkillsSection({ skills, isOwner }: SkillsSectionProps) {
  const [skill, setSkill] = useState("")
  const [error, setError] = useState("")

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault()
    const message = await addSkill(skill)
    setError(message ?? "")
    if (!message) setSkill("")
  }

  const handleDelete = async (item: string) => {
    const message = await deleteSkill(item)
    setError(message ?? "")
  }

  return (
    <Card className="gap-0 rounded-2xl border border-[#dce2e8] bg-white p-5 text-slate-900 shadow-[0_1px_2px_#182f4810,0_4px_12px_-8px_#182f4824] ring-0
      md:p-6">
      <h2 className="text-lg font-semibold tracking-tight text-[#10243e] md:text-xl">Skills</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((el) => (
          <Badge key={el} variant="outline" className="h-auto max-w-[100%] gap-1 rounded-lg border-transparent bg-[#edf3f8] px-3 py-1.5 text-sm font-medium whitespace-normal wrap-anywhere
            text-[#294b66] motion-reduce:transition-none">
            {el}
            {isOwner && (
              <Button
                type="button"
                variant="ghost"
                aria-label={`Delete ${el}`}
                className="size-7 rounded-full p-0 text-[#456381] hover:bg-red-50 hover:text-[#b42318] hover:border-red-100 focus-visible:ring-red-300
                  duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
                  motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
                onClick={() => handleDelete(el)}
              >
                <X className="size-[16px]" />
              </Button>
            )}
          </Badge>
        ))}
      </div>
      {isOwner && (
        <form onSubmit={handleAdd} className="mt-4 flex items-center gap-2">
          <Input className="h-11 min-w-0 rounded-xl! border-slate-300! bg-[#f9fbfd] px-3! text-base! text-slate-900 shadow-[inset_0_2px_3px_#132c4e0a]
            transition-[background-color,border-color,box-shadow] duration-[160ms] focus-visible:border-[#0a66c2]! focus-visible:bg-white
            focus-visible:ring-blue-100 motion-reduce:transition-none" aria-label="Skill" value={skill} onChange={(e) => setSkill(e.target.value)} />
          <Button
            type="submit"
            disabled={!skill.trim()}
            className="h-11 rounded-xl border-[#0653a2] bg-linear-to-b from-[#0a69c6] to-[#0756ac] px-3 sm:px-5 text-white font-semibold!
              shadow-[inset_0_1px_0_#ffffff55,0_2px_0_#03468d,0_5px_10px_-3px_#055eb248] hover:brightness-[0.94]
              active:shadow-[inset_0_2px_5px_#002f6659]
              disabled:border-slate-200 disabled:bg-none disabled:bg-slate-100 disabled:text-slate-600 disabled:opacity-100 disabled:shadow-none
              focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
              duration-150 ease-out active:duration-[80ms] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-px!
              motion-safe:active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:translate-none!"
          >
            <Plus />
            Add
          </Button>
        </form>
      )}
      {error && <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 wrap-anywhere text-[#99251d]">{error}</p>}
    </Card>
  )
}
