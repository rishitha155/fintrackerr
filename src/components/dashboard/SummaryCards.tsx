import { useApp } from "@/contexts/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const fmt = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

const cards = [
  { key: "balance", label: "Total Balance", icon: Wallet, colorClass: "text-primary", bgClass: "bg-primary/10" },
  { key: "income", label: "Total Income", icon: TrendingUp, colorClass: "text-income", bgClass: "bg-income/10" },
  { key: "expenses", label: "Total Expenses", icon: TrendingDown, colorClass: "text-expense", bgClass: "bg-expense/10" },
] as const;

export function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses } = useApp();
  const values = { balance: totalBalance, income: totalIncome, expenses: totalExpenses };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c, i) => (
        <motion.div
          key={c.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.35 }}
        >
          <Card className="glass-card hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">{c.label}</span>
                <div className={`p-2 rounded-lg ${c.bgClass}`}>
                  <c.icon className={`w-4 h-4 ${c.colorClass}`} />
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight">{fmt(values[c.key])}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
