# v4 implementation report

> Subsequent update: see [the v6a implementation report](inner-lab-v6a-implementation-report.md) for the current implementation.

The existing React project now uses the v4 content, section sequence, title and CSS. The update adds audience-specific challenges and exercises, three media preview slots plus a testimonial slot, introductory offer and learner sections, and detailed curriculum data with the Professional plan selected initially. Navigation and the existing public/fallback routes are retained. Reflection, downloadable worksheets and Google Sheets enquiry handling are retained. There are no backend changes or added dependencies. The v4 local-only footer and enquiry behavior intentionally remain different because the application has a working integration and the user previously removed the footer notice.

Affected modules: site content, offerings, audience engagement, curriculum, media and existing shared dialog/header/footer. `Section1`–`Section13` were updated; `Section14`–`Section16`, `Audience`, `MediaProvider`, `MediaSlot` and `MediaPreview` were added. The existing curriculum was expanded; none of the previous routes were removed. The inline SVG and original CSS were synchronized; v4 provides no actual photos, videos, external fonts or media assets. A local extraction script produces the static section components and v4 data without changing the reference HTML.

## Implementation inventory

Each row counts distinct identified implementation tasks, not visual-verification results. A task is complete when its corresponding code is in place.

| Module | Identified Changes | Implemented | Pending | Completion % |
|---|---:|---:|---:|---:|
| Site / styling | 3 | 3 | 0 | 100% |
| Offerings / testimonials | 2 | 2 | 0 | 100% |
| Audience exercises | 2 | 2 | 0 | 100% |
| Curriculum | 2 | 2 | 0 | 100% |
| Media | 2 | 2 | 0 | 100% |
| Existing integrations and navigation | 2 | 2 | 0 | 100% |
| Total | 13 | 13 | 0 | 100% |

Tasks are: title, CSS and content sections; introductory offers and testimonial section; audience switching and exercise dialog; detailed curriculum data and filter summary; temporary media previews and permanent source media configuration; preserved navigation and Sheets submission. Permanent media can be configured in `frontend/src/modules/mediaConfig.js` once actual assets are available. v4's media configuration also defaults to empty placeholders.

## Verification and remaining work

`npm run build` and `npm run lint` passed. `npm run test` passed 13 tests, including audience selection, curriculum filtering, reflection, media embed selection, and mocked enquiry success/failure. The Vite development server started. Headless screenshots of the initial 900-pixel viewport at 375, 768, 1280 and 1920 pixels matched the HTML reference byte-for-byte. Lower-page visual comparisons, actual image upload, full responsive overflow, browser console, back/forward behavior, external links and a live Google Sheets submission were not verified. See the parity report for feature-level detail. No Git repository was present, so Git status and history could not be reviewed.

Files created or modified include `frontend/index.html`, `frontend/generate-v4.py`, `frontend/src/styles/site.css`, `frontend/src/modules/Section1.jsx`–`Section16.jsx`, `HomeContent.jsx`, `Curriculum.jsx`, `curriculumData.js`, `audienceData.js`, `Audience.jsx`, `MediaContext.jsx`, `MediaSlot.jsx`, `MediaPreview.jsx`, `mediaConfig.js`, `frontend/src/App.test.jsx`, and the three v4 reports in `docs/`. Existing environment files, Apps Script and the v4 HTML were not modified.
