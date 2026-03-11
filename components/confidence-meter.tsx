import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gauge } from "lucide-react"

interface ConfidenceMeterProps {
  score: number
}

function getScoreLabel(score: number): { label: string; color: string } {
  if (score <= 30) {
    return { label: "Low Confidence", color: "bg-destructive" }
  } else if (score <= 50) {
    return { label: "Mixed Evidence", color: "bg-warning" }
  } else if (score <= 70) {
    return { label: "Moderate Confidence", color: "bg-chart-5" }
  } else if (score <= 85) {
    return { label: "High Confidence", color: "bg-success" }
  } else {
    return { label: "Very High Confidence", color: "bg-success" }
  }
}

function getScoreDescription(score: number): string {
  if (score <= 30) {
    return "This claim is mostly false or misleading based on available evidence."
  } else if (score <= 50) {
    return "This claim has some truth but is oversimplified or partially incorrect."
  } else if (score <= 70) {
    return "This claim is generally accurate but may lack important nuance."
  } else if (score <= 85) {
    return "This claim is well-supported by available evidence."
  } else {
    return "This claim is strongly supported by scientific consensus."
  }
}

export function ConfidenceMeter({ score }: ConfidenceMeterProps) {
  const { label, color } = getScoreLabel(score)
  const description = getScoreDescription(score)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Gauge className="h-5 w-5 text-accent" />
          <span className="text-foreground">Confidence Score</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-24">
            <svg className="h-24 w-24 -rotate-90 transform" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={`${(score / 100) * 251.2} 251.2`}
                strokeLinecap="round"
                className={color.replace("bg-", "text-")}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-foreground">{score}</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
              <span className="font-medium text-foreground">{label}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Score bar */}
        <div className="space-y-2">
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full transition-all duration-500 ${color}`}
              style={{ width: `${score}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span>50</span>
            <span>100</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
