import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Search, Shield, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-accent" />
            <span className="text-xl font-semibold text-foreground">Veritas</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/search" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Search
            </Link>
            <Button asChild variant="outline" size="sm">
              <Link href="/search">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-6">
        <section className="flex flex-col items-center justify-center py-24 text-center lg:py-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
            <Zap className="h-3.5 w-3.5" />
            AI-Powered Fact Checking
          </div>
          
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Search for Truth with Evidence
          </h1>
          
          <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
            Evaluate claims using AI-powered analysis. Get a comprehensive breakdown of supporting and contradicting evidence to make informed decisions.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <Link href="/search">
                Analyze a Claim
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#features">Learn More</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-border">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mt-4 text-muted-foreground">Three simple steps to evidence-based truth</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              icon={<Search className="h-6 w-6" />}
              title="Submit a Claim"
              description="Paste any statement or claim you want to verify. Our AI analyzes it for factual accuracy."
            />
            <FeatureCard
              icon={<CheckCircle className="h-6 w-6" />}
              title="Review Evidence"
              description="Get a detailed breakdown of supporting and contradicting evidence from multiple perspectives."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Confidence Score"
              description="Receive a confidence score based on the strength and reliability of available evidence."
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 border-t border-border">
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <h2 className="text-2xl font-bold text-foreground">Ready to verify your first claim?</h2>
            <p className="mt-4 text-muted-foreground">
              Start analyzing claims with evidence-based AI today.
            </p>
            <Button asChild size="lg" className="mt-8 gap-2">
              <Link href="/search">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-muted-foreground">
          <p>Veritas - Evidence-Based Truth Search</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:bg-secondary">
      <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-secondary p-3 text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
