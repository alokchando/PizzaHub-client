
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import {
  CalendarDays,
  Check,
  Clock,
  Mail,
  MapPin,
  Package,
  Search,
  User,
  X,
} from "lucide-react"
import { toast } from "sonner"
import { useSession } from "@/lib/auth-client"

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL

type OrderStatus = "pending" | "accepted" | "rejected"

interface Order {
  _id: string
  itemId: string
  vendorId: string
  customerEmail: string
  customerId: string
  deliveryDate: string
  deliveryAddress: string
  message: string
  status: OrderStatus
  createdAt: string
  itemName: string
  img: string
}

export default function CustomerOrdersPage() {
  const { data: session } = useSession()

  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState("all")
  const [search, setSearch] = useState("")

  const vendorId = session?.user?.id

  // Fetch vendor orders
  useEffect(() => {
    if (!vendorId) return

    const fetchOrders = async () => {
      try {
        const response = await fetch(
          `${API_URL}/vendor-orders/${vendorId}`,
          { cache: "no-store" }
        )

        if (!response.ok) {
          throw new Error("Failed to fetch orders")
        }

        const data = await response.json()
        setOrders(data)
      } catch {
        toast.error("Failed to load orders")
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [vendorId])

  // Accept or reject order
  const handleUpdateStatus = async (
    orderId: string,
    status: "accepted" | "rejected"
  ) => {
    if (!vendorId || updatingId) return

    setUpdatingId(orderId)

    try {
      const response = await fetch(
        `${API_URL}/vendor-orders/${orderId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            vendorId,
            status,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to update order")
      }

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId
            ? { ...order, status }
            : order
        )
      )

      toast.success(`Order ${status} successfully`)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      )
    } finally {
      setUpdatingId(null)
    }
  }

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === "all" || order.status === activeFilter

    const matchesSearch =
      order.itemName?.toLowerCase().includes(search.toLowerCase()) ||
      order.customerEmail?.toLowerCase().includes(search.toLowerCase()) ||
      order.customerId?.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  // Status badge
  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
      case "accepted":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
      case "rejected":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  // Loading
  if (loading || !vendorId) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading orders...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-10">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Customer Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and track orders placed by your customers.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Total Orders
            </p>
            <Package className="h-5 w-5 text-sky-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold">
            {orders.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Pending Orders
            </p>
            <Clock className="h-5 w-5 text-yellow-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold">
            {orders.filter((o) => o.status === "pending").length}
          </h2>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Accepted Orders
            </p>
            <Check className="h-5 w-5 text-green-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold">
            {orders.filter((o) => o.status === "accepted").length}
          </h2>
        </div>

      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex flex-wrap gap-2">
          {[
            { label: "All", value: "all" },
            { label: "Pending", value: "pending" },
            { label: "Accepted", value: "accepted" },
            { label: "Rejected", value: "rejected" },
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter.value
                  ? "bg-sky-600 text-white"
                  : "border bg-card hover:bg-muted"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:border-sky-500"
          />
        </div>

      </div>

      {/* Orders */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card py-16 text-center">
          <Package className="mx-auto h-10 w-10 text-muted-foreground" />

          <h3 className="mt-4 font-semibold">
            No orders found
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            {search
              ? "Try searching with a different keyword."
              : "There are no orders in this category yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="overflow-hidden rounded-xl border bg-card"
            >

              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:px-5">

                <div>
                  <p className="font-semibold">
                    Order #{order._id.slice(-8).toUpperCase()}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}
                >
                  {order.status}
                </span>

              </div>

              <div className="space-y-5 p-4 sm:p-5">

                {/* Customer Information */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold">
                    Customer Information
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">

                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-muted p-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Customer Email
                        </p>
                        <p className="break-all text-sm font-medium">
                          {order.customerEmail}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-muted p-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Customer ID
                        </p>
                        <p className="break-all text-sm font-medium">
                          {order.customerId}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Item Information */}
                <div className="border-t pt-5">
                  <h3 className="mb-3 text-sm font-semibold">
                    Ordered Item
                  </h3>

                  <div className="flex items-center gap-4">

                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                      {order.img ? (
                        <Image
                          src={order.img}
                          alt={order.itemName || "Ordered item"}
                          fill
                          sizes="80px"
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Package className="h-7 w-7 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-semibold">
                        {order.itemName}
                      </h4>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Item ID: {order.itemId}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Delivery Information */}
                <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">

                  <div className="flex items-start gap-3">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Delivery Date
                      </p>
                      <p className="mt-1 text-sm font-medium">
                        {order.deliveryDate
                          ? new Date(
                              `${order.deliveryDate}T00:00:00`
                            ).toLocaleDateString()
                          : "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />

                    <div>
                      <p className="text-xs text-muted-foreground">
                        Delivery Address
                      </p>
                      <p className="mt-1 text-sm font-medium">
                        {order.deliveryAddress || "Not provided"}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Customer Message */}
                <div className="border-t pt-5">
                  <p className="mb-2 text-sm font-semibold">
                    Customer Message
                  </p>

                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-sm text-muted-foreground">
                      {order.message || "No additional message"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                {order.status === "pending" && (
                  <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">

                    <button
                      onClick={() =>
                        handleUpdateStatus(order._id, "rejected")
                      }
                      disabled={updatingId !== null}
                      className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/30"
                    >
                      <X className="h-4 w-4" />
                      {updatingId === order._id
                        ? "Processing..."
                        : "Reject Order"}
                    </button>

                    <button
                      onClick={() =>
                        handleUpdateStatus(order._id, "accepted")
                      }
                      disabled={updatingId !== null}
                      className="flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Check className="h-4 w-4" />
                      {updatingId === order._id
                        ? "Processing..."
                        : "Accept Order"}
                    </button>

                  </div>
                )}

                {/* Already Processed */}
                {order.status !== "pending" && (
                  <div className="flex items-center justify-end gap-2 border-t pt-5 text-xs text-muted-foreground">
                    <Check className="h-4 w-4" />
                    This order has already been processed.
                  </div>
                )}

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  )
}
