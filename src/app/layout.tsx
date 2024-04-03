import type { Metadata } from "next";
import Link from "next/link";
import { LayoutDashboard, List, PlusCircle } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finance Tracker",
  description: "Personal finance tracker dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <nav className="bg-white border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <Link
                  href="/"
                  className="text-xl font-bold text-emerald-600"
                >
                  Finance Tracker
                </Link>
                <div className="flex items-center gap-6">
                  <Link
                    href="/"
                    className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <LayoutDashboard size={18} />
                    <span className="text-sm font-medium">Dashboard</span>
                  </Link>
                  <Link
                    href="/transactions"
                    className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <List size={18} />
                    <span className="text-sm font-medium">Transactions</span>
                  </Link>
                  <Link
                    href="/add"
                    className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    <PlusCircle size={18} />
                    <span className="text-sm font-medium">Add</span>
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
