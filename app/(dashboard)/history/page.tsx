import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClaimHistoryList } from "@/components/claim-history-list"
import { History } from "lucide-react"

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-background p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">History</h1>
        <p className="mt-1 text-muted-foreground">
          View your previously analyzed claims
        </p>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <History className="h-5 w-5 text-accent" />
            Analysis History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ClaimHistoryList />
        </CardContent>
      </Card>
    </div>
  )
}
