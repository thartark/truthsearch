"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Loader2 } from "lucide-react"
import { ResearchDepthSelector } from "@/components/research-depth-selector"
import type { ResearchDepth } from "@/lib/types"

export function ClaimInput() {
  const [claim, setClaim] = useState("")
  const [researchDepth, setResearchDepth] = useState<ResearchDepth>("standard")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!claim.trim()) {
      setError("Please enter a claim to analyze")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/analyzeClaim", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          claim: claim.trim(),
          research_depth: researchDepth,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to analyze claim")
      }

      const data = await response.json()
      router.push(`/claim/${data.id}`)
    } catch {
      setError("Failed to analyze claim. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="space-y-4">
        <div className="relative">
          <Textarea
            placeholder="Electric cars are worse for the environment than gasoline cars"
            value={claim}
            onChange={(e) => {
              setClaim(e.target.value)
              setError(null)
            }}
            className="min-h-[140px] resize-none bg-card border-border text-foreground placeholder:text-muted-foreground text-base leading-relaxed"
            disabled={isLoading}
          />
        </div>

        <ResearchDepthSelector
          value={researchDepth}
          onChange={setResearchDepth}
          disabled={isLoading}
        />
        
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full gap-2"
          disabled={isLoading || !claim.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              Analyze Claim
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
