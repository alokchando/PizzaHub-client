
"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Store,
  UserRound,
  Pizza,
  Clock,
  CreditCard,
  Loader2,
} from "lucide-react";

interface AdminOverviewData {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalMenuItems: number;
  pendingMenuItems: number;
  totalTransactions: number;
}

const stats = [
  {
    title: "Total Registered Users",
    key: "totalUsers",
    description: "All registered accounts",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Vendors",
    key: "totalVendors",
    description: "Registered vendors",
    icon: Store,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Customers",
    key: "totalCustomers",
    description: "Registered customers",
    icon: UserRound,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Total Menu Items",
    key: "totalMenuItems",
    description: "All submitted menu items",
    icon: Pizza,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Pending Menu Items",
    key: "pendingMenuItems",
    description: "Waiting for approval",
    icon: Clock,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Total Transactions",
    key: "totalTransactions",
    description: "Successful paid orders",
    icon: CreditCard,
    color: "bg-pink-100 text-pink-600",
  },
];

export default function AdminOverview() {
  const [overview, setOverview] =
    useState<AdminOverviewData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/admin/overview`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to fetch overview"
          );
        }

        setOverview({
          totalUsers: data.totalUsers,
          totalVendors: data.totalVendors,
          totalCustomers: data.totalCustomers,
          totalMenuItems: data.totalMenuItems,
          pendingMenuItems: data.pendingMenuItems,
          totalTransactions: data.totalTransactions,
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F0] p-5 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#292524]">
          Admin Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Monitor and manage your PizzaHub platform.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-2xl border border-[#EAE3D5] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-[#292524]">
                    {overview?.[stat.key as keyof AdminOverviewData] ?? 0}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
