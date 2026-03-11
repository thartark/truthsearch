import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HelpCircle, Search, CheckCircle, Gauge, FileText } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Help</h1>
        <p className="mt-1 text-muted-foreground">
          Learn how to use Veritas effectively
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Search className="h-5 w-5 text-accent" />
              How to Analyze Claims
            </CardTitle>
            <CardDescription>
              Get started with fact-checking
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ol className="list-decimal list-inside space-y-2">
              <li>Navigate to the Analyze Claim page</li>
              <li>Paste any statement or claim you want to verify</li>
              <li>Click Analyze Claim and wait for the AI analysis</li>
              <li>Review the evidence and confidence score</li>
            </ol>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Gauge className="h-5 w-5 text-accent" />
              Understanding Confidence Scores
            </CardTitle>
            <CardDescription>
              What the scores mean
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="space-y-2">
              <li><strong className="text-foreground">0-30:</strong> Claim is mostly false or misleading</li>
              <li><strong className="text-foreground">31-50:</strong> Claim has some truth but is oversimplified</li>
              <li><strong className="text-foreground">51-70:</strong> Claim is generally accurate</li>
              <li><strong className="text-foreground">71-100:</strong> Claim is well-supported by evidence</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <CheckCircle className="h-5 w-5 text-accent" />
              Types of Evidence
            </CardTitle>
            <CardDescription>
              Supporting vs Contradicting
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p className="mb-3">
              Each analysis provides two types of evidence:
            </p>
            <ul className="space-y-2">
              <li><strong className="text-success">Supporting:</strong> Facts and studies that back up the claim</li>
              <li><strong className="text-destructive">Contradicting:</strong> Facts and studies that challenge the claim</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <FileText className="h-5 w-5 text-accent" />
              Best Practices
            </CardTitle>
            <CardDescription>
              Tips for better results
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="space-y-2">
              <li>Be specific with your claims for more accurate analysis</li>
              <li>Avoid claims that are purely opinion-based</li>
              <li>Include context when relevant</li>
              <li>Use clear, concise language</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <HelpCircle className="h-5 w-5 text-accent" />
            Need More Help?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <p>
            Veritas uses AI to analyze claims based on available evidence. While we strive for accuracy, 
            always verify important claims through multiple authoritative sources. AI analysis should be 
            used as a starting point for research, not as definitive proof.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
