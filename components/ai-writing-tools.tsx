"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Wand2, Minimize2, Maximize2, RotateCcw, CheckCircle, Palette, Type, Loader2, Sparkles, ChevronDown, Globe, ArrowLeft, Volume2, X } from "lucide-react"

interface AIWritingToolsProps {
  selectedText: string
  onApplyChange: (newText: string) => void
  onClose: () => void
  disabled?: boolean
  position?: { x: number; y: number } | null
}

export function AIWritingTools({
  selectedText,
  onApplyChange,
  onClose,
  disabled = false,
  position = null,
}: AIWritingToolsProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentAction, setCurrentAction] = useState("")
  const [previewText, setPreviewText] = useState("")
  const [showPreview, setShowPreview] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [view, setView] = useState<'main' | 'languages'>('main')
  const { toast } = useToast()

  // Reset states when selected text changes or dropdown closes
  useEffect(() => {
    if (!selectedText.trim()) {
      setShowPreview(false)
      setIsOpen(false)
      setView('main')
      setPreviewText("")
    }
  }, [selectedText])

  const handleAIAction = async (action: string, actionName: string, instruction?: string) => {
    setIsProcessing(true)
    setCurrentAction(actionName)
    setShowPreview(false)
    setIsOpen(false)
    setView('main')

    if (action === "read_aloud") {
      const synth = window.speechSynthesis
      if (synth) {
        const utterance = new SpeechSynthesisUtterance(selectedText)
        synth.cancel() // Stop any previous speech
        synth.speak(utterance)
      } else {
        toast({
          variant: "destructive",
          title: "Not Supported",
          description: "Text-to-speech is not supported in your browser",
        })
      }
      setIsProcessing(false)
      return
    }

    let processedText = selectedText

    try {
      const response = await fetch("/api/ai/edit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: selectedText,
          action,
          instruction,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to process text")
      }

      const data = await response.json()
      processedText = data.text
    } catch (error) {
      console.error("AI Edit error:", error)
      processedText = selectedText // Fallback to original
      toast({
        variant: "destructive",
        title: "AI Processing Failed",
        description: error instanceof Error ? error.message : "Something went wrong",
      })
    }

    setPreviewText(processedText)
    setShowPreview(true)
    setIsProcessing(false)
  }

  const applyChange = () => {
    onApplyChange(previewText)
    setShowPreview(false)
    setPreviewText("")
    onClose()
  }

  const discardChange = () => {
    setShowPreview(false)
    setPreviewText("")
  }

  // AI Tools Options
  const aiOptions = [
    {
      id: "grammar",
      label: "Fix Grammar & Spelling",
      icon: CheckCircle,
      color: "text-green-500",
      description: "Correct grammatical errors and spelling mistakes"
    },
    {
      id: "read_aloud",
      label: "Read Aloud",
      icon: Volume2,
      color: "text-cyan-500",
      description: "Listen to the selected text"
    },
    {
      id: "concise",
      label: "Make Concise",
      icon: Minimize2,
      color: "text-blue-500",
      description: "Shorten text while preserving meaning"
    },
    {
      id: "elaborate",
      label: "Elaborate & Expand",
      icon: Maximize2,
      color: "text-purple-500",
      description: "Add more detail and context"
    },
    {
      id: "rephrase",
      label: "Rephrase",
      icon: RotateCcw,
      color: "text-orange-500",
      description: "Rewrite using different words"
    },
    {
      id: "legal_tone",
      label: "Convert to Legal Tone",
      icon: Palette,
      color: "text-indigo-500",
      description: "Transform to formal legal language"
    },
    {
      id: "plain_tone",
      label: "Convert to Plain Language",
      icon: Type,
      color: "text-teal-500",
      description: "Simplify complex legal jargon"
    },
    {
      id: "translate",
      label: "Translate",
      icon: Globe,
      color: "text-pink-500",
      description: "Translate text to another language"
    }
  ]

  const languages = [
    "Tamil", "English", "Spanish", "French", "German",
    "Hindi", "Chinese", "Japanese", "Korean", "Arabic", "Tagalog"
  ]

  if (isProcessing) {
    return (
      <div className="flex items-center space-x-2 bg-muted/50 rounded-lg px-3 py-1.5 border border-border">
        <Loader2 className="h-3 w-3 animate-spin text-primary" />
        <span className="text-xs font-medium text-muted-foreground">{currentAction}...</span>
      </div>
    )
  }

  if (showPreview) {
    return (
      <div className="flex items-center space-x-2 bg-primary/5 border border-primary/20 rounded-lg p-2 max-w-md animate-in fade-in zoom-in-95 duration-200">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <Badge variant="secondary" className="h-5 bg-primary/10 text-primary text-[10px] px-1.5">
              <Sparkles className="mr-1 h-2 w-2" />
              Suggestion
            </Badge>
          </div>
          <div className="max-h-24 overflow-y-auto custom-scrollbar">
            <p className="text-xs text-foreground leading-relaxed px-1">{previewText}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <Button onClick={applyChange} size="sm" className="h-6 px-2 text-[10px]">
            Apply
          </Button>
          <Button onClick={discardChange} variant="ghost" size="sm" className="h-6 px-2 text-[10px] hover:bg-destructive/10 hover:text-destructive">
            Discard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-block" tabIndex={0}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                disabled={disabled || !selectedText.trim()}
                className="h-8 px-3 bg-background hover:bg-primary/5 border-primary/20 text-primary hover:text-primary transition-all duration-200"
              >
                <Wand2 className="h-3 w-3 mr-1" />
                <span className="text-xs font-medium">AI Tools</span>
                <ChevronDown className={`h-3 w-3 ml-1 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
              </Button>
            </DropdownMenuTrigger>
          </span>
        </TooltipTrigger>
        {!selectedText.trim() && (
          <TooltipContent side="bottom" className="text-xs">
            <p>Select text to use AI tools</p>
          </TooltipContent>
        )}
      </Tooltip>

      <DropdownMenuContent align="start" className="w-64 p-2 z-50">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground px-2 py-1.5 mb-1 border-b border-border bg-muted/30 -mx-2 -mt-2 rounded-t-lg">
          {view === 'languages' ? 'Select Language' : 'AI Writing Tools'}
        </DropdownMenuLabel>

        {view === 'main' ? (
          <div className="grid gap-1">
            {aiOptions.map((option) => (
              <DropdownMenuItem
                key={option.id}
                onClick={(e) => {
                  if (option.id === 'translate') {
                    e.preventDefault()
                    setView('languages')
                  } else {
                    handleAIAction(option.id, option.label)
                  }
                }}
                className="flex items-start gap-3 p-2 cursor-pointer focus:bg-accent focus:text-accent-foreground group"
              >
                <div className={`mt-0.5 p-1 rounded-md bg-muted group-hover:bg-background transition-colors`}>
                  <option.icon className={`h-3 w-3 ${option.color}`} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-[10px] text-muted-foreground group-hover:text-muted-foreground/80">{option.description}</span>
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        ) : (
          <div className="grid gap-1 max-h-64 overflow-y-auto custom-scrollbar">
            <DropdownMenuItem
              onClick={() => setView('main')}
              className="flex items-center gap-2 p-2 mb-1 cursor-pointer font-medium text-xs text-muted-foreground focus:text-foreground"
            >
              <ArrowLeft className="h-3 w-3" />
              Back to Tools
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {languages.map((lang) => (
              <DropdownMenuItem
                key={lang}
                onClick={() => handleAIAction("translate", `Translating to ${lang}`, lang)}
                className="flex items-center gap-2 p-2 cursor-pointer"
              >
                <Globe className="h-3 w-3 text-muted-foreground" />
                <span className="text-sm">{lang}</span>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}