# data-model.md

## Entities

### User
- id: uuid
- display_name: string
- email: string
- preferences: JSON (watchlist, sectors, risk_tolerance)
- created_at: timestamp
- updated_at: timestamp

### Stock
- symbol: string (primary)
- name: string
- exchange: string
- latest_price: decimal
- currency: string
- last_updated: timestamp
- trend_score: float (calculated)

### Recommendation
- id: uuid
- user_id: uuid (nullable for general recs)
- symbol: string
- rationale: text
- relevance_score: float
- created_at: timestamp
- source: enum (AI, heuristic)

### MarketHighlight
- id: uuid
- title: string
- summary: text
- related_symbols: array of strings
- severity: enum (low, medium, high)
- timestamp: timestamp

## Relationships
- User 1..N Recommendations
- Stock referenced by Recommendations and MarketHighlight.related_symbols

## Validation Rules
- User.email must match email format
- Stock.symbol must be uppercase alphanumeric
- Recommendation.relevance_score between 0.0 and 1.0

## State & Transitions
- Recommendation: draft -> published -> archived
- MarketHighlight: new -> reviewed -> archived
