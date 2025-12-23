"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileTextIcon, PlusCircleIcon, ClockIcon } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { useDocuments } from "@/hooks/use-documents"

interface DashboardProps {
  onNavigate: (view: string) => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { t } = useLanguage()
  const { documents } = useDocuments()

  const recentDocuments = documents.slice(0, 5)

  const stats = [
    { label: t("totalDocuments"), value: documents.length, icon: FileTextIcon },
    {
      label: t("thisMonth"),
      value: documents.filter((d) => {
        const date = new Date(d.createdAt)
        const now = new Date()
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
      }).length,
      icon: PlusCircleIcon,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t("welcome")}</h2>
        <p className="text-muted-foreground">{t("dashboardSubtitle")}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{t("quickActions")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button onClick={() => onNavigate("generate")} className="w-full justify-start">
              <PlusCircleIcon className="mr-2 size-4" />
              {t("generateNewDocument")}
            </Button>
            <Button onClick={() => onNavigate("templates")} variant="outline" className="w-full justify-start">
              <FileTextIcon className="mr-2 size-4" />
              {t("browseTemplates")}
            </Button>
            <Button onClick={() => onNavigate("history")} variant="outline" className="w-full justify-start">
              <ClockIcon className="mr-2 size-4" />
              {t("viewHistory")}
            </Button>
          </CardContent>
        </Card>

        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("recentDocuments")}</CardTitle>
          <CardDescription>{t("recentDocumentsSubtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          {recentDocuments.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("noDocuments")}</p>
          ) : (
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <FileTextIcon className="size-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.category} • {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => onNavigate("editor")}>
                    {t("open")}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
