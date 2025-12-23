"use client"

import { Button } from "@/components/ui/button"
import { SaveIcon, SearchIcon } from "lucide-react"
import { useEditorContext } from "../lib/context"

export function EditorHeader() {
  const { handleSave, setShowSearch, showSearch, generateSummary } = useEditorContext()

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Smart Editor</h1>
        <p className="text-muted-foreground">AI-powered legal document editor</p>
      </div>
      <div className="flex items-center space-x-3">
        <Button variant="outline" onClick={() => setShowSearch(!showSearch)}>
          <SearchIcon className="h-4 w-4 mr-2" />
          {showSearch ? "Hide" : "Search"}
        </Button>
        <Button variant="outline" onClick={generateSummary}>
          Summary
        </Button>
        <Button onClick={handleSave}>
          <SaveIcon className="h-4 w-4 mr-2" />
          Save
        </Button>
      </div>
    </div>
  )
}
