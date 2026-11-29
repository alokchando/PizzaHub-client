
"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Check,
  Crown,
  Loader2,
  Sparkles,
  UtensilsCrossed,
  Star,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function SubscriptionPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const user = session?.user;

  const currentPlan = user?.subscriptionPlan || "free";
  const isPremium = currentPlan.toLowerCase() === "premium";
  const isVendor = user?.role === "vendor";

  // Create Stripe Checkout Session without JWT
  const handleUpgrade = async () => {
    if (!user) {
      toast.error("Please login to continue.");
      return;
    }

    if (!isVendor) {
      toast.error("Only vendors can purchase subscriptions.");
      return;
    }

    if (isPremium) {
      toast.info("You already have Premium.");
      return;
    }

    try {
      setCheckoutLoading(true);

      const response = await fetch(
        `${API_URL}/create-checkout-session`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to create checkout session."
        );
      }

      if (!data.url) {
        throw new Error("Stripe checkout URL not found.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error("Checkout error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      setCheckoutLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <h2 className="text-xl font-semibold">Login Required</h2>
        <p className="text-sm text-muted-foreground">
          Please login to manage your subscription.
        </p>
        <Button onClick={() => router.push("/login")}>
          Login
        </Button>
      </div>
    );
  }

  if (!isVendor) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <Crown className="h-10 w-10 text-sky-600" />
        <h2 className="text-xl font-semibold">
          Vendor Access Only
        </h2>
        <p className="text-sm text-muted-foreground">
          Only vendors can manage subscriptions.
        </p>
        <Button onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sky-600">
          <Crown className="h-5 w-5" />
          <span className="text-sm font-semibold">
            Vendor Membership
          </span>
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Subscription Plans
        </h1>

        <p className="text-sm text-muted-foreground">
          Choose the right plan for {user.businessName || "your business"}.
        </p>
      </div>

      {/* Current Plan */}
      <Card className="rounded-2xl border-sky-200 bg-sky-50/50 dark:border-sky-900 dark:bg-sky-950/20">
        <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-sky-100 p-3 dark:bg-sky-900">
              <Crown className="h-6 w-6 text-sky-600" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Your current subscription
              </p>
              <h2 className="text-xl font-bold capitalize">
                {currentPlan} Plan
              </h2>
              <p className="text-sm text-muted-foreground">
                {user.businessName}
              </p>
            </div>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
              isPremium
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {isPremium ? "Premium Member" : "Free Membership"}
          </span>
        </CardContent>
      </Card>

      {/* Subscription Plans */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Free Plan */}
        <Card className="rounded-2xl">
          <CardContent className="space-y-6 p-6 sm:p-8">
            <div className="space-y-3">
              <UtensilsCrossed className="h-8 w-8 text-slate-600" />

              <h2 className="text-xl font-bold">Free</h2>

              <p className="text-sm text-muted-foreground">
                Everything you need to get started.
              </p>

              <div>
                <span className="text-4xl font-bold">$0</span>
                <span className="text-sm text-muted-foreground">
                  / month
                </span>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-4">
              {[
                "Maximum 3 active menu items",
                "Basic vendor dashboard",
                "Order management",
                "Manage your menu items",
                "Receive customer orders",
              ].map((feature) => (
                <div key={feature} className="flex gap-3">
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm text-muted-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <Button variant="outline" className="h-11 w-full" disabled>
              {isPremium ? "Free Plan" : "Current Plan"}
            </Button>
          </CardContent>
        </Card>

        {/* Premium Plan */}
        <Card className="relative overflow-hidden rounded-2xl border-2 border-sky-500">
          <div className="absolute right-0 top-0 rounded-bl-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">
            <Sparkles className="mr-1 inline h-3.5 w-3.5" />
            RECOMMENDED
          </div>

          <CardContent className="space-y-6 p-6 pt-14 sm:p-8 sm:pt-14">
            <Crown className="h-8 w-8 text-sky-600" />

            <div>
              <h2 className="text-xl font-bold">Premium</h2>
              <p className="text-sm text-muted-foreground">
                Unlock more features for your business.
              </p>

              <div className="mt-3">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-sm text-muted-foreground">
                  / month
                </span>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div className="space-y-4">
              {[
                "Unlimited active menu items",
                "Premium vendor badge",
                "Featured menu placement",
                "More opportunities to reach customers",
                "All Free plan features",
              ].map((feature, index) => (
                <div key={feature} className="flex gap-3">
                  {index === 1 ? (
                    <Star className="h-4 w-4 text-sky-600" />
                  ) : index === 2 ? (
                    <Zap className="h-4 w-4 text-sky-600" />
                  ) : (
                    <Check className="h-4 w-4 text-emerald-600" />
                  )}

                  <span className="text-sm text-muted-foreground">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <Button
              onClick={handleUpgrade}
              disabled={isPremium || checkoutLoading}
              className="h-11 w-full bg-sky-600 text-white hover:bg-sky-700"
            >
              {checkoutLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Redirecting to Stripe...
                </>
              ) : isPremium ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Current Premium Plan
                </>
              ) : (
                <>
                  <Crown className="mr-2 h-4 w-4" />
                  Upgrade to Premium
                </>
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Secure payment powered by Stripe.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <div className="rounded-xl border p-5">
        <h3 className="font-semibold">Need help?</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Your Premium subscription will be activated after Stripe
          confirms your payment.
        </p>
      </div>
    </div>
  );
}
