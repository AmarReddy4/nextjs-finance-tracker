import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export default function SummaryCards({
  totalIncome,
  totalExpenses,
  balance,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-sm transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Income</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">
              {formatCurrency(totalIncome)}
            </p>
          </div>
          <div className="bg-emerald-100 p-3 rounded-lg">
            <TrendingUp className="text-emerald-600" size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-sm transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Expenses</p>
            <p className="text-2xl font-bold text-red-600 mt-1">
              {formatCurrency(totalExpenses)}
            </p>
          </div>
          <div className="bg-red-100 p-3 rounded-lg">
            <TrendingDown className="text-red-600" size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-sm transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">Balance</p>
            <p
              className={`text-2xl font-bold mt-1 ${
                balance >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {formatCurrency(balance)}
            </p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <Wallet className="text-blue-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
}
