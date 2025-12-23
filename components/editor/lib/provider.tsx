"use client"

import type { ReactNode } from "react"
import { EditorContext } from "./context"
import { useEditorLogic } from "./use-editor-logic"

export function EditorProvider({ children, initialData }: { children: ReactNode; initialData?: any }) {
  const editorState = useEditorLogic(initialData)

  return <EditorContext.Provider value={editorState}>{children}</EditorContext.Provider>
}
