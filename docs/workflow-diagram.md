# Workflow diagram

```mermaid
flowchart TD
  A[Demo cancelled / no-show] --> B[Validate and deduplicate]
  B --> C{Eligible for recovery?}
  C -- No --> X[Close with exclusion reason]
  C -- Yes --> D[Create recovery record]
  D --> E[Send personalized outreach]
  E --> F{Lead response}
  F -- Interested --> G[High intent queue]
  G --> H[Assign SDR]
  H --> I[SDR follow-up]
  I --> J{Replacement demo booked?}
  J -- Yes --> K[Recovered]
  J -- Not yet --> L[Set next action]
  L --> I
  F -- Not interested --> M[Record reason / close]
  F -- No response --> N[Approved follow-up cadence]
  N --> F
```

## Control points
- Deduplicate before outreach.
- Check consent and suppression before every outbound touch.
- Positive intent creates a prioritized, human-owned task.
- Count recovery only after a replacement demo is booked.
- Every open lead needs an owner or a visible unassigned exception.
