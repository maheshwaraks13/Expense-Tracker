# SmartSpend — Combined Phase 8 + 9

This build adds account registration/sign-in, protected per-user financial records, profile settings, password changes, and display-currency preferences to the Phase 7 MongoDB app.

## Setup

1. Extract this ZIP and open the folder containing `package.json` in VS Code.
2. Open the VS Code terminal in that folder and run:

   ```bash
   npm install
   ```

3. Create a file named `.env.local` beside `package.json`.
4. Add your private settings (replace the example values):

   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER_HOST/smartspend?retryWrites=true&w=majority
   GEMINI_API_KEY=your_gemini_api_key
   AUTH_SECRET=PASTE_A_RANDOM_SECRET_HERE
   ```

5. Generate a strong `AUTH_SECRET` (do not share it). In the VS Code terminal on Windows, run:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

   Copy the generated output into `AUTH_SECRET=` in `.env.local`.

6. Save `.env.local`, then start the app:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000, create your account, and sign in.

If you change `.env.local`, stop the development server with `Ctrl+C` and run `npm run dev` again.

## What's included

### Phase 8 — Authentication and data security
- Registration and sign-in with email and password.
- Passwords hashed with bcrypt (never stored as plain text).
- Signed seven-day sessions stored in HTTP-only, SameSite=Lax cookies.
- Sign-out.
- Transaction and budget APIs require a valid session.
- Every transaction and budget query, update, and deletion is scoped to the signed-in user's ID.
- AI insights are generated from the signed-in user's saved transactions on the server. The browser cannot submit another user's transaction list to the AI endpoint.

### Phase 9 — Profile and settings
- Update profile name.
- View the account email used for sign-in.
- Change password after verifying the current password.
- Choose INR, USD, EUR, or GBP as the display currency.

## Existing MongoDB records from Phase 7

When the **first account** is registered, existing Phase 7 transactions and budgets that do not yet have a `userId` are assigned to that first account. This preserves the previous single-user project's records. Later accounts cannot see those records. Records that already have an owner are not reassigned.

## Important notes

- `.env.local` is private and is not included in this ZIP. Never upload it to GitHub or share its contents.
- Keep `AUTH_SECRET` private and stable. Changing it signs out existing sessions.
- Use a unique password and do not reuse a sensitive password from another service.
- This is a learning project. Before public production use, add rate limiting, email verification, password-reset flows, CSRF/origin protections for state-changing requests, monitoring, and a formal security review.
- MongoDB Atlas must allow your current IP in Network Access, and the database user must have the required read/write permissions.

## Main API routes

- `/api/auth/register` — create an account
- `/api/auth/login` — sign in
- `/api/auth/logout` — sign out
- `/api/auth/me` — current session
- `/api/auth/profile` — update name and currency
- `/api/auth/password` — change password
- `/api/transactions` — authenticated, per-user transaction records
- `/api/budgets` — authenticated, per-user budgets
- `/api/ai-insights` — authenticated insights from the user's saved records

## Troubleshooting

- **AUTH_SECRET error:** add a random secret of at least 32 characters to `.env.local`, then restart the dev server.
- **MONGODB_URI error:** check the Atlas connection string and replace its username, password, and cluster host.
- **Database connection failure:** check Atlas Network Access and database-user permissions.
- **Module not found after extracting:** run `npm install` from the project folder.
- **Currency not updating on a page already open:** navigate to another page and return, or refresh the page.
