import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ClaimAnalysisPanel } from "@/components/claim-analysis-panel"
import { ConfidenceMeter } from "@/components/confidence-meter"
import { EvidenceCard } from "@/components/evidence-card"
import { EvidenceSourcesList } from "@/components/evidence-sources-list"
import { ExportButton } from "@/components/export-button"
import { ArrowLeft, Search } from "lucide-react"
import type { ClaimAnalysis } from "@/lib/types"

async function getClaimAnalysis(id: string): Promise<ClaimAnalysis | null> {
  try {
    const baseUrl = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"
    
    const response = await fetch(`${baseUrl}/api/analyzeClaim?id=${id}`, {
      cache: "no-store",
    })

    if (!response.ok) {
      return null
    }

    return response.json()
  } catch {
    return null
  }
}

export default async function ClaimResultPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const analysis = await getClaimAnalysis(id)

  if (!analysis) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/search">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Claim Analysis</h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Analyzed on {new Date(analysis.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ExportButton claimId={analysis.id} />
          <Link href="/search">
            <Button variant="outline" size="sm" className="gap-2">
              <Search className="h-4 w-4" />
              New Analysis
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Claim Details */}
          <div className="lg:col-span-2 space-y-6">
            <ClaimAnalysisPanel analysis={analysis} />
            
            <div className="grid gap-6 md:grid-cols-2">
              <EvidenceCard
                type="supporting"
                evidence={analysis.supporting_evidence}
              />
              <EvidenceCard
                type="contradicting"
                evidence={analysis.contradicting_evidence}
              />
            </div>

            {/* Evidence Sources Section */}
            <EvidenceSourcesList claim={analysis.claim} claimId={analysis.id} />
          </div>

          {/* Right Column - Confidence Score */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <ConfidenceMeter score={analysis.confidence_score} />

              <div className="mt-6">
                <Link href="/search">
                  <Button className="w-full gap-2">
                    <Search className="h-4 w-4" />
                    Analyze Another Claim
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
