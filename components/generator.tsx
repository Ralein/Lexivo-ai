"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2Icon, SparklesIcon } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { useDocuments } from "@/hooks/use-documents"
import { documentTemplates } from "@/lib/document-templates"

interface GeneratorProps {
  onNavigate: (view: string) => void
}

export function Generator({ onNavigate }: GeneratorProps) {
  const { t, language } = useLanguage()
  const { addDocument } = useDocuments()
  const [category, setCategory] = useState<string>("")
  const [documentType, setDocumentType] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})

  const availableTemplates = category ? documentTemplates.filter((template) => template.category === category) : []

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newDoc = {
      id: Date.now().toString(),
      title: documentType || "Untitled Document",
      category: category || "legal",
      content: `Generated ${documentType} document content...`,
      language,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    addDocument(newDoc)
    setIsGenerating(false)
    onNavigate("editor")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t("generate")}</h2>
        <p className="text-muted-foreground">{t("generateSubtitle")}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SparklesIcon className="size-5 text-primary" />
            {t("documentGenerator")}
          </CardTitle>
          <CardDescription>{t("fillDetails")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="category">{t("selectCategory")}</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category">
                  <SelectValue placeholder={t("selectCategory")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="legal">{t("legal")}</SelectItem>
                  <SelectItem value="police">{t("police")}</SelectItem>
                  <SelectItem value="court">{t("court")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {category && (
              <div className="grid gap-2">
                <Label htmlFor="documentType">{t("selectDocumentType")}</Label>
                <Select value={documentType} onValueChange={setDocumentType}>
                  <SelectTrigger id="documentType">
                    <SelectValue placeholder={t("selectDocumentType")} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {documentType && (
            <Tabs defaultValue="basic">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="basic">{t("basicInfo")}</TabsTrigger>
                <TabsTrigger value="details">{t("details")}</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">{t("fullName")}</Label>
                  <Input
                    id="name"
                    placeholder={t("enterFullName")}
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">{t("address")}</Label>
                  <Textarea
                    id="address"
                    placeholder={t("enterAddress")}
                    value={formData.address || ""}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="date">{t("date")}</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date || ""}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="details">{t("additionalDetails")}</Label>
                  <Textarea
                    id="details"
                    placeholder={t("enterAdditionalDetails")}
                    rows={8}
                    value={formData.details || ""}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  />
                </div>
              </TabsContent>
            </Tabs>
          )}

          <Button
            onClick={handleGenerate}
            disabled={!category || !documentType || isGenerating}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2Icon className="mr-2 size-4 animate-spin" />
                {t("generating")}
              </>
            ) : (
              <>
                <SparklesIcon className="mr-2 size-4" />
                {t("generateDocument")}
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
