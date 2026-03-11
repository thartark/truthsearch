import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle } from "lucide-react"

interface EvidenceCardProps {
  type: "supporting" | "contradicting"
  evidence: string[]
}

export function EvidenceCard({ type, evidence }: EvidenceCardProps) {
  const isSupporting = type === "supporting"
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          {isSupporting ? (
            <>
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-foreground">Supporting Evidence</span>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5 text-destructive" />
              <span className="text-foreground">Contradicting Evidence</span>
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {evidence.length > 0 ? (
          <ul className="space-y-3">
            {evidence.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                    isSupporting ? "bg-success" : "bg-destructive"
                  }`}
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No {isSupporting ? "supporting" : "contradicting"} evidence found.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
