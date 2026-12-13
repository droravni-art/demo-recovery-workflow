# Demo Recovery Workflow

A lightweight, browser-based workspace for recovering cancelled and no-show demos. It turns the Demo Recovery flow into an actionable SDR queue with lead status, ownership, next steps, and recovery metrics.

## Run locally

No build step or dependencies are required.

1. Clone this repository.
2. Open `index.html` in a modern browser, or serve the folder with any static web server.
3. Add sample leads or create your own. Data is stored in the browser's local storage.

## Included

- Recovery queue for cancelled demos, no-shows, and prospect/rep cancellations.
- Lead response classification: interested, not interested, and no response.
- SDR assignment, follow-up notes, and next-action tracking.
- Reschedule and close-out actions.
- Dashboard metrics, search/filter, and CSV export.
- Process, stage, automation, SDR, and integration documentation in `docs/`.

## Important scope

This is a front-end workflow prototype. It does **not** send email/SMS, connect to a CRM or calendar, or sync data between users. Production integrations require approved credentials and backend services. See [Integrations](docs/integrations.md) and [Automation rules](docs/automation-rules.md).

## Visual workflow and shareable playbook

- [Open the interactive HTML workflow map](workflow.html)
- [Share the Markdown playbook](docs/demo-recovery-workflow.md)

## Workflow

1. A cancelled or missed demo enters recovery.
2. The system records the trigger and schedules outreach.
3. The lead's response is classified.
4. Interested leads are prioritized and assigned to an SDR.
5. The SDR follows up and books a replacement demo.
6. The lead is marked recovered, unqualified, or kept in owned follow-up.

## Project structure

- `index.html`, `styles.css`, `app.js` — browser application.
- `docs/` — workflow definition and operating guidance.
- `.github/workflows/pages.yml` — optional GitHub Pages deployment.

## Deployment

Enable GitHub Pages in repository settings and select **GitHub Actions** as the build/deployment source. The included workflow publishes the static site on pushes to `main`.

## Data and privacy

Records are stored in local storage in the current browser only. Do not enter sensitive personal information or production customer data. Clear the browser's site data to remove local demo records.

## License

MIT. See [LICENSE](LICENSE).
