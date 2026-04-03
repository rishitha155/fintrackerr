export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Food & Dining"
  | "Transportation"
  | "Shopping"
  | "Entertainment"
  | "Utilities"
  | "Healthcare"
  | "Rent"
  | "Travel"
  | "Education";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

const categories: Record<TransactionType, Category[]> = {
  income: ["Salary", "Freelance", "Investment"],
  expense: ["Food & Dining", "Transportation", "Shopping", "Entertainment", "Utilities", "Healthcare", "Rent", "Travel", "Education"],
};

const incomeDescriptions: Record<string, string[]> = {
  Salary: ["Monthly Salary", "Bonus Payment", "Overtime Pay"],
  Freelance: ["Web Design Project", "Consulting Fee", "Content Writing"],
  Investment: ["Stock Dividends", "Crypto Gains", "Mutual Fund Returns"],
};

const expenseDescriptions: Record<string, string[]> = {
  "Food & Dining": ["Grocery Store", "Restaurant Dinner", "Coffee Shop", "Food Delivery"],
  Transportation: ["Gas Station", "Uber Ride", "Metro Pass", "Car Maintenance"],
  Shopping: ["Amazon Purchase", "Clothing Store", "Electronics", "Home Decor"],
  Entertainment: ["Netflix Subscription", "Concert Tickets", "Movie Night", "Gaming"],
  Utilities: ["Electric Bill", "Internet Bill", "Water Bill", "Phone Bill"],
  Healthcare: ["Pharmacy", "Doctor Visit", "Gym Membership", "Health Insurance"],
  Rent: ["Monthly Rent", "Parking Fee"],
  Travel: ["Flight Tickets", "Hotel Stay", "Airbnb"],
  Education: ["Online Course", "Books", "Workshop Fee"],
};

function randomBetween(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < 6; i++) {
    const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
    
    // 1-2 income transactions per month
    const incomeCount = Math.floor(Math.random() * 2) + 1;
    for (let j = 0; j < incomeCount; j++) {
      const cat = pickRandom(categories.income);
      const day = Math.floor(Math.random() * 28) + 1;
      const date = new Date(month.getFullYear(), month.getMonth(), day);
      transactions.push({
        id: `txn-${i}-inc-${j}`,
        date: date.toISOString().split("T")[0],
        description: pickRandom(incomeDescriptions[cat]),
        amount: cat === "Salary" ? randomBetween(4000, 6000) : randomBetween(200, 2000),
        category: cat,
        type: "income",
      });
    }

    // 5-10 expense transactions per month
    const expenseCount = Math.floor(Math.random() * 6) + 5;
    for (let j = 0; j < expenseCount; j++) {
      const cat = pickRandom(categories.expense);
      const day = Math.floor(Math.random() * 28) + 1;
      const date = new Date(month.getFullYear(), month.getMonth(), day);
      const descs = expenseDescriptions[cat];
      transactions.push({
        id: `txn-${i}-exp-${j}`,
        date: date.toISOString().split("T")[0],
        description: pickRandom(descs),
        amount: cat === "Rent" ? randomBetween(1200, 1800) : randomBetween(5, 300),
        category: cat,
        type: "expense",
      });
    }
  }

  return transactions.sort((a, b) => b.date.localeCompare(a.date));
}

export const CATEGORY_COLORS: Record<string, string> = {
  Salary: "hsl(160, 84%, 39%)",
  Freelance: "hsl(200, 80%, 50%)",
  Investment: "hsl(280, 65%, 60%)",
  "Food & Dining": "hsl(38, 92%, 50%)",
  Transportation: "hsl(200, 80%, 50%)",
  Shopping: "hsl(340, 75%, 55%)",
  Entertainment: "hsl(280, 65%, 60%)",
  Utilities: "hsl(220, 60%, 50%)",
  Healthcare: "hsl(160, 60%, 45%)",
  Rent: "hsl(0, 72%, 51%)",
  Travel: "hsl(38, 80%, 55%)",
  Education: "hsl(200, 60%, 55%)",
};
