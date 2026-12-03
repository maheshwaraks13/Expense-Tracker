# SmartSpend — Phase 7 (MongoDB Cloud Storage)

This version connects the existing SmartSpend frontend to MongoDB Atlas for transactions and budgets. It keeps the INR formatting and Gemini AI insights.

## Setup

1. Extract the ZIP and open the project folder in VS Code.
2. Open Terminal in the folder containing `package.json`.
3. Run `npm install`.
4. Create `.env.local` beside `package.json`.
5. Add your private values:

   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER_HOST/smartspend?retryWrites=true&w=majority
   GEMINI_API_KEY=your_gemini_api_key
   ```

6. Save `.env.local`, then run `npm run dev`.
7. Open http://localhost:3000.

## MongoDB

- `lib/mongodb.js` manages the Mongoose connection.
- `models/Transaction.js` and `models/Budget.js` define the database records.
- `/api/transactions` supports GET, POST and DELETE.
- `/api/budgets` supports GET, POST/upsert and DELETE.
- The browser contexts now load and update cloud records through these API routes.
- Existing localStorage transactions and budgets are imported once if the corresponding MongoDB collection is empty.

## Important security limitation

**This is a development milestone, not a production-ready multi-user financial app.** The current API routes do not authenticate requests and do not associate records with individual users. Anyone who can reach the deployed API could potentially read or modify records. Do not deploy this publicly or store sensitive financial information until authentication, per-user ownership checks, and authorization are implemented.

## Gemini

Gemini remains server-side. Transaction data is sent to Google only when the user explicitly requests AI insights. Keep the API key in `.env.local`, never in client-side code.

## Troubleshooting

- If `.env.local` changes, stop and restart the dev server.
- Check that Atlas Network Access allows your current IP.
- Check that the database user has read/write permissions.
- Never upload `.env.local` to GitHub or share its contents.
