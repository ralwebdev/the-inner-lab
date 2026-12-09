# v4 change analysis

> Subsequent update: the user selected v6a as the source of truth. See [the v6a change analysis](inner-lab-v6a-change-analysis.md) for the current comparison.

The repository has no Git metadata, so status and commit history are unavailable. The existing React app is a single public route with fragment navigation, a dialog context, local reflection and resources, a curriculum filter and a Google Sheets enquiry service. The original reference and `.env` are retained. v4 contains no external scripts, fonts, or actual media assets; its media slots are placeholders and temporary previews.

| Module / Section | Existing React Implementation | Updated HTML | Change Type | Affected Files | Required Action |
|---|---|---|---|---|---|
| Metadata and global styles | v2 title and styles | New title, expanded audience, media and lesson styling | Content Update / Visual Update | index.html, site.css | Synchronize title and styles |
| Header / routes | Anchor navigation and fallback route | Same anchors | Unchanged | Header, App | Preserve routes and mobile menu |
| Hero, education and calls to action | v2 copy | Everyday-life messaging, changed calls to action | Content Update / Visual Update | Home sections | Synchronize copy and order |
| Challenges | Static six cards | Four audience filters, twelve exercises each | New / Functional Update | Audience module, data, dialog | React state and exercise resource dialog |
| Media | Absent | Four media slots with owner-only temporary local previews or YouTube embeds | New / Functional Update | Media components and context | Preview selected slot, safely validate links and release blob URLs |
| Introductory offers and learner voices | Embedded in pricing and later section | Separate introductory offer and testimonial teaser sections | New / Relocated | Home sections | Add sections and retain original pricing offers |
| Programmes and membership | Pricing and services | Updated copy and ordering | Modified | Home sections | Synchronize content while retaining enquiry actions |
| Curriculum | Twenty short descriptions, default Mastery | Twenty detailed lessons and plan summary, default Professional | Functional Update / Content Update | Curriculum, curriculum data | Update data, content, filter default and summary |
| Takeaways, instructor, testimonials, resources, FAQ | v2 content | Updated copy and testimonial media slot | Modified | Home sections, media | Synchronize content and preserve resources |
| Enquiry | Google Sheets submission with consent and error handling | Local-only prototype | Intentionally retained integration | Dialog, enquiry service | Preserve working API contract, do not restore misleading local-only text |
| Footer | User explicitly removed local-storage notice | v4 has local-only notice and clear button | Intentionally retained removal | Footer | Preserve prior user instruction |
| Reflection and worksheets | React dialogs | Same workflows plus audience-specific exercise worksheets | Modified | Dialog, audience | Retain reflection and resource download; add exercises |

Changes affect shared content, local state, dialog context, global CSS and curriculum data. No route or backend changes are needed. Google Sheets remains the only active enquiry integration; real external submission and media publishing remain dependent on operator setup.
