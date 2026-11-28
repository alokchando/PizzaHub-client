"use client";

import React from "react";
import OrdersOverview from "../components/customer/orders-overview";
import { useSession } from "@/lib/auth-client";

const CustomerPage = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <p>Loading...</p>;
  }

  if (!session) {
    return <p>Please login to view your dashboard.</p>;
  }

  return (
    <div>
      <OrdersOverview email={session.user.email} />
    </div>
  );
};

export default CustomerPage;