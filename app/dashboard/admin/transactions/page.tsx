
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  Search,
  Loader2,
  Store,
  DollarSign,
  RefreshCw,
  Crown,
  Users,
} from "lucide-react";
import { toast } from "sonner";

type Transaction = {
  _id: string;
  vendorName: string;
  vendorEmail: string;
  businessName: string;
  subscriptionPlan: string;
  paymentType: string;
  amount: number;
  currency: string;
};

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchTransactions = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/transactions`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load transactions"
        );
      }

      setTransactions(data.transactions || []);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    queueMicrotask(() => {
      void fetchTransactions();
    });
  }, []);

  const filteredTransactions = useMemo(() => {
    const query = search.toLowerCase().trim();

    return transactions.filter((item) => {
      return (
        item.vendorName?.toLowerCase().includes(query) ||
        item.vendorEmail?.toLowerCase().includes(query) ||
        item.businessName?.toLowerCase().includes(query)
      );
    });
  }, [transactions, search]);

  const totalVendors = transactions.length;

  return (
    <div className="min-h-screen bg-[#faf8f3] p-4 md:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[#a36b3e]">
            <CreditCard size={17} />
            <span className="font-medium">
              Admin / Transactions
            </span>
          </div>

          <h1 className="text-2xl font-bold text-[#30251e] md:text-3xl">
            Transactions
          </h1>

          <p className="mt-2 text-sm text-[#82766b]">
            View vendor premium subscription information.
          </p>
        </div>

        <button
          onClick={() => {
            setLoading(true);
            setError("");
            void fetchTransactions();
          }}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#e8dfd2] bg-white px-4 py-2.5 text-sm font-medium text-[#49372b] transition hover:bg-[#f5eee4] disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <SummaryCard
          title="Premium Vendors"
          value={totalVendors.toString()}
          icon={<Users size={21} />}
        />

        <SummaryCard
          title="Premium Plan Price"
          value="$9.99"
          icon={<DollarSign size={21} />}
        />

        <SummaryCard
          title="Payment Type"
          value="One-time"
          icon={<CreditCard size={21} />}
        />

      </div>

      {/* Main Table */}
      <div className="overflow-hidden rounded-xl border border-[#e9e0d4] bg-white">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#eee7dc] p-5 sm:flex-row sm:items-center">

          <div>
            <div className="flex items-center gap-2">
              <Crown size={19} className="text-[#b77945]" />

              <h2 className="font-semibold text-[#30251e]">
                Premium Vendors
              </h2>
            </div>

            <p className="mt-1 text-xs text-[#928579]">
              Vendors currently subscribed to the Premium plan.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8d7f]"
            />

            <input
              type="text"
              placeholder="Search vendor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-[#e9e0d4] bg-[#faf8f3] py-2.5 pl-10 pr-4 text-sm text-[#49372b] outline-none transition placeholder:text-[#aa9c8e] focus:border-[#b77945]"
            />
          </div>

        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-64 items-center justify-center gap-3 text-[#8b7664]">
            <Loader2 size={22} className="animate-spin" />
            <span className="text-sm">
              Loading vendor information...
            </span>
          </div>
        ) : error ? (
          /* Error */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm font-medium text-red-600">
              {error}
            </p>

            <button
              onClick={fetchTransactions}
              className="rounded-lg bg-[#49372b] px-4 py-2 text-sm text-white transition hover:bg-[#604a39]"
            >
              Try Again
            </button>
          </div>
        ) : filteredTransactions.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="rounded-full bg-[#f5eee4] p-4">
              <Store size={28} className="text-[#a36b3e]" />
            </div>

            <h3 className="font-semibold text-[#49372b]">
              No vendors found
            </h3>

            <p className="max-w-sm text-sm text-[#928579]">
              {search
                ? "No vendors match your search."
                : "There are currently no premium vendors."}
            </p>
          </div>
        ) : (
          /* Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="bg-[#faf8f3] text-xs uppercase tracking-wide text-[#82766b]">
                <tr>
                  <th className="px-5 py-4">
                    Vendor
                  </th>

                  <th className="px-5 py-4">
                    Business
                  </th>

                  <th className="px-5 py-4">
                    Subscription Plan
                  </th>

                  <th className="px-5 py-4">
                    Payment Type
                  </th>

                  <th className="px-5 py-4">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eee7dc]">

                {filteredTransactions.map((item) => (
                  <tr
                    key={item._id}
                    className="transition hover:bg-[#fdfbf7]"
                  >

                    {/* Vendor */}
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#30251e]">
                        {item.vendorName}
                      </p>

                      <p className="mt-1 text-xs text-[#928579]">
                        {item.vendorEmail}
                      </p>
                    </td>

                    {/* Business */}
                    <td className="px-5 py-4 text-[#594b3e]">
                      {item.businessName}
                    </td>

                    {/* Plan */}
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        <Crown size={13} />
                        Premium
                      </span>
                    </td>

                    {/* Payment Type */}
                    <td className="px-5 py-4 text-[#594b3e]">
                      {item.paymentType}
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4">
                      <span className="font-bold text-[#30251e]">
                        ${item.amount.toFixed(2)}
                      </span>

                      <span className="ml-1 text-xs text-[#928579]">
                        {item.currency}
                      </span>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {!loading && !error && (
          <div className="border-t border-[#eee7dc] px-5 py-4">
            <p className="text-xs text-[#928579]">
              Showing {filteredTransactions.length} of{" "}
              {transactions.length} premium vendors
            </p>
          </div>
        )}

      </div>

      {/* Information Notice */}
      <div className="mt-6 rounded-xl border border-[#e9e0d4] bg-[#f5eee4] p-4">
        <div className="flex items-start gap-3">
          <CreditCard
            size={19}
            className="mt-0.5 shrink-0 text-[#a36b3e]"
          />

          <div>
            <h3 className="text-sm font-semibold text-[#49372b]">
              Read-only subscription information
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#82766b]">
              Admins can view vendor subscription information.
              Payment amounts and subscription details cannot be
              modified from this page. The $9.99 amount represents
              the configured Premium plan price, not independently
              verified payment history.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#e9e0d4] bg-white p-5 transition hover:shadow-sm">

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-[#82766b]">
          {title}
        </p>

        <div className="rounded-lg bg-[#f5eee4] p-2 text-[#a36b3e]">
          {icon}
        </div>
      </div>

      <h3 className="text-xl font-bold text-[#30251e]">
        {value}
      </h3>

    </div>
  );
}
