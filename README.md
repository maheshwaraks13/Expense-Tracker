# SmartSpend – AI-Powered Personal Expense Tracker

## 1. Project Overview

SmartSpend is an AI-powered personal expense tracking application designed to help users manage their income, expenses, budgets and financial activities efficiently.

The application provides an interactive dashboard, transaction management, budget tracking, financial analytics and AI-powered spending insights using Google Gemini.

SmartSpend uses MongoDB Atlas to store financial records securely and provides user authentication so that each user can manage their own financial data.

## 2. Project Objectives

- Track daily income and expenses.
- Monitor personal financial activities.
- Create and manage monthly budgets.
- Analyze spending habits through charts and reports.
- Generate AI-powered financial insights.
- Provide secure user registration and login.
- Allow users to manage their profile and preferences.

## 3. Features

### Dashboard
- View financial summaries.
- Monitor total income and expenses.
- View balance information.
- Display recent transactions.
- Visualize financial activities.

### Transaction Management
- Add income and expense transactions.
- View saved transactions.
- Categorize financial activities.
- Delete transactions.
- Store transaction records in MongoDB.

### Budget Management
- Create monthly budgets.
- Set category-wise spending limits.
- Monitor budget progress.
- Store budget information in MongoDB.

### Analytics
- View spending breakdowns.
- Analyze financial trends.
- Visualize financial data using charts.
- Understand spending patterns.

### AI Financial Insights
- Google Gemini integration.
- Analyze saved transaction data.
- Generate personalized spending insights.
- Provide suggestions for better money management.
- Identify spending patterns and areas to watch.

### User Authentication
- User registration.
- User login and logout.
- Secure password hashing.
- Protected user sessions.
- Separate financial records for each user.

### Profile and Settings
- Update profile name.
- View registered email address.
- Change account password.
- Select display currency.
- Supported currencies: INR, USD, EUR and GBP.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js 15 | Application framework |
| React 19 | User interface |
| JavaScript | Application programming |
| Tailwind CSS 4 | Styling |
| MongoDB Atlas | Cloud database |
| Mongoose | Database management |
| Google Gemini API | AI-powered insights |
| Recharts | Data visualization |
| Lucide React | Icons |
| bcryptjs | Password hashing |
| jose | Secure session tokens |
| Node.js | Development runtime |

## 5. Project Structure

```text
SmartSpend/
│
├── app/
│   ├── ai-assistant/
│   ├── ai-insights/
│   ├── analytics/
│   ├── api/
│   │   ├── ai-insights/
│   │   ├── auth/
│   │   ├── budgets/
│   │   └── transactions/
│   ├── budgets/
│   ├── dashboard/
│   ├── settings/
│   ├── transactions/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── analytics/
│   ├── auth/
│   ├── budgets/
│   ├── common/
│   ├── dashboard/
│   ├── layout/
│   └── transactions/
│
├── context/
│   ├── AuthContext.jsx
│   ├── BudgetContext.jsx
│   └── TransactionContext.jsx
│
├── lib/
│   ├── auth.js
│   └── mongodb.js
│
├── models/
│   ├── User.js
│   ├── Transaction.js
│   └── Budget.js
│
├── public/
│
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── README.md
```

## 6. Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- Visual Studio Code
- MongoDB Atlas account
- Google Gemini API key

### Step 1: Extract the Project

Extract the SmartSpend ZIP file and open the project folder in Visual Studio Code.

### Step 2: Install Dependencies

Open the terminal inside the project folder and run:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a file named `.env.local` in the root directory of the project.

Add the following:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
AUTH_SECRET=your_generated_secret
```

Replace the example values with your actual credentials.

Generate a secure authentication secret using:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

**Important:** Never share `.env.local` or upload it to a public repository.

### Step 4: Start the Application

Run:

```bash
npm run dev
```

### Step 5: Open the Application

Visit:

http://localhost:3000

Register a new account or sign in to access SmartSpend.

## 7. Database Configuration

SmartSpend uses MongoDB Atlas as its cloud database.

The application uses Mongoose to manage database connections and models.

### Database Models

**User Model**
- Name
- Email
- Password hash
- Currency preference

**Transaction Model**
- User ID
- Transaction title
- Amount
- Category
- Transaction type
- Date

**Budget Model**
- User ID
- Category
- Budget limit
- Month

Each user's transactions and budgets are associated with their account.

## 8. Authentication and Security

SmartSpend includes the following security features:

- Passwords are hashed using bcryptjs.
- User sessions are signed using jose.
- Sessions are stored in HTTP-only cookies.
- Transaction and budget APIs require authentication.
- Database queries are scoped to the authenticated user.
- Gemini insights use the authenticated user's saved transactions.

Environment variables are used to protect database credentials, API keys and authentication secrets.

## 9. AI Integration

SmartSpend integrates Google Gemini through the official `@google/genai` SDK.

The AI feature analyzes the signed-in user's saved financial transactions and generates insights to help users understand their spending habits.

The AI functionality is intended for educational financial guidance and does not replace professional financial advice.

## 10. Available Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint checks |

## 11. Future Enhancements

Possible future improvements include:

- Export transactions as PDF or Excel.
- Email verification.
- Password reset functionality.
- Recurring transaction management.
- Financial reminders and notifications.
- Advanced financial reports.
- Mobile application support.
- Improved financial forecasting.

## 12. Conclusion

SmartSpend provides a convenient platform for managing personal finances through transaction tracking, budget management, analytics and AI-powered insights.

By combining modern web technologies, cloud database storage and artificial intelligence, the project aims to make personal financial management easier, more organized and more accessible.

---

**Project Name:** SmartSpend  
**Project Type:** AI-Powered Personal Expense Tracker  
**Framework:** Next.js  
**Database:** MongoDB Atlas  
**AI Integration:** Google Gemini  
**Language:** JavaScript
