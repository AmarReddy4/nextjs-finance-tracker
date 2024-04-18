import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc, eq, like, and } from "drizzle-orm";
import TransactionList from "@/components/TransactionList";

export const dynamic = "force-dynamic";

interface TransactionsPageProps {
  searchParams: {
    type?: string;
    category?: string;
    search?: string;
  };
}

const categories = [
  "Salary",
  "Freelance",
  "Food",
  "Transportation",
  "Housing",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Education",
  "Other",
];

export default async function TransactionsPage({
  searchParams,
}: TransactionsPageProps) {
  const { type, category, search } = searchParams;

  const conditions = [];

  if (type && (type === "income" || type === "expense")) {
    conditions.push(eq(transactions.type, type));
  }

  if (category) {
    conditions.push(eq(transactions.category, category));
  }

  if (search) {
    conditions.push(like(transactions.description, `%${search}%`));
  }

  const allTransactions = await db
    .select()
    .from(transactions)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(transactions.date));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Transactions</h1>
        <p className="text-gray-500 mt-1">
          All your transactions in one place
        </p>
      </div>

      <form className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            name="search"
            placeholder="Search transactions..."
            defaultValue={search ?? ""}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
          <select
            name="type"
            defaultValue={type ?? ""}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            name="category"
            defaultValue={category ?? ""}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
          >
            Filter
          </button>
        </div>
      </form>

      <TransactionList transactions={allTransactions} />
    </div>
  );
}
