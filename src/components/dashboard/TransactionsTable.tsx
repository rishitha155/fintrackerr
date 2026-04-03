import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Plus, Trash2, ArrowUpDown, Download } from "lucide-react";
import { Transaction, Category, TransactionType } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";

const allCategories: Category[] = [
  "Salary", "Freelance", "Investment", "Food & Dining", "Transportation",
  "Shopping", "Entertainment", "Utilities", "Healthcare", "Rent", "Travel", "Education",
];

function AddTransactionDialog({ onAdd }: { onAdd: (t: Omit<Transaction, "id">) => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    description: "", amount: "", category: "Food & Dining" as Category,
    type: "expense" as TransactionType, date: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = () => {
    if (!form.description || !form.amount) return;
    onAdd({ ...form, amount: parseFloat(form.amount) });
    setForm({ description: "", amount: "", category: "Food & Dining", type: "expense", date: new Date().toISOString().split("T")[0] });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="w-4 h-4" /> Add
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Add Transaction</DialogTitle></DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm(f => ({ ...f, type: v as TransactionType }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm(f => ({ ...f, category: v as Category }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{allCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Enter description" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Amount</Label>
              <Input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="0.00" />
            </div>
            <div>
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
          </div>
          <Button onClick={handleSubmit} className="w-full">Add Transaction</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TransactionsTable() {
  const { filteredTransactions, filters, setFilters, role, addTransaction, deleteTransaction } = useApp();

  const exportCSV = () => {
    const header = "Date,Description,Amount,Category,Type\n";
    const rows = filteredTransactions.map(t => `${t.date},"${t.description}",${t.amount},${t.category},${t.type}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSort = (by: "date" | "amount") => {
    if (filters.sortBy === by) setFilters({ sortOrder: filters.sortOrder === "asc" ? "desc" : "asc" });
    else setFilters({ sortBy: by, sortOrder: "desc" });
  };

  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <CardTitle className="text-base font-semibold">Transactions</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5">
              <Download className="w-4 h-4" /> CSV
            </Button>
            {role === "admin" && <AddTransactionDialog onAdd={addTransaction} />}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="pl-9"
            />
          </div>
          <Select value={filters.type} onValueChange={(v) => setFilters({ type: v as any })}>
            <SelectTrigger className="w-[130px]"><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.category} onValueChange={(v) => setFilters({ category: v as any })}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {allCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="text-left py-2 pr-4 font-medium">
                  <button onClick={() => toggleSort("date")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                    Date <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left py-2 pr-4 font-medium">Description</th>
                <th className="text-left py-2 pr-4 font-medium">Category</th>
                <th className="text-right py-2 pr-4 font-medium">
                  <button onClick={() => toggleSort("amount")} className="flex items-center gap-1 ml-auto hover:text-foreground transition-colors">
                    Amount <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                {role === "admin" && <th className="w-10" />}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredTransactions.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No transactions found</td></tr>
                ) : (
                  filteredTransactions.slice(0, 50).map((t) => (
                    <motion.tr
                      key={t.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-2.5 pr-4 font-mono text-muted-foreground text-xs">{t.date}</td>
                      <td className="py-2.5 pr-4">{t.description}</td>
                      <td className="py-2.5 pr-4">
                        <Badge variant="secondary" className="text-xs font-normal">{t.category}</Badge>
                      </td>
                      <td className={`py-2.5 pr-4 text-right font-mono font-medium ${t.type === "income" ? "text-income" : "text-expense"}`}>
                        {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString()}
                      </td>
                      {role === "admin" && (
                        <td className="py-2.5">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => deleteTransaction(t.id)}>
                            <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                          </Button>
                        </td>
                      )}
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
