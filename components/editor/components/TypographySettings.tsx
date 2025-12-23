"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Type } from "lucide-react"
import { useEditorContext } from "../lib/context"

export function TypographySettings() {
  const { currentFont, setCurrentFont, currentFontSize, setCurrentFontSize } = useEditorContext()

  return (
    <Card className="shadow-lg border-0 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center">
          <div className="p-2 bg-primary/10 rounded-lg mr-3">
            <Type className="h-5 w-5 text-primary" />
          </div>
          Typography
        </CardTitle>
        <p className="text-sm text-muted-foreground">Customize document appearance</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Font Family</label>
            <Badge variant="outline" className="text-xs">
              {currentFont}
            </Badge>
          </div>
          <Select value={currentFont} onValueChange={setCurrentFont}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Inter">Inter</SelectItem>
              <SelectItem value="Arial">Arial</SelectItem>
              <SelectItem value="Times New Roman">Times New Roman</SelectItem>
              <SelectItem value="Georgia">Georgia</SelectItem>
              <SelectItem value="Helvetica">Helvetica</SelectItem>
              <SelectItem value="Roboto">Roboto</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Font Size</label>
            <Badge variant="outline" className="text-xs">
              {currentFontSize}px
            </Badge>
          </div>
          <Select value={currentFontSize} onValueChange={setCurrentFontSize}>
            <SelectTrigger className="h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12">12px - Small</SelectItem>
              <SelectItem value="14">14px - Regular</SelectItem>
              <SelectItem value="16">16px - Medium</SelectItem>
              <SelectItem value="18">18px - Large</SelectItem>
              <SelectItem value="20">20px - X-Large</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
