# Automation rules

This describes intended production behavior. The browser prototype does not send messages or run background jobs.

## Trigger and eligibility
- Trigger on a meeting cancellation or no-show event.
- Require a valid contact identifier and recoverable meeting outcome.
- Exclude recovered records, duplicate events, hard bounces, opt-outs, and records blocked by sales/legal policy.
- Use an idempotency key such as `source_system + original_meeting_id + event_type`.

## Outreach
- Select a template based on prospect cancellation, rep cancellation, or no-show.
- Personalize only with verified fields: first name, company, original meeting date/time, and a genuine rescheduling link.
- Send through approved channels; enforce consent, quiet hours, unsubscribe handling, and frequency caps.
- Log provider message ID, template version, sent time, delivery state, and errors.

## Response handling
- Ingest inbound replies from the connected provider.
- Classify with deterministic rules or an approved classifier; uncertain cases go to human review.
- Interested: create a high-priority SDR task and notify the owner.
- Not interested: record reason and apply closure/suppression policy.
- No response: schedule the next touch under the approved cadence; stop at the configured attempt limit.

## Ownership and escalation
- Assign using territory, account ownership, round-robin capacity, or existing CRM owner, in the order defined by sales operations.
- Never silently overwrite an active account owner.
- Alert a team lead when an interested lead has no owner or an overdue next action.

## Safeguards
- Retry transient provider errors with bounded exponential backoff.
- Route permanent failures to an exception queue.
- Keep an audit trail of status changes and automation actions.
- Make workflows idempotent and observable.
- Store secrets server-side; never put provider tokens in browser code.
