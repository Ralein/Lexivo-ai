"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SearchIcon, FileTextIcon, StarIcon } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { documentTemplates } from "@/lib/document-templates"

interface TemplatesProps {
  onNavigate: (view: string) => void
}

export function Templates({ onNavigate }: TemplatesProps) {
  const { t, language } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [favorites, setFavorites] = useState<string[]>([])

  const filteredTemplates = documentTemplates.filter((template) =>
    template.name[language].toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  const TemplateCard = ({ template }: { template: (typeof documentTemplates)[0] }) => (
    <Card className="transition-all hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <FileTextIcon className="size-5 text-primary" />
            <CardTitle className="text-lg">{template.name[language]}</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={() => toggleFavorite(template.id)} className="h-8 w-8 p-0">
            <StarIcon
              className={`size-4 ${favorites.includes(template.id) ? "fill-yellow-400 text-yellow-400" : ""}`}
            />
          </Button>
        </div>
        <CardDescription>{template.description[language]}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Button onClick={() => onNavigate("generate")} size="sm" className="flex-1">
            {t("useTemplate")}
          </Button>
          <Button variant="outline" size="sm">
            {t("preview")}
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t("templates")}</h2>
        <p className="text-muted-foreground">{t("templatesSubtitle")}</p>
      </div>

      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={t("searchTemplates")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">{t("allTemplates")}</TabsTrigger>
          <TabsTrigger value="legal">{t("legal")}</TabsTrigger>
          <TabsTrigger value="police">{t("police")}</TabsTrigger>
          <TabsTrigger value="court">{t("court")}</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="legal" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates
              .filter((t) => t.category === "legal")
              .map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="police" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates
              .filter((t) => t.category === "police")
              .map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="court" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates
              .filter((t) => t.category === "court")
              .map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
