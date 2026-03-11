import { generateText, Output } from "ai"
import { z } from "zod"
import { nanoid } from "nanoid"
import { neon } from "@neondatabase/serverless"
import type { ResearchDepth } from "@/lib/types"

const sql = neon(process.env.DATABASE_URL!)

// Schema for the claim analysis response
const claimAnalysisSchema = z.object({
  claim_summary: z.string().describe("A brief, neutral summary of the claim being analyzed"),
  supporting_evidence: z.array(z.string()).describe("List of evidence points that support the claim"),
  contradicting_evidence: z.array(z.string()).describe("List of evidence points that contradict the claim"),
  confidence_score: z.number().min(0).max(100).describe("Confidence score from 0-100 indicating how well-supported the claim is by evidence"),
})

// Research depth configurations
const depthConfig: Record<ResearchDepth, { minEvidence: number; maxEvidence: number; detail: string }> = {
  quick: { minEvidence: 2, maxEvidence: 3, detail: "brief" },
  standard: { minEvidence: 4, maxEvidence: 6, detail: "moderate" },
  deep: { minEvidence: 6, maxEvidence: 10, detail: "comprehensive" },
}

export async function POST(req: Request) {
  try {
    const { claim, research_depth = "standard" } = await req.json()

    if (!claim || typeof claim !== "string" || claim.trim().length === 0) {
      return Response.json(
        { error: "Please provide a valid claim to analyze" },
        { status: 400 }
      )
    }

    const depth = depthConfig[research_depth as ResearchDepth] || depthConfig.standard

    const { output } = await generateText({
      model: "openai/gpt-4o-mini",
      output: Output.object({
        schema: claimAnalysisSchema,
      }),
      system: `You are an expert fact-checker and research analyst. Your task is to analyze claims and provide evidence-based assessments.

Research Depth: ${research_depth.toUpperCase()} - Provide ${depth.detail} analysis with ${depth.minEvidence}-${depth.maxEvidence} evidence points per category.

When analyzing a claim:
1. Provide a neutral, clear summary of the claim
2. List ${depth.minEvidence}-${depth.maxEvidence} specific evidence points that support the claim (cite types of studies, data, or expert consensus where applicable)
3. List ${depth.minEvidence}-${depth.maxEvidence} specific evidence points that contradict the claim (cite types of studies, data, or expert consensus where applicable)
4. Assign a confidence score (0-100) based on:
   - 0-30: Claim is mostly false or misleading
   - 31-50: Claim has some truth but is oversimplified or partially incorrect
   - 51-70: Claim is generally accurate but lacks nuance
   - 71-85: Claim is well-supported by evidence
   - 86-100: Claim is strongly supported by scientific consensus

Be objective, balanced, and cite general sources of evidence (e.g., "peer-reviewed studies", "meta-analyses", "expert consensus").`,
      prompt: `Analyze the following claim and provide a structured assessment:

"${claim}"

Provide your analysis in the specified JSON format.`,
    })

    if (!output) {
      return Response.json(
        { error: "Failed to generate analysis" },
        { status: 500 }
      )
    }

    // Generate a unique ID
    const id = nanoid(10)
    const createdAt = new Date().toISOString()

    // Store in database
    await sql`
      INSERT INTO claims (id, claim, claim_summary, supporting_evidence, contradicting_evidence, confidence_score, research_depth, created_at)
      VALUES (
        ${id},
        ${claim.trim()},
        ${output.claim_summary},
        ${JSON.stringify(output.supporting_evidence)},
        ${JSON.stringify(output.contradicting_evidence)},
        ${output.confidence_score},
        ${research_depth},
        ${createdAt}
      )
    `

    const analysisResult = {
      id,
      claim: claim.trim(),
      ...output,
      research_depth,
      created_at: createdAt,
    }

    return Response.json(analysisResult)
  } catch (error) {
    console.error("Error analyzing claim:", error)
    return Response.json(
      { error: "An error occurred while analyzing the claim" },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url)
  const id = url.searchParams.get("id")

  if (!id) {
    return Response.json(
      { error: "Please provide a claim ID" },
      { status: 400 }
    )
  }

  const result = await sql`
    SELECT * FROM claims WHERE id = ${id}
  `

  if (result.length === 0) {
    return Response.json(
      { error: "Claim not found" },
      { status: 404 }
    )
  }

  const claim = result[0]

  return Response.json({
    id: claim.id,
    claim: claim.claim,
    claim_summary: claim.claim_summary,
    supporting_evidence: claim.supporting_evidence,
    contradicting_evidence: claim.contradicting_evidence,
    confidence_score: claim.confidence_score,
    research_depth: claim.research_depth,
    created_at: claim.created_at,
  })
}
