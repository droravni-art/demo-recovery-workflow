# Business process

## Objective
Recover qualified sales conversations interrupted by a cancelled demo or missed meeting. Make every eligible lead visible, trigger timely and relevant outreach, route positive intent to an SDR, and measure replacement demos booked.

## Entry triggers
- A scheduled demo is cancelled.
- A prospect does not attend (no-show).
- A sales representative cancels or cannot attend.
- A prospect cancels and has not rebooked.

Capture the original meeting identifier, cancellation reason, timestamp, lead source, and contact details when available.

## Lead sources
- Demo request form.
- Trial signup.
- Facebook / NFC campaign or referral source.
- Other tracked acquisition sources.

Preserve original attribution; recovery activity must not overwrite acquisition source.

## Process
1. **Detect:** identify a cancelled/no-show meeting that has not already been recovered.
2. **Deduplicate:** match by CRM contact and original meeting ID. Update an existing open record instead of creating duplicates.
3. **Qualify:** check contact validity, suppression status, and active sales-cycle conflicts.
4. **Reach out:** send an appropriate personalized message using an approved channel and cadence.
5. **Classify:** record interested, not interested, or no response.
6. **Route:** prioritize interested leads and assign an SDR.
7. **Follow up:** the SDR contacts the lead and offers suitable meeting times.
8. **Close:** mark recovered after a new demo is confirmed; otherwise close as unqualified or keep an explicitly owned follow-up.

## Success definition
A lead is **recovered** only when a replacement demo is successfully booked and linked to the recovery record. A positive reply alone is high intent, not recovery.

## Required record fields
Contact name, email, company, source, trigger, trigger timestamp, cancellation reason, original meeting ID, recovery status, assigned SDR, last touch, next action, next-action due time, response classification, replacement meeting ID, and close reason.
