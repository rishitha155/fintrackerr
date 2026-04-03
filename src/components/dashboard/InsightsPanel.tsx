import { useMemo } from "react";
import { useApp } from "@/contexts/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Lightbulb, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

export function InsightsPanel() {
  const { transactions } = useApp();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Highest spending category
    const catMap = new Map<string, number>();
    expenses.forEach((t) => catMap.set(t.category, (catMap.get(t.category) || 0) + t.amount));
    const topCategory = Array.from(catMap.entries()).sort((a, b) => b[1] - a[1])[0];

    // Monthly comparison
    const monthMap = new Map<string, { income: number; expenses: number }>();
    transactions.forEach((t) => {
      const m = t.date.substring(0, 7);
      const e = monthMap.get(m) || { income: 0, expenses: 0 };
      if (t.type === "income") e.income += t.amount; else e.expenses += t.amount;
      monthMap.set(m, e);
    });
    const months = Array.from(monthMap.entries()).sort((a, b) => b[0].localeCompare(a[0]));
    const currentMonth = months[0];
    const lastMonth = months[1];

    const result = [];

    if (topCategory) {
      result.push({
        icon: BarChart3,
        title: "Top Spending Category",
        value: topCategory[0],
        detail: `₹${Math.round(topCategory[1]).toLocaleString()} total spent`,
        color: "text-warning",
        bg: "bg-warning/10",
      });
    }

    if (currentMonth && lastMonth) {
      const diff = currentMonth[1].expenses - lastMonth[1].expenses;
      const pct = lastMonth[1].expenses > 0 ? Math.round((diff / lastMonth[1].expenses) * 100) : 0;
      result.push({
        icon: diff > 0 ? TrendingUp : TrendingDown,
        title: "Monthly Expense Change",
        value: `${diff > 0 ? "+" : ""}${pct}%`,
        detail: `${diff > 0 ? "Increased" : "Decreased"} from last month`,
        color: diff > 0 ? "text-expense" : "text-income",
        bg: diff > 0 ? "bg-expense/10" : "bg-income/10",
      });
    }

    const avgExpense = expenses.length > 0 ? expenses.reduce((s, t) => s + t.amount, 0) / expenses.length : 0;
    result.push({
      icon: Lightbulb,
      title: "Avg Transaction",
      value: `₹${Math.round(avgExpense).toLocaleString()}`,
      detail: `Across ${expenses.length} expense transactions`,
      color: "text-primary",
      bg: "bg-primary/10",
    });

    if (incomes.length > 0 && expenses.length > 0) {
      const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
      const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
      const savingsRate = Math.round(((totalInc - totalExp) / totalInc) * 100);
      result.push({
        icon: TrendingUp,
        title: "Savings Rate",
        value: `${savingsRate}%`,
        detail: savingsRate > 0 ? "You're saving money!" : "Spending exceeds income",
        color: savingsRate > 0 ? "text-income" : "text-expense",
        bg: savingsRate > 0 ? "bg-income/10" : "bg-expense/10",
      });
    }

    return result;
  }, [transactions]);

  return (
    <Card className="glass-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Insights</CardTitle>
      </CardHeader>
      <CardContent>
        {insights.length === 0 ? (
          <p className="text-muted-foreground text-sm py-4 text-center">Add transactions to see insights</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {insights.map((insight, i) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
              >
                <div className={`p-2 rounded-lg ${insight.bg}`}>
                  <insight.icon className={`w-4 h-4 ${insight.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{insight.title}</p>
                  <p className="text-lg font-bold">{insight.value}</p>
                  <p className="text-xs text-muted-foreground">{insight.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
