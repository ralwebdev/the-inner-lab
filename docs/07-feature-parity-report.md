# Feature parity report

Statuses describe implementation in code; the test column distinguishes automation from unverified manual checks. A frontend implementation does not imply server functionality.

| Original feature | React module | React component | Status | Test status | Remarks |
|---|---|---|---|---|---|
| Responsive navigation and anchors | Site | Header | Fully Implemented | Manual responsive check pending | Mobile menu closes on selection |
| Educational content, OSCAR, FAQs and native accordions | Site | Section components | Fully Implemented | Manual regression pending | Original copy and CSS retained |
| Pricing, comparison, membership and services | Offerings | Section components | Fully Implemented | Manual regression pending | All offer buttons open enquiry |
| Curriculum filters and module details | Curriculum | Curriculum | Fully Implemented | Automated filter test passed | 8, 12 or 20 entries |
| Enquiries, validation and local storage | Engagement | LeadForm, Footer | Fully Implemented | Automated save and clear test passed | Original storage key and data shape; invalid input not separately tested |
| Reflection and tied-lowest suggestions | Engagement | Reflection | Fully Implemented | Automated reflection test passed | Answers not stored |
| Resource prompts and downloads | Engagement | Resource | Fully Implemented | Manual download check pending | Text file created in browser |
| External paper and LinkedIn links | Site | Section components | Fully Implemented | Manual check pending | External destinations preserved |
| Backend registration, payments and authentication | None | None | Not Applicable | Not tested | Not present in original; real services require backend work |
