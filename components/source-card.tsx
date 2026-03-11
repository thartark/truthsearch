"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ExternalLink, Info } from "lucide-react"
import type { EvidenceSource } from "@/lib/types"

interface SourceCardProps {
  source: EvidenceSource
}

function getScoreColor(score: number): string {
  if (score >= 75) return "bg-success text-success-foreground"
  if (score >= 50) return "bg-chart-3 text-warning-foreground"
  if (score >= 25) return "bg-warning text-warning-foreground"
  return "bg-destructive text-destructive-foreground"
}

function getScoreBorderColor(score: number): string {
  if (score >= 75) return "border-success/30"
  if (score >= 50) return "border-chart-3/30"
  if (score >= 25) return "border-warning/30"
  return "border-destructive/30"
}

const stanceConfig = {
  supporting: {
    label: "Supporting",
    className: "bg-success/10 text-success border-success/20",
  },
  contradicting: {
    label: "Contradicting",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
  neutral: {
    label: "Neutral",
    className: "bg-muted text-muted-foreground border-border",
  },
}

export function SourceCard({ source }: SourceCardProps) {
  const stance = stanceConfig[source.stance]
  const scoreColor = getScoreColor(source.credibility_score)
  const scoreBorderColor = getScoreBorderColor(source.credibility_score)

  return (
    <Card className="group transition-all duration-200 hover:border-accent/50 hover:bg-card/80">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={stance.className}>
                {stance.label}
              </Badge>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className={`cursor-help gap-1.5 ${scoreBorderColor}`}
                    >
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${scoreColor}`}
                      >
                        {source.credibility_score}
                      </span>
                      <span className="text-muted-foreground">Credibility</span>
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="max-w-xs bg-popover text-popover-foreground"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-medium">
                          Credibility Score
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-bold ${scoreColor}`}
                        >
                          {source.credibility_score}/100
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {source.credibility_explanation}
                      </p>
                      <div className="border-t border-border pt-2">
                        <p className="text-[10px] text-muted-foreground">
                          Based on: institutional credibility, academic
                          citations, news reputation, and domain authority
                        </p>
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-start gap-1"
            >
              <h3 className="line-clamp-2 font-medium leading-tight text-foreground transition-colors group-hover/link:text-accent">
                {source.title}
              </h3>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/link:opacity-100" />
            </a>

            <p className="mt-1 text-xs text-muted-foreground">
              {source.source_name}
            </p>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {source.summary}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
