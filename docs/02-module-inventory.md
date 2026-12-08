# Module inventory

| Module | Submodule | Page | Components | Workflow | Dependencies |
|---|---|---|---|---|---|
| Site content | Navigation and education | Home | Header, content sections, Footer | Browse anchors and accordions | Fragment navigation, responsive CSS |
| Offerings | Pricing and services | Home | Pricing sections, comparison table | Select an offer and enquire | Enquiry dialog |
| Curriculum | Module list | Home | Curriculum | Filter 20 entries by programme | Curriculum data, local state |
| Engagement | Enquiry | Home dialog | EnquiryForm | Validate and save interest or clear registrations | Browser localStorage |
| Engagement | Reflection | Home dialog | Reflection | Answer four questions and receive tied-lowest suggestions | Local form state |
| Engagement | Resources | Home dialog | Resource | View and download prompts | Browser Blob and download support |

All modules are public. The content is static; enquiries take name, email, optional goal and consent and output a local record or error. Reflection takes four ratings and outputs suggestions without storing answers. Resources output a text file. Proposed APIs are documented separately; no server state exists.
