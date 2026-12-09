# The Inner Lab frontend

A React conversion of the original single-page educational prototype. Enquiries can be submitted to Google Sheets through the supplied Apps Script. The original reference remains in `../original/`.

## Stack and structure

React, Vite, React Router, plain CSS, Vitest and React Testing Library. `src/modules` contains the original content sections and curriculum; `src/components` contains navigation and dialog workflows; `src/services` contains the enquiry client and legacy browser-storage cleanup; `src/styles` contains the original styles. `src/App.jsx` defines the routes.

## Run locally

```sh
cd frontend
npm install
npm run dev
```

Use `npm run build` to create `dist/`, `npm run lint` for static checks, and `npm run test` for the automated suite. Copy `.env.example` to `.env.local` and set `VITE_GOOGLE_SCRIPT_URL` to the deployed web app's `/exec` URL. Restart the dev server after changing it; production builds must be rebuilt with the variable set. Vite embeds this URL in public frontend code: never put secrets in Vite variables. The other example variables are reserved and do not change the current data source.

## Backend integration

1. Create a Google Sheet. Copy its spreadsheet ID from the URL between `/d/` and `/edit`.
2. In Apps Script, create a project and paste in `../google-apps-script/Code.gs`. In **Project Settings → Script properties**, add `SPREADSHEET_ID` with the copied ID. The deploying Google account must have edit access to the spreadsheet.
3. Select **Deploy → New deployment → Web app**, choose **Execute as: Me** and **Who has access: Anyone**, authorize the requested permissions, and deploy. Workspace administrators may restrict these settings. Copy the deployment's `/exec` URL into `frontend/.env.local` as `VITE_GOOGLE_SCRIPT_URL`.
4. In Apps Script, select `setupEnquirySheet` from the function dropdown and click **Run**. Authorize it if prompted. It creates the `Enquiries` tab with `Submitted at (UTC)`, `Name`, `Email`, `Learning goal`, `Topic`, `Consent`, `Mobile / WhatsApp`, `Profile`, and `Membership preference`. An existing six-column sheet is extended only when columns G–I are empty; existing rows are not changed. If headers or data in those columns conflict, the script stops rather than overwriting them.
5. Restart the frontend, submit a test enquiry, and verify the row in the sheet's `Enquiries` tab. When editing the script later, update the deployment to a new version.

For an existing deployment, paste the updated `Code.gs`, save it, run `setupEnquirySheet`, and use **Deploy → Manage deployments → Edit → New version → Deploy** before publishing the updated frontend. Existing entries that combined profile or phone with the learning goal remain unchanged in that field. During an upgrade, the frontend also sends a combined `goal` for older script deployments, so those details are retained even before the script is updated.

The endpoint is public so anonymous visitors can submit; its URL is not a secret or an authentication mechanism. Restrict spreadsheet access, account for spam and quotas, and publish an appropriate privacy and retention policy before launch. No payment is collected. A network error can occur after a row is saved, so check the sheet for duplicates before retrying. Old prototype registrations may remain in browser storage; they are not automatically migrated. See `../docs/06-api-integration-plan.md`.

## GitHub Pages

The repository workflow in `.github/workflows/deploy-pages.yml` builds the site and deploys it to GitHub Pages on pushes to `main` or manual runs. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Under **Settings → Secrets and variables → Actions → Variables**, create a repository variable named `VITE_GOOGLE_SCRIPT_URL` containing the Apps Script `/exec` URL. The workflow requires this value so the live form is not published without its endpoint. The URL is embedded in the public website and is not a secret. If the variable is changed, run the workflow again to rebuild the site.

From `frontend/`, use `npm run build:pages` to build for `https://ralwebdev.github.io/the-inner-lab/` and `npm run preview` to preview that build locally at `/the-inner-lab/`. After committing your changes to the local `main` branch and configuring `origin`, run `npm run deploy` to lint, test, build, and push `main` to `origin`. The push triggers the GitHub Actions workflow; the command does not stage or commit files, and GitHub must have Pages and the repository variable configured as described above. To publish a root site or custom domain, use the regular build or the workflow's automatically detected base path rather than the fixed `build:pages` path.

The workflow uses the Pages base path for project sites, and React Router uses that base. GitHub Pages does not provide a general SPA fallback for direct requests to arbitrary routes: the site's home page and section links work, but directly loading an unknown path shows GitHub's 404 page. A custom domain or repository-root site uses the root base path. For more information, see [Vite's static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).
