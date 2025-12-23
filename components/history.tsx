"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SearchIcon, FileTextIcon, DownloadIcon, TrashIcon } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { useDocuments } from "@/hooks/use-documents"

interface HistoryProps {
  onNavigate: (view: string) => void
}

export function History({ onNavigate }: HistoryProps) {
  const { t, language } = useLanguage()
  const { documents, deleteDocument } = useDocuments()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterLanguage, setFilterLanguage] = useState("all")

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || doc.category === filterCategory
    const matchesLanguage = filterLanguage === "all" || doc.language === filterLanguage
    return matchesSearch && matchesCategory && matchesLanguage
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t("history")}</h2>
        <p className="text-muted-foreground">{t("historySubtitle")}</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("searchDocuments")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allCategories")}</SelectItem>
            <SelectItem value="legal">{t("legal")}</SelectItem>
            <SelectItem value="police">{t("police")}</SelectItem>
            <SelectItem value="court">{t("court")}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterLanguage} onValueChange={setFilterLanguage}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allLanguages")}</SelectItem>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ta">தமிழ்</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {t("savedDocuments")} ({filteredDocuments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredDocuments.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">{t("noDocuments")}</p>
          ) : (
            <div className="space-y-3">
              {filteredDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <FileTextIcon className="size-5 text-primary" />
                    <div>
                      <p className="font-medium">{doc.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {doc.category} • {doc.language === "en" ? "English" : "தமிழ்"} •{" "}
                        {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onNavigate("editor")}>
                      {t("open")}
                    </Button>
                    <Button variant="outline" size="sm">
                      <DownloadIcon className="size-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => deleteDocument(doc.id)}>
                      <TrashIcon className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
