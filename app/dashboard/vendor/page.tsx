"use client"

import { useEffect, useState } from "react"
import { useSession } from "@/lib/auth-client"
import {
  UtensilsCrossed,
  CheckCircle2,
  Clock,
  ShoppingBag,
  Crown,
  Loader2,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL

interface DashboardStats {
  totalMenuItems: number
  activeMenuItems: number
  pendingOrders: number
  acceptedOrders: number
}

const initialStats: DashboardStats = {
  totalMenuItems: 0,
  activeMenuItems: 0,
  pendingOrders: 0,
  acceptedOrders: 0,
}

export default function VendorDashboardPage() {
  const { data: session, isPending: sessionLoading } = useSession()

  const [stats, setStats] = useState<DashboardStats>(initialStats)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const vendorId = session?.user?.id

  const subscriptionPlan = session?.user?.subscriptionPlan ?? "free"

  const fetchDashboard = async () => {
    if (!vendorId) return

    try {
      setLoading(true)
      setError("")

      const response = await fetch(`${API_URL}/vendor-dashboard/${vendorId}`, {
        credentials: "include",
      })

      if (!response.ok) {
        throw new Error("Failed to load dashboard statistics")
      }

      const data = await response.json()

      setStats({
        totalMenuItems: data.totalMenuItems ?? 0,
        activeMenuItems: data.activeMenuItems ?? 0,
        pendingOrders: data.pendingOrders ?? 0,
        acceptedOrders: data.acceptedOrders ?? 0,
      })
    } catch (error) {
      console.error(error)
      setError("Unable to load dashboard. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!vendorId || sessionLoading) return

    const controller = new AbortController()

    const loadDashboard = async () => {
      try {
        setError("")

        const response = await fetch(
          `${API_URL}/vendor-dashboard/${vendorId}`,
          {
            credentials: "include",
            signal: controller.signal,
          }
        )

        if (!response.ok) {
          throw new Error("Failed to load dashboard statistics")
        }

        const data = await response.json()

        setStats({
          totalMenuItems: data.totalMenuItems ?? 0,
          activeMenuItems: data.activeMenuItems ?? 0,
          pendingOrders: data.pendingOrders ?? 0,
          acceptedOrders: data.acceptedOrders ?? 0,
        })
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return
        }

        console.error(error)
        setError("Unable to load dashboard. Please try again.")
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadDashboard()

    return () => controller.abort()
  }, [vendorId, sessionLoading])

  const overviewCards = [
    {
      title: "Total Menu Items",
      value: stats.totalMenuItems,
      description: "All your menu items",
      icon: UtensilsCrossed,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      title: "Active Menu Items",
      value: stats.activeMenuItems,
      description: "Approved and available items",
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-100 dark:bg-emerald-950",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      description: "Orders waiting for your response",
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-100 dark:bg-amber-950",
    },
    {
      title: "Accepted Orders",
      value: stats.acceptedOrders,
      description: "Orders you have accepted",
      icon: ShoppingBag,
      color: "text-purple-600",
      bg: "bg-purple-100 dark:bg-purple-950",
    },
  ]

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
      </div>
    )
  }

  if (!vendorId) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold">Please log in</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You need to log in to access your vendor dashboard.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Vendor Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your menu, track orders, and monitor your subscription.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={fetchDashboard}
          disabled={loading}
          className="w-fit gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          <p>{error}</p>
          <Button size="sm" variant="outline" onClick={fetchDashboard}>
            Try again
          </Button>
        </div>
      )}

      {/* Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Overview</h2>
          <p className="text-sm text-muted-foreground">
            Here is what's happening with your business.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => {
            const Icon = card.icon

            return (
              <Card key={card.title} className="rounded-xl">
                <CardContent className="flex items-center justify-between gap-3 p-5">
                  <div className="min-w-0 space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      {card.title}
                    </p>

                    <p className="text-3xl font-bold tracking-tight">
                      {card.value}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {card.description}
                    </p>
                  </div>

                  <div className={`shrink-0 rounded-xl p-3 ${card.bg}`}>
                    <Icon className={`h-6 w-6 ${card.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Subscription */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Subscription</h2>
          <p className="text-sm text-muted-foreground">
            Your current vendor subscription.
          </p>
        </div>

        <Card className="overflow-hidden rounded-xl">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle className="text-lg">
                Current Subscription Plan
              </CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Your account's active subscription level.
              </p>
            </div>

            <div className="rounded-xl bg-sky-100 p-3 dark:bg-sky-950">
              <Crown className="h-6 w-6 text-sky-600" />
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-3xl font-bold capitalize">
                  {subscriptionPlan}
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  {subscriptionPlan.toLowerCase() === "premium"
                    ? "Enjoy all premium vendor features."
                    : "You are currently using the free plan."}
                </p>
              </div>

              <Button
                className="w-fit bg-sky-600 text-white hover:bg-sky-700"
                onClick={() =>
                  (window.location.href = "/dashboard/vendor/subscription")
                }
              >
                Manage Subscription
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
