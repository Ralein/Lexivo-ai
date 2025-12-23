"use client"

import type { ReactNode } from "react"
import { EditorContext } from "./context"
import { useEditorLogic } from "./use-editor-logic"

export function EditorProvider({ children }: { children: ReactNode }) {
  const editorState = useEditorLogic()

  return <EditorContext.Provider value={editorState}>{children}</EditorContext.Provider>
}
