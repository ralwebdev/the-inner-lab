# HTML analysis

The reference is `original/inner-lab-v2.html`, a self-contained, responsive, single-page marketing and learning prototype. Its inline CSS defines a cream, green and rust palette, Georgia headings, a sticky header, desktop grids, and a mobile menu and bottom call to action. Its only graphic is an inline SVG; it loads no external JavaScript, fonts, or APIs. The links to a research paper and LinkedIn are external.

Sections cover the hero, reasons to learn, an OSCAR explainer, programmes and comparisons, membership and services, curriculum, takeaways, instructor, testimonials, resources, FAQ and a final call to action. Navigation uses fragment links, not separate screens. Details elements provide native accordions. The sole dialog hosts interest forms, reflection questions and resource prompts.

The curriculum array has 20 entries and filters to 8, 12 or 20. The four-question reflection selects all prompts tied for the lowest response and does not persist answers. Two resources can be downloaded as plain text. Enquiries require name, valid email and local-storage consent; optional goals and the selected offer are saved with a timestamp under `innerlab-leads`. Clearing registrations deletes that key. Storage errors are shown. No information is sent and no payment occurs.

There are no roles, authentication, API calls or server-side security controls. HTML required fields and email validation are the only form validation; browser storage is accessible to scripts on the origin. The original renders dynamic content through innerHTML, while the migration renders it as React text. Native dialog, links, form validation and details are important dependencies of the workflows.
