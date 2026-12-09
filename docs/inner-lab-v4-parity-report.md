# v4 parity report

> Subsequent update: see [the v6a parity report](inner-lab-v6a-parity-report.md) for the current implementation.

Status assesses the implemented feature against the source; only the initial viewport has been visually compared. Headless Chrome screenshots at 375×900, 768×900, 1280×900 and 1920×900 were captured for both pages and each matching pair had identical SHA-256 hashes. This does not verify lower page sections, overflow, interactions, console output or all responsive states.

| Section / Feature | HTML Reference | React Implementation | Status | Remarks |
|---|---|---|---|---|
| Header and hero | Updated copy, anchors, artwork and responsive layout | v4 copy and CSS, existing header | Fully Matched | Initial viewport screenshot comparison at four sizes |
| Audience challenges | Four selectable audiences and exercises | Data-driven React state, resource dialog | Partially Matched | Audience and exercise tested; lower-page visual comparison pending |
| Learning content and offers | Revised sections and new intro/learner sections | v4 sections and actions | Partially Matched | Lower-page visual and all offer actions not manually checked |
| Media and testimonials | Four placeholders, source configuration and temporary owner preview | Slots, image preview, media configuration and validated YouTube embed | Partially Matched | YouTube test passed; upload and visual comparison pending |
| Curriculum | Detailed exercises and plan summary; Professional default | Data-driven 8/12/20 filters, lesson details and summary | Partially Matched | Filter tested; full content and visual comparison pending |
| Pricing, membership, takeaways, instructor, FAQ and resources | v4 content and styling | Extracted sections and existing dialogs | Partially Matched | Lower-page visual and manual interaction checks pending |
| Enquiry | Local-only prototype | Existing Google Sheets service | Intentionally Different | Preserves existing integration and consent flow; live submission not tested |
| Footer local-storage notice | Local prototype notice and clear button | Omitted | Intentionally Different | Previously explicitly removed by user; does not restore outdated privacy claim |
| Routes and navigation | One page with anchors | Existing home and not-found routes | Partially Matched | Route test passed; browser back/forward and mobile menu not manually checked |
| Assets | Inline SVG and media placeholders | Inline SVG and temporary preview; no external assets required | Fully Matched | v4 does not provide actual photos or videos |

No production endpoint or Google Sheet was contacted during this update. Permanent media may be configured in `frontend/src/modules/mediaConfig.js`; local previews are temporary. Screenshots cover only the top 900 pixels and are not evidence of full-page visual parity or a responsive overflow audit.
