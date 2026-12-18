// OWNER: DEV 1 — Profile skills chips section with add and remove actions.
"use client"

import { useState, type FormEvent } from "react"
import { X } from "lucide-react"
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
    <Card className="gap-0 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
      <h2 className="text-xl font-semibold text-black/90">Skills</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((el) => (
          <Badge key={el} variant="outline" className="h-auto border-gray-400 px-3 py-1 text-sm font-semibold text-black/60">
            {el}
            {isOwner && (
              <Button
                type="button"
                variant="ghost"
                aria-label={`Delete ${el}`}
                className="h-auto p-0 hover:bg-transparent hover:text-red-600"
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
          <Input aria-label="Skill" value={skill} onChange={(e) => setSkill(e.target.value)} />
          <Button
            type="submit"
            disabled={!skill.trim()}
            className="rounded-full bg-[#0a66c2] px-4 font-semibold! hover:bg-[#004182]"
          >
            Add
          </Button>
        </form>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </Card>
  )
}
