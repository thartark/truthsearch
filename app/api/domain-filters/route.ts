import { neon } from "@neondatabase/serverless"
import { nanoid } from "nanoid"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const filters = await sql`
      SELECT * FROM domain_filters
      ORDER BY created_at DESC
    `
    return Response.json({ filters })
  } catch (error) {
    console.error("Error fetching domain filters:", error)
    return Response.json(
      { error: "Failed to fetch domain filters" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const { domain, is_excluded = true } = await req.json()

    if (!domain || typeof domain !== "string") {
      return Response.json(
        { error: "Please provide a valid domain" },
        { status: 400 }
      )
    }

    // Clean and validate domain
    const cleanDomain = domain.trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, "").split("/")[0]

    // Check if already exists
    const existing = await sql`
      SELECT * FROM domain_filters WHERE domain = ${cleanDomain}
    `

    if (existing.length > 0) {
      return Response.json(
        { error: "Domain filter already exists" },
        { status: 409 }
      )
    }

    const id = nanoid(10)
    const createdAt = new Date().toISOString()

    await sql`
      INSERT INTO domain_filters (id, domain, is_excluded, created_at)
      VALUES (${id}, ${cleanDomain}, ${is_excluded}, ${createdAt})
    `

    return Response.json({
      id,
      domain: cleanDomain,
      is_excluded,
      created_at: createdAt,
    })
  } catch (error) {
    console.error("Error creating domain filter:", error)
    return Response.json(
      { error: "Failed to create domain filter" },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  const url = new URL(req.url)
  const id = url.searchParams.get("id")

  if (!id) {
    return Response.json(
      { error: "Please provide a filter ID" },
      { status: 400 }
    )
  }

  try {
    await sql`DELETE FROM domain_filters WHERE id = ${id}`
    return Response.json({ success: true })
  } catch (error) {
    console.error("Error deleting domain filter:", error)
    return Response.json(
      { error: "Failed to delete domain filter" },
      { status: 500 }
    )
  }
}
