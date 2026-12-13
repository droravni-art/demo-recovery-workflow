# Integrations and production readiness

The repository currently runs as a static browser prototype. These are recommended integration boundaries, not active connections.

| Capability | Purpose | Notes |
|---|---|---|
| CRM | Contacts, accounts, ownership, lifecycle | Source of truth for identity |
| Calendar / scheduling | Detect cancelled meetings and confirm replacements | Store original and replacement meeting IDs |
| Email provider | Send approved templates and receive delivery events | Support unsubscribe and bounce webhooks |
| SMS provider (optional) | Additional permitted follow-up | Require consent and regional compliance review |
| Workflow engine | Timers, retries, routing, scheduled follow-ups | Use idempotent event processing |
| Analytics | Funnel and SLA reporting | Track source, trigger, transitions, outcomes |

## Suggested event contract
A normalized event should include `event_id`, `event_type`, `occurred_at` with timezone, `contact_id`, `account_id`, `original_meeting_id`, `trigger_reason`, `lead_source`, `owner_id`, and consent/suppression state where available.

## Suggested API boundaries
- `POST /events/demo-outcome` — receive and validate calendar/CRM events.
- `POST /recovery-leads` — create or update a deduplicated record.
- `POST /recovery-leads/{id}/classify` — store reviewed response classification.
- `POST /recovery-leads/{id}/assign` — assign or reassign SDR.
- `POST /recovery-leads/{id}/reschedule` — link confirmed replacement meeting.
- `GET /recovery-metrics` — return funnel counts and SLA metrics.

## Security checklist
- Authenticate and authorize every integration.
- Keep secrets in a managed server-side store.
- Apply least-privilege scopes and rotate credentials.
- Validate webhook signatures and reject replayed events.
- Minimize personal data and define retention/deletion policies.
- Audit access, exports, assignments, and stage changes.
- Review email/SMS consent, privacy, and regional requirements before launch.
