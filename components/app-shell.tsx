"use client"

import { useState } from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  FileTextIcon,
  LayoutDashboardIcon,
  FileIcon,
  PlusCircleIcon,
  ClockIcon,
  SettingsIcon,
  ScaleIcon,
  ShieldIcon,
  LandmarkIcon,
  MoonIcon,
  SunIcon,
  LanguagesIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dashboard } from "@/components/dashboard"
import { Templates } from "@/components/templates"
import { Generator } from "@/components/generator"
import { Editor } from "@/components/editor"
import { History } from "@/components/history"
import { Settings } from "@/components/settings"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/hooks/use-theme"
import { useLanguage } from "@/hooks/use-language"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function AppShell() {
  const [activeView, setActiveView] = useState<{ view: string; data?: any }>({ view: "dashboard" })
  const { theme, toggleTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()

  const menuItems = [
    { id: "dashboard", icon: LayoutDashboardIcon, label: t("dashboard") },
    { id: "templates", icon: FileIcon, label: t("templates") },
    { id: "generate", icon: PlusCircleIcon, label: t("generate") },
    { id: "editor", icon: FileTextIcon, label: t("editor") },
    { id: "history", icon: ClockIcon, label: t("history") },
    { id: "settings", icon: SettingsIcon, label: t("settings") },
  ]

  const handleNavigate = (view: string, data?: any) => {
    setActiveView({ view, data })
  }

  const renderView = () => {
    switch (activeView.view) {
      case "dashboard":
        return <Dashboard onNavigate={handleNavigate} />
      case "templates":
        return <Templates onNavigate={handleNavigate} />
      case "generate":
        return <Generator onNavigate={handleNavigate} initialData={activeView.data} />
      case "editor":
        return <Editor initialData={activeView.data} />
      case "history":
        return <History onNavigate={handleNavigate} />
      case "settings":
        return <Settings />
      default:
        return <Dashboard onNavigate={handleNavigate} />
    }
  }

  return (
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader className="border-b border-sidebar-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ScaleIcon className="size-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-sidebar-foreground">Lexivo AI</h1>
              <p className="text-xs text-muted-foreground">{t("tagline")}</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton isActive={activeView.view === item.id} onClick={() => handleNavigate(item.id)}>
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <Separator className="my-4" />

          <div className="px-4">
            <h3 className="mb-2 text-xs font-semibold text-muted-foreground">{t("categories")}</h3>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ScaleIcon className="size-4" />
                  <span>{t("legal")}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ShieldIcon className="size-4" />
                  <span>{t("police")}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <LandmarkIcon className="size-4" />
                  <span>{t("court")}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </div>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border">
          <div className="flex items-center justify-between px-4 py-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="h-8 w-8 p-0">
              {theme === "dark" ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => toggleLanguage()} className="h-8 px-2">
              <LanguagesIcon className="size-4 mr-2" />
              <span className="text-xs">{language === "en" ? "EN" : "தமிழ்"}</span>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
          <SidebarTrigger />
          <div className="flex-1" />
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Alert className="mb-6 border-amber-500/50 bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-100">
            <AlertDescription className="text-sm">{t("disclaimer")}</AlertDescription>
          </Alert>
          {renderView()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
