import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Quote } from "lucide-react"
import type { ClaimAnalysis } from "@/lib/types"

interface ClaimAnalysisPanelProps {
  analysis: ClaimAnalysis
}

export function ClaimAnalysisPanel({ analysis }: ClaimAnalysisPanelProps) {
  return (
    <div className="space-y-6">
      {/* Original Claim */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Quote className="h-5 w-5 text-accent" />
            <span className="text-foreground">Original Claim</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="border-l-2 border-accent pl-4 text-foreground italic">
            {`"${analysis.claim}"`}
          </blockquote>
        </CardContent>
      </Card>

      {/* Claim Summary */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-accent" />
            <span className="text-foreground">Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {analysis.claim_summary}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
