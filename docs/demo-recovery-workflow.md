# Demo Recovery Workflow
**Shareable process playbook · Sales Operations**

## Purpose
Recover qualified sales conversations interrupted by a cancelled demo or a missed meeting. The workflow makes every eligible lead visible, initiates relevant outreach, routes positive intent to an SDR, and measures recovery based on a confirmed replacement demo.

## Workflow at a glance

```mermaid
flowchart TD
 A[Demo cancelled / no-show] --> B[Capture event]
 B --> C[Validate and deduplicate]
 C --> D{Eligible and contactable?}
 D -- No --> X[Close with exclusion reason]
 D -- Yes --> E[Create recovery record]
 E --> F[Personalized outreach]
 F --> G{Lead response}
 G -- Interested --> H[High-intent queue]
 H --> I[Assign SDR]
 I --> J[SDR follow-up]
 J --> K{Replacement demo booked?}
 K -- Yes --> L[Recovered]
 K -- Not yet --> M[Set dated next action]
 M --> J
 G -- Not interested --> N[Record reason and close]
 G -- No response --> O[Approved follow-up cadence]
 O --> G
```

## 1. Entry triggers

A recovery record may be created when:
- A demo is cancelled before it takes place.
- A prospect does not attend the scheduled demo (no-show).
- The sales representative cancels or cannot attend.
- The prospect cancels and has not already rebooked.

Capture the original meeting ID, event timestamp and timezone, cancellation reason, contact/account identifiers, and original lead source.

## 2. Process steps

| Step | Action | Required result |
|---|---|---|
| 1. Capture | Receive cancellation/no-show event from calendar or CRM | Trigger event recorded |
| 2. Validate | Check identity, eligibility, suppression, and existing records | Eligible, deduplicated event |
| 3. Create | Create or update recovery record | New recovery record with source preserved |
| 4. Outreach | Send approved, trigger-specific personalized message | Message and delivery state logged |
| 5. Classify | Review inbound response | Interested, not interested, no response, or needs clarification |
| 6. Assign | Prioritize positive intent and assign an SDR | Named owner and next action |
| 7. Follow up | SDR contacts lead and offers suitable times | Outcome and next action recorded |
| 8. Close | Confirm replacement demo or record disposition | Recovered, follow-up, or closed |

## 3. Response handling

- **Interested:** Lead asks to reschedule, confirms interest, or requests a conversation. Prioritize and assign to an SDR.
- **Not interested:** Record the reason and close according to the suppression policy.
- **No response:** Continue only within the approved cadence and attempt limit.
- **Needs clarification:** Route for human review rather than guessing intent.

Email opens and clicks alone do not establish buying intent.

## 4. Funnel stages

| Stage | Meaning | Exit condition |
|---|---|---|
| New recovery | Eligible cancellation/no-show captured | Outreach begins or record is excluded |
| Outreach sent | Approved message sent | Delivery/reply state known |
| Awaiting response | No reply yet | Response classified or cadence completed |
| High intent | Lead expressed interest | SDR accepts ownership |
| Follow-up | SDR action is required | Recovered, unqualified, or next follow-up set |
| Recovered | Replacement demo confirmed | Closed as recovered |
| Unqualified | Lead declined or is ineligible | Reason recorded and closed |

## 5. SDR operating checklist

1. Review the original meeting outcome, trigger, source, and prior touches.
2. Confirm the contact and account are correct.
3. Accept ownership or reassign with a recorded reason.
4. Contact interested leads within the agreed team SLA.
5. Offer concrete meeting options or a verified booking link.
6. Record the outcome and set a dated next action.
7. Link the replacement calendar event when booked.

Every open lead must have a named owner or appear in a visible unassigned queue.

## 6. Personalization and data

Use only verified fields, where available:
- First name and company.
- Original demo date/time and meeting context.
- Relevant cancellation reason.
- A valid scheduling link.
- SDR name and contact details.

Preserve original acquisition attribution (for example, demo form, trial signup, or Facebook/NFC campaign). Recovery activity must not overwrite the source.

## 7. Automation and compliance rules

Before every outbound touch:
- Check consent, opt-out, suppression, quiet hours, and frequency caps.
- Use the correct approved template for the trigger.
- Validate scheduling links and personalization data.
- Record provider message ID, template version, timestamp, delivery status, and errors.

Technical safeguards:
- Deduplicate events using a stable idempotency key.
- Retry transient failures with bounded backoff; route permanent failures to an exception queue.
- Keep API credentials and provider secrets server-side.
- Maintain an audit trail for status changes, outreach, exports, and assignments.
- Define retention, deletion, access, and escalation policies.

## 8. Success metrics

Track:
- Eligible recovery leads created.
- Outreach delivery rate.
- Response rate and positive-intent rate.
- Time to first SDR action.
- Follow-up SLA attainment.
- Replacement demos booked.
- Recovery rate = recovered leads / eligible recovery leads.
- Reasons for unqualified and unrecovered leads.

**Definition of recovered:** A replacement demo is successfully booked and linked to the recovery record. A positive reply by itself is not a recovery.

## 9. Implementation boundary

The repository includes a browser-based workflow prototype and this process documentation. The prototype stores its data in the current browser only. It does not send email/SMS, connect to a CRM or calendar, or synchronize records across users. Production automation requires authenticated backend services, approved integrations, and a compliance review.

## Related files

- [HTML workflow map](../../workflow.html)
- [Recovery dashboard](../../index.html)
- [Automation rules](automation-rules.md)
- [SDR operating guide](SDR-operating-guide.md)
- [Integration plan](integrations.md)

---
*Demo Recovery Workflow · Internal process reference*
