"use client"

import { Check, Crown, Zap, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function SubscriptionPage() {
  const handleCheckout = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            plan: "premium",
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Checkout failed")
      }

      window.location.href = data.url
    } catch (error) {
      console.error("Checkout error:", error)
    }
  }

  const freeFeatures = [
    "Maximum 3 active menu items",
    "Basic vendor dashboard",
    "Order management",
  ]

  const premiumFeatures = [
    "Unlimited active menu items",
    "Premium vendor badge",
    "Featured menu placement",
    "All Free plan features",
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Subscription Plans
        </h1>
        <p className="mt-2 text-muted-foreground">
          Choose the right plan to grow your food business.
        </p>
      </div>

      {/* Current Plan */}
      <Card className="border-dashed">
        <CardContent className="flex items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-muted p-3 shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Your current plan</p>
              <p className="text-sm text-muted-foreground">Free Plan</p>
            </div>
          </div>
          <Badge variant="secondary" className="shrink-0">
            Active
          </Badge>
        </CardContent>
      </Card>

      {/* Plans */}
      <div className="grid gap-6 md:grid-cols-2 items-stretch">
        {/* Free Plan */}
        <Card className="flex flex-col">
          <CardHeader>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-muted">
              <Zap className="h-5 w-5" />
            </div>

            <CardTitle className="text-xl">Free</CardTitle>
            <CardDescription>
              Everything you need to get started.
            </CardDescription>

            <div className="flex items-baseline gap-1 pt-4">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-muted-foreground">/ forever</span>
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-4">
            <p className="text-sm font-semibold">What's included</p>

            {freeFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <Check className="h-4 w-4 shrink-0 text-green-600" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </CardContent>

          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </CardFooter>
        </Card>

        {/* Premium Plan */}
        <Card className="relative flex flex-col border-primary shadow-lg">

          <CardHeader>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
              <Crown className="h-5 w-5 text-primary" />
            </div>

            <CardTitle className="text-xl">Premium</CardTitle>
            <CardDescription>
              Unlock more features and grow your business.
            </CardDescription>

            <div className="flex items-baseline gap-1 pt-4">
              <span className="text-4xl font-bold">$9.99</span>
              <span className="text-muted-foreground">/ month</span>
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-4">
            <p className="text-sm font-semibold">Everything in Free, plus</p>

            {premiumFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <Check className="h-4 w-4 shrink-0 text-green-600" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </CardContent>

          <CardFooter>
            <Button className="w-full" onClick={handleCheckout}>
              <Crown className="mr-2 h-4 w-4" />
              Upgrade to Premium
            </Button>
          </CardFooter>
        </Card>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Secure payments powered by Stripe. You can manage your subscription
        after checkout.
      </p>
    </div>
  )
}