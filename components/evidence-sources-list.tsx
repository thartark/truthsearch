"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { SourceCard } from "@/components/source-card"
import { Globe, Search, AlertCircle } from "lucide-react"
import type { EvidenceSource, RetrieveEvidenceResponse } from "@/lib/types"

interface EvidenceSourcesListProps {
  claim: string
  claimId: string
}

function getScoreColor(score: number): string {
  if (score >= 75) return "bg-success text-success-foreground"
  if (score >= 50) return "bg-chart-3 text-warning-foreground"
  if (score >= 25) return "bg-warning text-warning-foreground"
  return "bg-destructive text-destructive-foreground"
}

function CredibilityScoreBadge({ score, label }: { score: number; label: string }) {
  const scoreColor = getScoreColor(score)
  return (
    <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <span className="text-xs text-muted-foreground">Avg. Credibility</span>
      </div>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${scoreColor}`}
      >
        {score}
      </span>
    </div>
  )
}

export function EvidenceSourcesList({ claim, claimId }: EvidenceSourcesListProps) {
  const [sources, setSources] = useState<EvidenceSource[]>([])
  const [searchQueries, setSearchQueries] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchSources() {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch("/api/retrieveEvidence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ claim, claimId }),
        })

        if (!response.ok) {
          throw new Error("Failed to retrieve evidence sources")
        }

        const data: RetrieveEvidenceResponse = await response.json()
        setSources(data.sources)
        setSearchQueries(data.search_queries)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchSources()
  }, [claim, claimId])

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Globe className="h-5 w-5 text-accent" />
            Evidence Sources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12">
            <Spinner className="h-8 w-8 text-accent" />
            <p className="mt-4 text-sm text-muted-foreground">
              Searching for evidence sources...
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Analyzing web results and generating summaries
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Globe className="h-5 w-5 text-accent" />
            Evidence Sources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <p className="mt-4 text-sm text-muted-foreground">{error}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const supportingSources = sources.filter((s) => s.stance === "supporting")
  const contradictingSources = sources.filter((s) => s.stance === "contradicting")
  const neutralSources = sources.filter((s) => s.stance === "neutral")

  // Calculate average credibility scores
  const calculateAverageScore = (sourcesArray: EvidenceSource[]) => {
    if (sourcesArray.length === 0) return 0
    const total = sourcesArray.reduce((acc, s) => acc + s.credibility_score, 0)
    return Math.round(total / sourcesArray.length)
  }

  const supportingAvgScore = calculateAverageScore(supportingSources)
  const contradictingAvgScore = calculateAverageScore(contradictingSources)

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Globe className="h-5 w-5 text-accent" />
            Evidence Sources
          </CardTitle>
          <Badge variant="outline" className="text-muted-foreground">
            {sources.length} sources found
          </Badge>
        </div>
        
        {searchQueries.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            {searchQueries.map((query, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {query}
              </Badge>
            ))}
          </div>
        )}

        {/* Average Credibility Scores */}
        {(supportingSources.length > 0 || contradictingSources.length > 0) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {supportingSources.length > 0 && (
              <CredibilityScoreBadge score={supportingAvgScore} label="Supporting" />
            )}
            {contradictingSources.length > 0 && (
              <CredibilityScoreBadge score={contradictingAvgScore} label="Contradicting" />
            )}
          </div>
        )}
      </CardHeader>
      
      <CardContent className="space-y-6">
        {supportingSources.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-success flex items-center gap-2">
              Supporting Sources
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                {supportingSources.length}
              </Badge>
            </h3>
            <div className="grid gap-3">
              {supportingSources.map((source, index) => (
                <SourceCard key={`supporting-${index}`} source={source} />
              ))}
            </div>
          </div>
        )}

        {contradictingSources.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-destructive flex items-center gap-2">
              Contradicting Sources
              <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                {contradictingSources.length}
              </Badge>
            </h3>
            <div className="grid gap-3">
              {contradictingSources.map((source, index) => (
                <SourceCard key={`contradicting-${index}`} source={source} />
              ))}
            </div>
          </div>
        )}

        {neutralSources.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              Neutral Sources
              <Badge variant="outline">
                {neutralSources.length}
              </Badge>
            </h3>
            <div className="grid gap-3">
              {neutralSources.map((source, index) => (
                <SourceCard key={`neutral-${index}`} source={source} />
              ))}
            </div>
          </div>
        )}

        {sources.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8">
            <Globe className="h-8 w-8 text-muted-foreground/50" />
            <p className="mt-4 text-sm text-muted-foreground">
              No external sources found for this claim
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
