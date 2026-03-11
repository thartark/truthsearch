import { ClaimInput } from "@/components/claim-input"
import { Shield, Lightbulb } from "lucide-react"

export default function SearchPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl text-center">
        <div className="mb-8 flex items-center justify-center gap-2">
          <Shield className="h-8 w-8 text-accent" />
          <span className="text-2xl font-bold text-foreground">Veritas</span>
        </div>

        <h1 className="text-3xl font-bold text-foreground">
          Analyze a Claim
        </h1>
        <p className="mt-3 text-muted-foreground">
          Paste a statement or claim below to evaluate it with AI-powered evidence analysis.
        </p>

        <div className="mt-10">
          <ClaimInput />
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-6">
          <div className="flex items-start gap-3 text-left">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-medium text-foreground">Example claims you can analyze:</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>{"\"Electric cars produce more emissions than gasoline cars over their lifetime\""}</li>
                <li>{"\"Coffee is bad for your health\""}</li>
                <li>{"\"Working remotely increases productivity\""}</li>
                <li>{"\"5G networks are harmful to human health\""}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
