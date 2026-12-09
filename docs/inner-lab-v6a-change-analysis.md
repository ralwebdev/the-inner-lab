# v6a change analysis

The user confirmed `inner-lab-v6a 1.html` is the source of truth despite v4 references in the task body. The working tree contained that untracked reference and no other changes at inspection; recent commits were `f50604e` and `b4420e7`. The reference is self-contained and includes embedded WebP illustrations, four scripts, ten lesson templates, and browser-only access and progress state. It has no real membership authentication or paid entitlement service. The existing React project has one public home route and a fallback, Google Sheets enquiry submission, media preview, curriculum and audience interactions, and GitHub Pages support.

| Module / Section | Existing React Implementation | Updated HTML | Change Type | Affected Files | Required Action |
|---|---|---|---|---|---|
| Layout / nav / hero | v4 landing page and anchors | Revised copy, expanded anchors, new styling and SVG | Modified / Visual Update | Header, content, CSS | Update shared navigation, sections, metadata and responsive styles |
| Learning map and atlas | Not present | Six pathways, eight stages, 20 searchable pillars and progress | New / Functional Update | Learning data, sections, state, dialogs | Implement route selection, filtering, pillar exploration and local progress |
| Lessons and practice | v4 curriculum and reflection | Ten illustrated lessons, seven guided exercises and completion flags | New / Functional Update | Learning components, data, assets, dialogs | Extract images and content, preserve interactive worksheets and downloads |
| Decision, scenarios and crossroads | Not present | Decision framework, 30 scenarios and ten dilemmas | New / Functional Update | Learning modules and state | Add guided responses, filtering, feedback and navigation |
| Discovery and challenge | Four-question reflection and worksheet | Six-dimension profile and seven-day challenge | Modified / Functional Update | Dialogs, progress state | Migrate profile, gating and challenge completion |
| Visual insights and science | Not present | Thirteen illustrated charts and referenced educational content | New | Assets and modules | Extract and render diagrams and science content |
| Access tiers | No preview system | Local simulated free, registered and membership-interest gates | New / Functional Update | State, dialogs, shared components | Preserve tier semantics without presenting browser checks as security; retain Google Sheets for enquiries |
| Offers, membership and curriculum | v4 offers and 20 topics | Revised presentation and gated curriculum | Modified / Content Update | Content and curriculum | Synchronize copy and preserve enquiry integration |
| Existing media and forms | Temporary previews, Sheets enquiries | Media preview, local-only forms | Intentionally retained integration | Dialog, media, services | Preserve existing working service; document any missing fields or backend requirements |
| Navigation / routing | Home and not-found routes | Single page with expanded anchors | Modified | Header, home modules | Keep existing routes and browser navigation; use anchors for sections |
| Privacy and security | Sheets submission and browser-only quiz | Browser-only preview state and completion; no server access control | New / Backend Dependent | Services, UI, documentation | Do not claim local gates are secure; do not transmit private responses without consent |

Changes affect shared components, feature modules, local state, global styling and presentation. Existing router, environment variables, Sheets service, Apps Script backend and CNAME must remain intact. The HTML reference must not be modified.
