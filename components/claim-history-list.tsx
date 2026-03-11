"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ArrowRight, Trash2, Loader2, Zap, Gauge, Microscope } from "lucide-react"
import type { ClaimHistoryItem, ResearchDepth } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const depthIcons: Record<ResearchDepth, React.ComponentType<{ className?: string }>> = {
  quick: Zap,
  standard: Gauge,
  deep: Microscope,
}

function getConfidenceColor(score: number): string {
  if (score >= 75) return "bg-success text-success-foreground"
  if (score >= 50) return "bg-chart-3 text-warning-foreground"
  if (score >= 25) return "bg-warning text-warning-foreground"
  return "bg-destructive text-destructive-foreground"
}

export function ClaimHistoryList() {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data, error, isLoading, mutate } = useSWR<{
    claims: ClaimHistoryItem[]
    total: number
    hasMore: boolean
  }>("/api/claims?limit=50", fetcher)

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await fetch(`/api/claims?id=${id}`, { method: "DELETE" })
      mutate()
    } catch (error) {
      console.error("Failed to delete claim:", error)
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-sm text-destructive">Failed to load history</p>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => mutate()}>
          Retry
        </Button>
      </div>
    )
  }

  if (!data?.claims || data.claims.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-4">
          <Gauge className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <h3 className="mt-4 font-medium text-foreground">No history yet</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Your analyzed claims will appear here. Start by analyzing a claim to build your history.
        </p>
        <Link href="/search">
          <Button className="mt-4" size="sm">
            Analyze a Claim
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {data.claims.map((claim) => {
        const DepthIcon = depthIcons[claim.research_depth as ResearchDepth] || Gauge
        return (
          <Card
            key={claim.id}
            className="bg-secondary/30 border-border transition-colors hover:bg-secondary/50"
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link href={`/claim/${claim.id}`} className="group">
                    <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                      {claim.claim}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                    {claim.claim_summary}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="gap-1 text-xs">
                      <DepthIcon className="h-3 w-3" />
                      {claim.research_depth || "standard"}
                    </Badge>
                    <span
                      className={`flex h-5 items-center justify-center rounded px-2 text-xs font-medium ${getConfidenceColor(claim.confidence_score)}`}
                    >
                      {claim.confidence_score}%
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {claim.source_count || 0} sources
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(claim.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/claim/${claim.id}`}>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        disabled={deletingId === claim.id}
                      >
                        {deletingId === claim.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-card border-border">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-foreground">Delete Claim</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground">
                          Are you sure you want to delete this claim? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="bg-secondary text-foreground border-border">
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(claim.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
