# Finora — Personal Finance Tracker

Finora is a full-stack MERN personal finance application designed to help users track income and expenses, understand spending patterns, and monitor their financial health through a polished dashboard and meaningful analytics.

Unlike a basic expense tracker, Finora combines transaction management with dynamic financial calculations, monthly insights, smart search and filtering, and interactive data visualizations.

## ✨ Features

- Add income and expense transactions
- Edit existing transactions
- Delete transactions
- Dynamic current balance calculation
- Dynamic total income calculation
- Dynamic total expense calculation
- Persistent MongoDB transaction storage
- Complete transaction history
- Smart income and expense categories
- Transaction dates and optional notes
- Search transactions by title
- Filter transactions by type
- Filter transactions by category
- Monthly income summary
- Monthly expense summary
- Monthly savings calculation
- Savings rate calculation
- Top spending category insight
- Income vs expense bar chart
- Category-wise expense visualization
- Responsive financial dashboard
- Loading states
- Error states
- Empty states

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- Axios
- Recharts
- Custom CSS

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API

### Deployment

- Render
- GitHub

## 💰 Financial Calculations

Finora dynamically calculates:

- **Current Balance** = Total Income − Total Expenses
- **Monthly Savings** = Monthly Income − Monthly Expenses
- **Savings Rate** = (Monthly Savings ÷ Monthly Income) × 100

Financial totals are derived directly from transaction data. This ensures that all calculations automatically remain synchronized whenever a transaction is added, edited, or deleted.

## 📁 Project Architecture

```text
Finora/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        ├── pages/
        ├── services/
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

## 🧩 Key Components

- **TransactionForm** — Handles adding and editing transactions
- **TransactionList** — Displays transaction history and transaction actions
- **TransactionFilters** — Provides search and filtering functionality
- **MonthlyInsights** — Calculates monthly financial metrics
- **FinancialCharts** — Visualizes income, expenses, and category-wise spending
- **Dashboard** — Coordinates application data and all dashboard sections

## 🔗 REST API Endpoints

| Method | Endpoint                    | Description                   |
| ------ | --------------------------- | ----------------------------- |
| GET    | `/api/transactions`         | Get all transactions          |
| POST   | `/api/transactions`         | Create a new transaction      |
| GET    | `/api/transactions/summary` | Get dynamic financial summary |
| PUT    | `/api/transactions/:id`     | Update a transaction          |
| DELETE | `/api/transactions/:id`     | Delete a transaction          |

## 🔐 Environment Variables

### Backend

```env
PORT=5000
MONGO_URI=mongodb+srv://preetisha5120_db_user:lzz5RHUhLU1EESvO@cluster0.0he4rar.mongodb.net/finora?appName=Cluster0
```

### Frontend

```env
VITE_API_URL=https://finora-backend-zeay.onrender.com
```

Environment files are excluded from version control for security.

## 🚀 Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/preetisha08/Finora.git
cd Finora
```

### 2. Install and run the backend

```bash
cd backend
npm install
npm run dev
```

### 3. Open another terminal and run the frontend

```bash
cd frontend
npm install
npm run dev
```

## 🎨 Design

Finora has a unique financial dashboard identity featuring:

- Deep charcoal surfaces
- Warm ivory backgrounds
- Emerald income accents
- Coral expense accents
- Premium financial summary cards
- Professional analytics panels
- Clear visual separation between income and expenses
- Responsive layouts for desktop, tablet, and mobile devices

## 🌟 Project Highlights

- Built a complete full-stack MERN financial application
- Designed reliable dynamic financial calculations
- Implemented reusable transaction management components
- Created meaningful analytics from MongoDB transaction data
- Integrated interactive financial data visualizations
- Built advanced transaction search and filtering
- Designed a polished responsive financial dashboard
- Deployed the frontend and backend with production environment configuration

## 🔮 Future Improvements

- Budget planning and spending limits
- Date-range analytics
- CSV transaction export
- Recurring transaction support

## 👩‍💻 Author

**Preetisha Purkayastha**

B.Tech Computer Science and Engineering Student
