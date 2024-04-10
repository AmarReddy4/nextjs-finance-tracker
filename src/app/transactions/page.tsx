import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc } from "drizzle-orm";
import TransactionList from "@/components/TransactionList";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const allTransactions = await db
    .select()
    .from(transactions)
    .orderBy(desc(transactions.date));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-gray-500 mt-1">
          All your transactions in one place
        </p>
      </div>

      <TransactionList transactions={allTransactions} />
    </div>
  );
}
