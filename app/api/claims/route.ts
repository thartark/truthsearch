import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(req: Request) {
  const url = new URL(req.url)
  const limit = parseInt(url.searchParams.get("limit") || "20")
  const offset = parseInt(url.searchParams.get("offset") || "0")

  try {
    const claims = await sql`
      SELECT 
        c.id,
        c.claim,
        c.claim_summary,
        c.confidence_score,
        c.research_depth,
        c.created_at,
        (SELECT COUNT(*) FROM evidence_sources WHERE claim_id = c.id) as source_count
      FROM claims c
      ORDER BY c.created_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `

    const countResult = await sql`SELECT COUNT(*) as total FROM claims`
    const total = parseInt(countResult[0].total as string)

    return Response.json({
      claims,
      total,
      hasMore: offset + claims.length < total,
    })
  } catch (error) {
    console.error("Error fetching claims:", error)
    return Response.json(
      { error: "Failed to fetch claim history" },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  const url = new URL(req.url)
  const id = url.searchParams.get("id")

  if (!id) {
    return Response.json(
      { error: "Please provide a claim ID" },
      { status: 400 }
    )
  }

  try {
    // Delete associated evidence sources first
    await sql`DELETE FROM evidence_sources WHERE claim_id = ${id}`
    // Then delete the claim
    await sql`DELETE FROM claims WHERE id = ${id}`

    return Response.json({ success: true })
  } catch (error) {
    console.error("Error deleting claim:", error)
    return Response.json(
      { error: "Failed to delete claim" },
      { status: 500 }
    )
  }
}
