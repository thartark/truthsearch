import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(req: Request) {
  const url = new URL(req.url)
  const id = url.searchParams.get("id")
  const format = url.searchParams.get("format") || "json"

  if (!id) {
    return Response.json(
      { error: "Please provide a claim ID" },
      { status: 400 }
    )
  }

  try {
    // Fetch claim
    const claimResult = await sql`
      SELECT * FROM claims WHERE id = ${id}
    `

    if (claimResult.length === 0) {
      return Response.json(
        { error: "Claim not found" },
        { status: 404 }
      )
    }

    const claim = claimResult[0]

    // Fetch associated evidence sources
    const sources = await sql`
      SELECT * FROM evidence_sources WHERE claim_id = ${id}
    `

    const exportData = {
      claim: {
        id: claim.id,
        claim: claim.claim,
        claim_summary: claim.claim_summary,
        supporting_evidence: claim.supporting_evidence,
        contradicting_evidence: claim.contradicting_evidence,
        confidence_score: claim.confidence_score,
        research_depth: claim.research_depth,
        created_at: claim.created_at,
      },
      sources: sources.map((s: Record<string, unknown>) => ({
        title: s.title,
        source_name: s.source_name,
        summary: s.summary,
        credibility: s.credibility,
        credibility_score: s.credibility_score,
        credibility_explanation: s.credibility_explanation,
        url: s.url,
        stance: s.stance,
      })),
      exported_at: new Date().toISOString(),
    }

    if (format === "csv") {
      // Generate CSV
      const csvRows: string[] = []

      // Claim info
      csvRows.push("CLAIM ANALYSIS REPORT")
      csvRows.push(`"Claim","${escapeCSV(claim.claim)}"`)
      csvRows.push(`"Summary","${escapeCSV(claim.claim_summary)}"`)
      csvRows.push(`"Confidence Score","${claim.confidence_score}%"`)
      csvRows.push(`"Research Depth","${claim.research_depth}"`)
      csvRows.push(`"Analyzed","${claim.created_at}"`)
      csvRows.push("")

      // Supporting evidence
      csvRows.push("SUPPORTING EVIDENCE")
      const supportingEvidence = claim.supporting_evidence as string[]
      supportingEvidence.forEach((e: string, i: number) => {
        csvRows.push(`"${i + 1}","${escapeCSV(e)}"`)
      })
      csvRows.push("")

      // Contradicting evidence
      csvRows.push("CONTRADICTING EVIDENCE")
      const contradictingEvidence = claim.contradicting_evidence as string[]
      contradictingEvidence.forEach((e: string, i: number) => {
        csvRows.push(`"${i + 1}","${escapeCSV(e)}"`)
      })
      csvRows.push("")

      // Sources
      if (sources.length > 0) {
        csvRows.push("SOURCES")
        csvRows.push('"Title","Source","Summary","Credibility","Score","Stance","URL"')
        sources.forEach((s: Record<string, unknown>) => {
          csvRows.push(
            `"${escapeCSV(s.title as string)}","${escapeCSV(s.source_name as string)}","${escapeCSV(s.summary as string)}","${s.credibility}","${s.credibility_score}","${s.stance}","${s.url}"`
          )
        })
      }

      const csv = csvRows.join("\n")
      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename="veritas-claim-${id}.csv"`,
        },
      })
    }

    // Default: JSON
    return new Response(JSON.stringify(exportData, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="veritas-claim-${id}.json"`,
      },
    })
  } catch (error) {
    console.error("Error exporting claim:", error)
    return Response.json(
      { error: "Failed to export claim" },
      { status: 500 }
    )
  }
}

function escapeCSV(str: string): string {
  if (!str) return ""
  return str.replace(/"/g, '""').replace(/\n/g, " ")
}
