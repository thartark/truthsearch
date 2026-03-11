"use client"

import { useState } from "react"
import useSWR from "swr"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Globe, Plus, X, Loader2, Ban } from "lucide-react"
import type { DomainFilter } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function DomainFilterManager() {
  const [newDomain, setNewDomain] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const { data, mutate, isLoading } = useSWR<{ filters: DomainFilter[] }>(
    "/api/domain-filters",
    fetcher
  )

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newDomain.trim()) return

    setIsAdding(true)
    setError(null)

    try {
      const response = await fetch("/api/domain-filters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: newDomain.trim() }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to add domain")
      }

      setNewDomain("")
      mutate()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add domain")
    } finally {
      setIsAdding(false)
    }
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    try {
      await fetch(`/api/domain-filters?id=${id}`, { method: "DELETE" })
      mutate()
    } catch (error) {
      console.error("Failed to delete filter:", error)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Ban className="h-5 w-5 text-accent" />
          Excluded Domains
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Sources from these domains will be excluded from evidence retrieval
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleAdd} className="flex gap-2">
          <Input
            placeholder="example.com"
            value={newDomain}
            onChange={(e) => {
              setNewDomain(e.target.value)
              setError(null)
            }}
            className="bg-secondary border-border text-foreground"
            disabled={isAdding}
          />
          <Button type="submit" disabled={isAdding || !newDomain.trim()}>
            {isAdding ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </Button>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : data?.filters && data.filters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {data.filters.map((filter) => (
              <Badge
                key={filter.id}
                variant="secondary"
                className="gap-1.5 py-1.5 pl-3 pr-2"
              >
                <Globe className="h-3 w-3" />
                {filter.domain}
                <button
                  onClick={() => handleDelete(filter.id)}
                  disabled={deletingId === filter.id}
                  className="ml-1 rounded-full p-0.5 hover:bg-destructive/20 transition-colors"
                >
                  {deletingId === filter.id ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <X className="h-3 w-3" />
                  )}
                </button>
              </Badge>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Globe className="h-8 w-8 text-muted-foreground/50" />
            <p className="mt-2 text-sm text-muted-foreground">
              No excluded domains yet
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
