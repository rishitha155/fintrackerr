import { Header } from "@/components/dashboard/Header";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { BalanceTrend } from "@/components/dashboard/BalanceTrend";
import { SpendingBreakdown } from "@/components/dashboard/SpendingBreakdown";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Header />

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-muted/60">
            <TabsTrigger value="overview" className="gap-1.5">
              <LayoutDashboard className="w-4 h-4" /> Overview
            </TabsTrigger>
            <TabsTrigger value="transactions" className="gap-1.5">
              <ArrowLeftRight className="w-4 h-4" /> Transactions
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-1.5">
              <Lightbulb className="w-4 h-4" /> Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <SummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BalanceTrend />
              <SpendingBreakdown />
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <TransactionsTable />
          </TabsContent>

          <TabsContent value="insights">
            <InsightsPanel />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
