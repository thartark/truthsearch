-- Create claims table to store claim analysis history
CREATE TABLE IF NOT EXISTS claims (
  id TEXT PRIMARY KEY,
  claim TEXT NOT NULL,
  claim_summary TEXT,
  supporting_evidence JSONB DEFAULT '[]',
  contradicting_evidence JSONB DEFAULT '[]',
  confidence_score INTEGER DEFAULT 0,
  research_depth TEXT DEFAULT 'standard' CHECK (research_depth IN ('quick', 'standard', 'deep')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create evidence_sources table for source tracking
CREATE TABLE IF NOT EXISTS evidence_sources (
  id SERIAL PRIMARY KEY,
  claim_id TEXT NOT NULL REFERENCES claims(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  source_name TEXT NOT NULL,
  summary TEXT,
  credibility TEXT CHECK (credibility IN ('high', 'medium', 'low')),
  credibility_score INTEGER DEFAULT 0 CHECK (credibility_score >= 0 AND credibility_score <= 100),
  credibility_explanation TEXT,
  url TEXT NOT NULL,
  stance TEXT CHECK (stance IN ('supporting', 'contradicting', 'neutral')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create domain_filters table for whitelist/blacklist
CREATE TABLE IF NOT EXISTS domain_filters (
  id SERIAL PRIMARY KEY,
  domain TEXT NOT NULL UNIQUE,
  filter_type TEXT NOT NULL CHECK (filter_type IN ('whitelist', 'blacklist')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_claims_created_at ON claims(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_evidence_sources_claim_id ON evidence_sources(claim_id);
CREATE INDEX IF NOT EXISTS idx_domain_filters_domain ON domain_filters(domain);
CREATE INDEX IF NOT EXISTS idx_domain_filters_type ON domain_filters(filter_type);

-- Insert default trusted domains (whitelist)
INSERT INTO domain_filters (domain, filter_type) VALUES
  ('nature.com', 'whitelist'),
  ('science.org', 'whitelist'),
  ('pubmed.ncbi.nlm.nih.gov', 'whitelist'),
  ('reuters.com', 'whitelist'),
  ('apnews.com', 'whitelist'),
  ('bbc.com', 'whitelist'),
  ('nytimes.com', 'whitelist'),
  ('washingtonpost.com', 'whitelist'),
  ('gov', 'whitelist'),
  ('edu', 'whitelist')
ON CONFLICT (domain) DO NOTHING;
