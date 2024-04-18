import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc, eq, sum } from "drizzle-orm";
import SummaryCards from "@/components/SummaryCards";
import CategoryChart from "@/components/CategoryChart";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const allTransactions = await db
    .select()
    .from(transactions)
    .orderBy(desc(transactions.date));

  const recentTransactions = allTransactions.slice(0, 5);

  const incomeResult = await db
    .select({ total: sum(transactions.amount) })
    .from(transactions)
    .where(eq(transactions.type, "income"));

  const expenseResult = await db
    .select({ total: sum(transactions.amount) })
    .from(transactions)
    .where(eq(transactions.type, "expense"));

  const totalIncome = Number(incomeResult[0]?.total ?? 0);
  const totalExpenses = Number(expenseResult[0]?.total ?? 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500 mt-1">Your financial overview</p>
      </div>

      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart transactions={allTransactions} />

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
          {recentTransactions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No transactions yet. Add your first transaction to get started.
            </p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        tx.type === "income" ? "bg-emerald-100" : "bg-red-100"
                      }`}
                    >
                      {tx.type === "income" ? (
                        <ArrowDownLeft className="text-emerald-600" size={16} />
                      ) : (
                        <ArrowUpRight className="text-red-600" size={16} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-sm text-gray-500">
                        {tx.category} &middot; {tx.date}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-semibold ${
                      tx.type === "income"
                        ? "text-emerald-600"
                        : "text-red-600"
                    }`}
                  >
                    {tx.type === "income" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
