"use client"

import { useEffect, useState } from "react"

export interface Document {
  id: string
  title: string
  category: string
  content: string
  language: string
  createdAt: string
  updatedAt: string
}

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>([])

  useEffect(() => {
    const stored = localStorage.getItem("lexivo-documents")
    if (stored) {
      setDocuments(JSON.parse(stored))
    }
  }, [])

  const saveDocuments = (docs: Document[]) => {
    localStorage.setItem("lexivo-documents", JSON.stringify(docs))
    setDocuments(docs)
  }

  const addDocument = (doc: Document) => {
    const updated = [doc, ...documents]
    saveDocuments(updated)
  }

  const deleteDocument = (id: string) => {
    const updated = documents.filter((doc) => doc.id !== id)
    saveDocuments(updated)
  }

  return { documents, addDocument, deleteDocument }
}
