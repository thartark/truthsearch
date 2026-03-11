import { generateText, Output } from "ai"
import { z } from "zod"

// Schema for search queries extraction
const searchQueriesSchema = z.object({
  queries: z
    .array(z.string())
    .describe("List of 2-4 focused search queries to find evidence about the claim"),
})

// Schema for source analysis
const sourceAnalysisSchema = z.object({
  sources: z.array(
    z.object({
      title: z.string().describe("The article or page title"),
      source_name: z.string().describe("Name of the publication or website"),
      summary: z
        .string()
        .describe("A brief 1-2 sentence summary of the key points relevant to the claim"),
      credibility: z
        .enum(["high", "medium", "low"])
        .describe("Credibility category based on source reputation"),
      credibility_score: z
        .number()
        .min(0)
        .max(100)
        .describe("Numeric credibility score from 0-100 based on: institutional credibility (government, academic institutions score higher), academic citations (peer-reviewed sources score higher), news reputation (established outlets score higher), and domain authority (recognized domains score higher)"),
      credibility_explanation: z
        .string()
        .describe("Brief explanation (1-2 sentences) of why this credibility score was assigned, mentioning specific factors like institutional backing, peer review status, journalistic standards, or domain expertise"),
      url: z.string().describe("URL of the source"),
      stance: z
        .enum(["supporting", "contradicting", "neutral"])
        .describe("Whether this source supports, contradicts, or is neutral about the claim"),
    })
  ),
})

// Simulated web search function (in production, integrate with a real search API)
async function searchWeb(query: string): Promise<
  Array<{
    title: string
    url: string
    snippet: string
    source: string
  }>
> {
  // Simulate search results based on query keywords
  // In production, replace with actual search API (e.g., Brave Search, SerpAPI, etc.)
  const simulatedResults = [
    {
      title: `Research findings related to: ${query}`,
      url: `https://example-research.org/study/${encodeURIComponent(query.slice(0, 20))}`,
      snippet: `A comprehensive study examining various aspects of ${query}. The research indicates multiple perspectives on this topic with evidence from peer-reviewed sources.`,
      source: "Research Institute Journal",
    },
    {
      title: `Expert analysis: ${query}`,
      url: `https://science-daily.example.com/article/${encodeURIComponent(query.slice(0, 20))}`,
      snippet: `Leading experts weigh in on ${query}. According to recent data and scientific consensus, there are several important considerations.`,
      source: "Science Daily",
    },
    {
      title: `Fact check: ${query}`,
      url: `https://factcheck.example.org/claims/${encodeURIComponent(query.slice(0, 20))}`,
      snippet: `Our investigation into claims about ${query} reveals important nuances. We examined primary sources and expert opinions.`,
      source: "FactCheck.org",
    },
    {
      title: `${query} - What the evidence shows`,
      url: `https://news.example.com/health/${encodeURIComponent(query.slice(0, 20))}`,
      snippet: `A review of current evidence regarding ${query}. Multiple studies and meta-analyses have examined this question.`,
      source: "Health News Network",
    },
  ]

  return simulatedResults
}

export async function POST(req: Request) {
  try {
    const { claim, claimId } = await req.json()

    if (!claim || typeof claim !== "string") {
      return Response.json(
        { error: "Please provide a valid claim" },
        { status: 400 }
      )
    }

    // Step 1: Extract search queries from the claim
    const { output: queriesOutput } = await generateText({
      model: "openai/gpt-4o-mini",
      output: Output.object({
        schema: searchQueriesSchema,
      }),
      system: `You are a research assistant that generates effective search queries.
Given a claim, generate 2-4 focused search queries that would help find:
- Scientific evidence
- Expert opinions
- Fact-checking articles
- Counter-arguments

Make queries specific and searchable.`,
      prompt: `Generate search queries to find evidence about this claim:

"${claim}"`,
    })

    if (!queriesOutput) {
      return Response.json(
        { error: "Failed to generate search queries" },
        { status: 500 }
      )
    }

    const searchQueries = queriesOutput.queries.slice(0, 4)

    // Step 2: Search for each query and collect results
    const allSearchResults: Array<{
      title: string
      url: string
      snippet: string
      source: string
    }> = []

    for (const query of searchQueries) {
      const results = await searchWeb(query)
      allSearchResults.push(...results)
    }

    // Deduplicate by URL
    const uniqueResults = allSearchResults.filter(
      (result, index, self) =>
        index === self.findIndex((r) => r.url === result.url)
    )

    // Step 3: Analyze and summarize the sources
    const { output: analysisOutput } = await generateText({
      model: "openai/gpt-4o-mini",
      output: Output.object({
        schema: sourceAnalysisSchema,
      }),
      system: `You are a fact-checking analyst. Analyze search results and determine their relevance to a claim.

For each source:
1. Create a clear, informative title
2. Write a 1-2 sentence summary of key evidence
3. Assign a credibility score from 0-100 based on these factors:
   - Institutional credibility (40 points): Government agencies, academic institutions, established research organizations score 30-40. Commercial entities score 10-20. Unknown entities score 0-10.
   - Academic citations (20 points): Peer-reviewed journals score 15-20. Articles citing research score 5-15. No citations score 0-5.
   - News reputation (20 points): Major established outlets (Reuters, AP, BBC) score 15-20. Regional/specialized news 10-15. Opinion pieces 5-10. Blogs 0-5.
   - Domain authority (20 points): .gov, .edu domains score 15-20. Recognized .org domains 10-15. Established .com 5-10. Unknown domains 0-5.
4. Set credibility category: high (75-100), medium (40-74), low (0-39)
5. Write a brief explanation of why this score was assigned
6. Determine stance (supporting, contradicting, or neutral)

Be objective and balanced. Include a mix of perspectives.`,
      prompt: `Analyze these search results in relation to the claim: "${claim}"

Search results:
${uniqueResults
  .map(
    (r, i) =>
      `${i + 1}. Title: ${r.title}
   Source: ${r.source}
   URL: ${r.url}
   Snippet: ${r.snippet}`
  )
  .join("\n\n")}

Provide analysis for each source that is relevant to the claim.`,
    })

    if (!analysisOutput) {
      return Response.json(
        { error: "Failed to analyze sources" },
        { status: 500 }
      )
    }

    return Response.json({
      sources: analysisOutput.sources,
      search_queries: searchQueries,
    })
  } catch (error) {
    console.error("Error retrieving evidence:", error)
    return Response.json(
      { error: "An error occurred while retrieving evidence" },
      { status: 500 }
    )
  }
}
