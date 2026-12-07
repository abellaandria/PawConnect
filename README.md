# PawConnect

COMP229 – Web Application Development. A MERN application for browsing rescued dogs and cats and managing adoption listings. The seeded people, rescue names and pet profiles are fictional.

## Run locally

Use Node 20.19+ or 22.12+ and a MongoDB instance. From the project root:

```sh
npm ci
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env`. Set `MONGODB_URI` to a local MongoDB database or an Atlas database your team can access. Set `JWT_SECRET` to a random string of at least 32 characters and choose a `DEMO_PASSWORD`. Keep port 3001 for development because the Vite proxy uses it. Keep your real `.env` private.

```sh
npm run seed
npm run dev
```

Open http://localhost:5173. Use either `maple@example.test` or `cedar@example.test` with your configured demo password. Seed only a demo database. To change an already seeded account’s password, use a new demo database or update the seeded account’s password hash explicitly. Public registration creates visitor accounts.

For a production-style local run, use `npm run build` followed by `npm start`. Open http://localhost:3001.

## MVC and API

The React views live in `src/`. Express wires models, controllers and routes under `server/`. MongoDB stores `users` and `pets`. The pet controller restricts updates and deletes to the staff account that owns the listing. Accounts currently represent a single rescue staff owner. Staff within one rescue would need shared organization membership in a later release.

| Endpoint | Access |
|---|---|
| POST /api/users/register | Public. Creates a visitor account. |
| POST /api/users/login | Public. Returns a time-limited JWT. |
| GET /api/users | Signed-in users. Returns names and roles. |
| GET /api/users/me | Read your own profile. |
| PATCH /api/users/me | Change your own name and email. |
| DELETE /api/users/me | Delete your own account after removing any listings you own. |
| GET /api/pets and GET /api/pets/:id | Public. |
| GET /api/pets/mine | Signed-in staff. |
| POST /api/pets | Signed-in staff. |
| PATCH /api/pets/:id and DELETE /api/pets/:id | Staff member who owns the listing. |

Import `docs/PawConnect.postman_collection.json` and set the local **demoPassword** collection variable to the seeded password. With the API running, use the collection runner in order. It creates and deletes a temporary listing and verifies that it is gone. It also creates a visitor test account with a unique email. Use a demo database.

## Tests and evidence

Run `npm test` for the catalog filter unit tests. The test output and screenshot are in `docs/evidence`.

With a separate, seeded MongoDB demo database and `npm run dev` running, use the seed password to launch Cypress. On PowerShell:

```powershell
$env:PAWCONNECT_DEMO_PASSWORD = Read-Host "Demo staff password"
npm run test:e2e
Remove-Item Env:PAWCONNECT_DEMO_PASSWORD
```

On Bash, use `read -rs PAWCONNECT_DEMO_PASSWORD`, then
`export PAWCONNECT_DEMO_PASSWORD`, `npm run test:e2e`, and
`unset PAWCONNECT_DEMO_PASSWORD`. If the Cypress desktop binary was skipped on install, run `npx cypress install` first.

The Cypress spec covers visitor account CRUD and staff listing CRUD. Cypress writes evidence to `cypress/videos` and `cypress/screenshots`. The local browser evidence in `docs/evidence` was generated separately against the production build and a local MongoDB database. If your instructor provided a specific AI Cypress recorder workflow, follow it for the submitted Cypress recording.

## Vercel deployment

Import the team GitHub repository as a Vercel project with this package's directory as the project root. Vercel serves the Vite build and forwards `/api/*` to one Express function. Set these variables in Vercel for the intended deployment environment before deploying:

| Variable | Value |
|---|---|
| MONGODB_URI | Atlas connection string including the demo database name. |
| JWT_SECRET | A privately generated random secret of at least 32 characters. |

Configure the Atlas network access and a database user for the deployment. Run `npm run seed` locally with the Atlas URI in your ignored `.env` to populate the demo database. Keep `DEMO_PASSWORD` local. After deployment, check the homepage, `/api/pets`, and account and staff workflows against the live URL.

For the CI/CD evidence, screenshot the deployed page, make a small visible change on a new GitHub branch, and merge it to the production branch. Once Vercel marks the new deployment ready, refresh the same page and capture the after screenshot. Keep the actual Vercel URL and merge link with those screenshots.

## Part 2 presentation and submission

Use two slides. Slide one includes the team contract logo, full names, student IDs, COMP229 – Web Application Development, and the project type. Slide two includes a current photo, name, and role for each teammate. Include team materials supplied by the group.

For the 5–10 minute Part A recording, show both slides, demo browsing and account CRUD, then sign in as staff and demo listing CRUD. Show how the React UI calls the Express API and how the user and staff middleware protect those routes. Upload the narrated walkthrough and check the instructor can open the link.

For the final submission, include the source ZIP, EDD v3 PDF, real task board and backlog export, GitHub URL with genuine team commits, Vercel URL, and test and CI/CD evidence. See the assignment handout for formatting and due date.

## Demo photo sources

- [Hero](https://images.unsplash.com/photo-1599692392256-2d084495fe15)
- [Maple](https://images.unsplash.com/photo-1552053831-71594a27632d)
- [Mochi](https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba)
- [Finn](https://images.unsplash.com/photo-1558788353-f76d92427f16)
