
"use client";

import { useEffect, useState } from "react";
import {
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface Overview {
  total: number;
  pending: number;
  accepted: number;
  rejected: number;
}

export default function OrdersOverview({
  email,
}: {
  email: string;
}) {
  const [overview, setOverview] = useState<Overview>({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
  });

  useEffect(() => {
    if (!email) return;

    fetch(`${API_URL}/orders-overview/${encodeURIComponent(email)}`)
      .then((res) => res.json())
      .then((data) => setOverview(data))
      .catch((error) => console.error(error));
  }, [email]);

  const cards = [
    {
      title: "Total Orders",
      value: overview.total,
      icon: ShoppingBag,
      color: "text-blue-600 bg-blue-100",
    },
    {
      title: "Pending",
      value: overview.pending,
      icon: Clock,
      color: "text-yellow-600 bg-yellow-100",
    },
    {
      title: "Accepted",
      value: overview.accepted,
      icon: CheckCircle,
      color: "text-green-600 bg-green-100",
    },
    {
      title: "Rejected",
      value: overview.rejected,
      icon: XCircle,
      color: "text-red-600 bg-red-100",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Orders Overview</h2>
        <p className="text-sm text-muted-foreground">
          Track your order activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Card key={card.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>

                <div className={`p-2 rounded-lg ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-3xl font-bold">
                  {card.value}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
