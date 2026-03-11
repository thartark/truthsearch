export interface ClaimAnalysis {
  id: string
  claim: string
  claim_summary: string
  supporting_evidence: string[]
  contradicting_evidence: string[]
  confidence_score: number
  created_at: string
}

export type ResearchDepth = "quick" | "standard" | "deep"

export interface AnalyzeClaimRequest {
  claim: string
  research_depth: ResearchDepth
  excluded_domains?: string[]
}

export interface AnalyzeClaimResponse {
  id: string
  claim_summary: string
  supporting_evidence: string[]
  contradicting_evidence: string[]
  confidence_score: number
}

export interface EvidenceSource {
  title: string
  source_name: string
  summary: string
  credibility: "high" | "medium" | "low"
  credibility_score: number
  credibility_explanation: string
  url: string
  stance: "supporting" | "contradicting" | "neutral"
}

export interface RetrieveEvidenceResponse {
  sources: EvidenceSource[]
  search_queries: string[]
}

export interface ClaimHistoryItem {
  id: string
  claim: string
  claim_summary: string
  confidence_score: number
  research_depth: ResearchDepth
  created_at: string
  source_count: number
}

export interface DomainFilter {
  id: string
  domain: string
  is_excluded: boolean
  created_at: string
}

export interface ExportData {
  claim: ClaimAnalysis
  sources: EvidenceSource[]
  exported_at: string
}
