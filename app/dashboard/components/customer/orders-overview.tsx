
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  CalendarDays,
  MapPin,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface PendingOrder {
  _id: string;
  itemName: string;
  img: string;
  deliveryDate: string;
  deliveryAddress: string;
  status: string;
}

interface Overview {
  total: number;
  pending: number;
  accepted: number;
  rejected: number;
  pendingOrders: PendingOrder[];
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
    pendingOrders: [],
  });

  useEffect(() => {
    if (!email) return;

    const fetchOverview = async () => {
      try {
        const response = await fetch(
          `${API_URL}/orders-overview/${encodeURIComponent(email)}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOverview(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchOverview();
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
    <div className="space-y-8">
      {/* Orders Overview */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold">
            Orders Overview
          </h2>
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
      </section>

      {/* Pending Orders */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">
            Pending Orders
          </h2>
          <p className="text-sm text-muted-foreground">
            Orders waiting for vendor confirmation.
          </p>
        </div>

        {overview.pendingOrders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-10 text-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground mb-3" />
              <h3 className="font-medium">No pending orders</h3>
              <p className="text-sm text-muted-foreground mt-1">
                You don't have any orders waiting for confirmation.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {overview.pendingOrders.map((order) => (
              <Card key={order._id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Image
                      src={order.img}
                      alt={order.itemName || "Ordered item"}
                      width={80}
                      height={80}
                      className="h-20 w-20 rounded-lg object-cover"
                    />

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold truncate">
                          {order.itemName}
                        </h3>

                        <span className="shrink-0 rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-medium text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400">
                          Pending
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays className="h-4 w-4 shrink-0" />
                        {order.deliveryDate}
                      </div>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="truncate">
                          {order.deliveryAddress}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
