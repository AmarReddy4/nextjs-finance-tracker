"use client";

import { Transaction } from "@/db/schema";
import { deleteTransaction } from "@/app/actions";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, Trash2 } from "lucide-react";

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({
  transactions,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <p className="text-gray-500 text-center py-8">
        No transactions found.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((tx) => (
        <div
          key={tx.id}
          className="flex items-center justify-between py-3 px-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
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
          <div className="flex items-center gap-4">
            <p
              className={`font-semibold ${
                tx.type === "income" ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {tx.type === "income" ? "+" : "-"}
              {formatCurrency(tx.amount)}
            </p>
            <button
              onClick={() => deleteTransaction(tx.id)}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              title="Delete transaction"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
