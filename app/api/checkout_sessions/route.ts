
import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import stripe from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    // 1. Get logged-in user from Better Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.redirect(
        new URL("/login", request.url),
        303
      );
    }

    const user = session.user;

    // 2. Only vendors can purchase Premium
    if (user.role !== "vendor") {
      return NextResponse.redirect(
        new URL("/dashboard", request.url),
        303
      );
    }

    // 3. Prevent purchasing Premium again
    if (user.subscriptionPlan === "premium") {
      return NextResponse.redirect(
        new URL("/dashboard/vendor/subscription", request.url),
        303
      );
    }

    // 4. Get application URL
     const appUrl = process.env.BASE_URI

    if (!appUrl) {
      throw new Error("NEXT_PUBLIC_APP_URL is missing");
    }

    // 5. Create Stripe Checkout Session
    const checkoutSession =
      await stripe.checkout.sessions.create({
        mode: "payment",

        client_reference_id: user.id,

        customer_email: user.email,

        metadata: {
          userId: user.id,
          plan: "premium",
        },

        line_items: [
          {
            price_data: {
              currency: "usd",
              unit_amount: 999, // $9.99
              product_data: {
                name: "PizzaHub Premium",
                description:
                  "Lifetime Premium vendor membership",
              },
            },
            quantity: 1,
          },
        ],

        success_url: `${appUrl}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,

        cancel_url: `${appUrl}/checkout?canceled=true`,
      });

    // 6. Redirect customer to Stripe Checkout
    if (!checkoutSession.url) {
      throw new Error("Stripe Checkout URL was not generated");
    }

    return NextResponse.redirect(
      checkoutSession.url,
      303
    );

  } catch (error) {
    console.error("Checkout error:", error);

    return NextResponse.redirect(
      new URL("/checkout?error=checkout_failed", request.url),
      303
    );
  }
}
