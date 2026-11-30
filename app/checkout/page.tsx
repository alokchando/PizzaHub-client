
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CreditCard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type CheckoutPageProps = {
  searchParams: Promise<{
    canceled?: string;
    error?: string;
  }>;
};

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#09090b] px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/dashboard/vendor/subscription"
          className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Subscription
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
            PizzaHub Checkout
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Complete your purchase
          </h1>

          <p className="mt-3 text-zinc-400">
            One payment. Lifetime Premium access.
          </p>
        </div>

        {params.canceled && (
          <div className="mb-6 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-300">
            Your payment was canceled. You have not been charged.
          </div>
        )}

        {params.error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            We couldn't start checkout. Please try again.
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Order summary */}
          <section className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-orange-500/15 p-3 text-orange-400">
                <Sparkles size={24} />
              </div>

              <div>
                <h2 className="font-semibold">Order summary</h2>
                <p className="text-sm text-zinc-400">
                  Your PizzaHub purchase
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold">PizzaHub Premium</h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Lifetime vendor membership
                  </p>
                </div>

                <span className="font-semibold">$9.99</span>
              </div>

              <div className="my-5 h-px bg-white/10" />

              <ul className="space-y-3 text-sm text-zinc-300">
                {[
                  "Unlimited active menu items",
                  "Premium vendor badge",
                  "Featured menu placement",
                  "More customer reach",
                  "All Free plan features",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check size={16} className="text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between text-sm text-zinc-400">
              <span>Payment type</span>
              <span>One-time payment</span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold">$9.99</span>
            </div>
          </section>

          {/* Payment method */}
          <section className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <h2 className="text-xl font-semibold">Payment method</h2>

            <p className="mt-2 text-sm text-zinc-400">
              Your payment will be securely processed by Stripe.
            </p>

            <div className="mt-8 rounded-xl border border-orange-500/40 bg-orange-500/5 p-5">
              <div className="flex items-center gap-3">
                <CreditCard className="text-orange-400" size={22} />

                <div>
                  <p className="font-medium">Credit or debit card</p>
                  <p className="text-xs text-zinc-400">
                    Secure Stripe Checkout
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-zinc-400">
                You will be redirected to Stripe to enter your payment
                details. PizzaHub does not store your card information.
              </p>
            </div>

            <form
              action="/api/checkout_sessions"
              method="POST"
              className="mt-8"
            >
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 font-semibold text-white transition hover:bg-orange-600"
              >
                Pay $9.99
                <ArrowLeft className="rotate-180" size={18} />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500">
              <ShieldCheck size={15} />
              Secure payment powered by Stripe
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
