"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wand2, Minimize2, Maximize2, RotateCcw, CheckCircle, Palette, Type, Loader2, Sparkles, X, ChevronDown, Globe, ArrowLeft, Volume2 } from "lucide-react"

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
  const [showDropdown, setShowDropdown] = useState(false)
  const [view, setView] = useState<'main' | 'languages'>('main')
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
        setView('main')
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  // Reset states when selected text changes
  useEffect(() => {
    if (!selectedText.trim()) {
      setShowPreview(false)
      setShowDropdown(false)
      setView('main')
      setPreviewText("")
    }
  }, [selectedText])

  const handleAIAction = async (action: string, actionName: string, instruction?: string) => {
    setIsProcessing(true)
    setCurrentAction(actionName)
    setShowPreview(false)
    setShowDropdown(false)
    setView('main')

    if (action === "read_aloud") {
      const synth = window.speechSynthesis
      if (synth) {
        const utterance = new SpeechSynthesisUtterance(selectedText)
        synth.cancel() // Stop any previous speech
        synth.speak(utterance)
      } else {
        alert("Text-to-speech is not supported in your browser")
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
      // toast.error("AI processing failed")
    }

    setPreviewText(processedText)
    setShowPreview(true)
    setIsProcessing(false)
  }

  const applyChange = () => {
    onApplyChange(previewText)
    setShowPreview(false)
    setShowDropdown(false)
    setPreviewText("")
    onClose()
  }

  const discardChange = () => {
    setShowPreview(false)
    setShowDropdown(false)
    setPreviewText("")
  }

  const handleClose = () => {
    setShowPreview(false)
    setShowDropdown(false)
    setPreviewText("")
    onClose()
  }

  const toggleDropdown = () => {
    if (selectedText.trim() && !disabled) {
      setShowDropdown(!showDropdown)
    }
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

  // Render content based on view
  const renderDropdownContent = () => {
    if (view === 'languages') {
      return (
        <div className="py-2 max-h-80 overflow-y-auto">
          <div className="px-2 pb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView('main')}
              className="w-full justify-start text-xs text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-3 w-3 mr-1" />
              Back to Tools
            </Button>
          </div>
          <div className="px-4 pb-2">
            <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Select Language</h4>
          </div>
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => handleAIAction("translate", `Translating to ${lang}`, lang)}
              className="w-full flex items-center px-4 py-2 text-left hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Globe className="mr-3 h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{lang}</span>
            </button>
          ))}
        </div>
      )
    }

    return (
      <div className="py-2 max-h-80 overflow-y-auto">
        {aiOptions.map((option, index) => {
          const IconComponent = option.icon
          return (
            <button
              key={option.id}
              onClick={() => {
                if (option.id === 'translate') {
                  setView('languages')
                } else {
                  handleAIAction(option.id, option.label)
                }
              }}
              className="w-full flex items-start px-4 py-3 text-left hover:bg-accent hover:text-accent-foreground transition-colors group"
            >
              <IconComponent className={`mr-3 h-4 w-4 mt-0.5 ${option.color} group-hover:text-accent-foreground transition-transform group-hover:scale-110`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground group-hover:text-accent-foreground">
                  {option.label}
                </p>
                <p className="text-xs text-muted-foreground mt-1 group-hover:text-accent-foreground/80">
                  {option.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  {/* AI Options */ }
  { renderDropdownContent() }
  if (isProcessing) {
    return (
      <div className="flex items-center space-x-2 bg-muted/50 rounded-lg px-3 py-1.5">
        <Loader2 className="h-3 w-3 animate-spin text-primary" />
        <span className="text-xs font-medium text-muted-foreground">{currentAction}...</span>
      </div>
    )
  }

  // Show preview state
  if (showPreview) {
    return (
      <div className="flex items-center space-x-2 bg-primary/5 border border-primary/20 rounded-lg p-3 max-w-md">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
              <Sparkles className="mr-1 h-2 w-2" />
              AI Suggestion
            </Badge>
          </div>
          <div className="max-h-24 overflow-y-auto">
            <p className="text-sm text-foreground leading-relaxed">{previewText}</p>
          </div>
        </div>
        <div className="flex flex-col space-y-1">
          <Button onClick={applyChange} size="sm" className="h-7 px-2 text-xs">
            <CheckCircle className="mr-1 h-3 w-3" />
            Apply
          </Button>
          <Button onClick={discardChange} variant="outline" size="sm" className="h-7 px-2 text-xs bg-transparent">
            Discard
          </Button>
        </div>
      </div>
    )
  }

  // Main AI Tools Button with Dropdown
  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="outline"
        size="sm"
        disabled={disabled || !selectedText.trim()}
        className="h-8 px-3 bg-background hover:bg-primary/5 border-primary/20 text-primary hover:text-primary"
        onClick={toggleDropdown}
      >
        <Wand2 className="h-3 w-3 mr-1" />
        <span className="text-xs font-medium">AI Tools</span>
        <ChevronDown className={`h-3 w-3 ml-1 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
      </Button>

      {/* Dropdown Menu */}
      {showDropdown && selectedText.trim() && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-popover text-popover-foreground border border-border rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in-0 slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-foreground">AI Writing Tools</h3>
                <p className="text-xs text-muted-foreground mt-1 truncate max-w-[200px]">
                  "{selectedText.length > 40 ? `${selectedText.substring(0, 40)}...` : selectedText}"
                </p>
              </div>
              <Button
                onClick={handleClose}
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 hover:bg-muted"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* AI Options */}
          {renderDropdownContent()}

          {/* Footer */}
          <div className="px-4 py-3 border-t border-border bg-muted/30">
            <p className="text-xs text-muted-foreground flex items-center">
              <Sparkles className="h-3 w-3 mr-1" />
              Select text and choose an AI action
            </p>
          </div>
        </div>
      )}
    </div>
  )
}