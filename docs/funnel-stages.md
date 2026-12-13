# Funnel stages

| Stage | Entry condition | Required action | Exit condition |
|---|---|---|---|
| New recovery | Eligible cancellation/no-show | Validate, deduplicate, capture context | Outreach begins or excluded |
| Outreach sent | Approved message sent | Store channel, template, timestamp | Delivery/reply state known |
| Awaiting response | No reply yet | Wait configured interval; monitor replies | Interested, not interested, or follow-up |
| High intent | Lead expresses interest | Prioritize and assign SDR | SDR accepts ownership |
| Follow-up | SDR action required | Contact, record outcome, propose times | Recovered, unqualified, or next follow-up |
| Recovered | Replacement demo booked | Link new meeting and notify owner | Closed as recovered |
| Unqualified | Lead declines or is ineligible | Record reason and suppression policy | Closed |

## Response classification
- **Interested:** asks to reschedule, confirms interest, or requests a conversation.
- **Not interested:** explicitly declines or indicates no current need.
- **No response:** no reply within the configured response window.
- **Needs clarification:** ambiguous reply; route for human review.

Do not infer intent from opens or clicks alone. Respect unsubscribe, consent, and suppression state at every stage.
