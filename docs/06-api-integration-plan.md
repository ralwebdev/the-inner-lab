# Enquiry integration

The frontend sends a form-encoded POST to `VITE_GOOGLE_SCRIPT_URL`; `google-apps-script/Code.gs` validates the request and appends a row to a configured Google Sheet. The response is JSON with `status: success` or `status: error` and a message. No deployment or real spreadsheet has been configured by this repository. The frontend README has deployment steps.

| Module | Endpoint | HTTP method | Request | Response | Authentication |
|---|---|---|---|---|---|
| Enquiries | Configured Apps Script `/exec` URL | POST | `{name,email,goal,learningGoal,phone,role,plan,course,consent}` | `{status,message?}` | Public web app; script runs as deploying account |
| Curriculum | None | — | Local static data | — | Public |

The endpoint is public and can receive unsolicited submissions; a URL in Vite is public and is not an API secret. Access control for the sheet, abuse prevention, privacy and retention practices, monitoring and quota management remain operator responsibilities. It does not collect payment or confirm enrolment. Previous browser-only registrations are not transferred automatically. ContentService redirects and browser network policies make a real deployed end-to-end test essential; a failure to receive a response does not prove the row was not saved.

The new script stores phone, profile and membership preference in columns G–I, after the existing six columns. `learningGoal` is the clean optional goal; `goal` includes a compatibility copy of profile and contact details for older script deployments. Legacy submissions without the new fields continue to work. Existing sheet rows are not parsed or migrated. Header setup refuses to overwrite conflicting data.
