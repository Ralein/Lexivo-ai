"use client"

import { createContext, useContext } from "react"
import type { Editor } from "@tiptap/react"

interface EditorContextType {
  editor: Editor | null
  templateData: any
  selectedText: string
  documentTitle: string
  setDocumentTitle: (title: string) => void
  validationIssues: string[]
  documentId: string
  searchTerm: string
  setSearchTerm: (term: string) => void
  replaceTerm: string
  setReplaceTerm: (term: string) => void
  showSearch: boolean
  setShowSearch: (show: boolean) => void
  currentFont: string
  setCurrentFont: (font: string) => void
  currentFontSize: string
  setCurrentFontSize: (size: string) => void
  versionHistory: any[]
  showVersionHistory: boolean
  setShowVersionHistory: (show: boolean) => void
  showPreview: boolean
  setShowPreview: (show: boolean) => void
  loadVersionHistory: (docId: string) => void
  saveVersion: (htmlContent: string, textContent: string, type?: "manual" | "auto-save") => void
  restoreVersion: (version: any) => void
  deleteVersion: (versionId: string) => void
  formatTimestamp: (timestamp: string) => string
  generateInitialContent: (data: any) => void
  validateDocument: (text: string) => void
  formatText: (format: string) => void
  handleSearch: () => void
  handleReplace: () => void
  handleAIChange: (newText: string) => void
  handleSave: () => void
  generateSummary: () => void
  handleTextToSpeech: () => void
  handleVoiceTyping: () => void
  isSpeaking: boolean
  isListening: boolean
  exportDocument: (format: string) => void
  handlePreview: () => void
  handlePrint: () => void
  getWordCount: () => number
  getCharCount: () => number
  getParagraphCount: () => number
  setSelectedText: (text: string) => void
}

const EditorContext = createContext<EditorContextType | undefined>(undefined)

export function useEditorContext() {
  const context = useContext(EditorContext)
  if (!context) {
    throw new Error("useEditorContext must be used within EditorProvider")
  }
  return context
}

export { EditorContext }
