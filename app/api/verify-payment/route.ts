import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { ObjectId } from "mongodb"

import { auth } from "@/lib/auth"
import stripe from "@/lib/stripe"
import clientPromise from "@/lib/mongodb"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    // 1. Get the logged-in user from Better Auth
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please log in first" },
        { status: 401 }
      )
    }

    const user = session.user

    // 2. Only vendors can activate Premium
    if (user.role !== "vendor") {
      return NextResponse.json(
        { message: "Only vendors can purchase Premium" },
        { status: 403 }
      )
    }

    // 3. Get Stripe Checkout Session ID
    const body = await request.json()
    const sessionId = body.sessionId

    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json(
        { message: "Invalid checkout session ID" },
        { status: 400 }
      )
    }

    // 4. Retrieve payment session directly from Stripe
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId)

    // 5. Verify payment information

    const checks = {
      mode: checkoutSession.mode === "payment",
      paymentStatus: checkoutSession.payment_status === "paid",
      amount: checkoutSession.amount_total === 999,
      currency: checkoutSession.currency === "usd",
      plan: checkoutSession.metadata?.plan === "premium",
      userId: checkoutSession.metadata?.userId === user.id,
      clientReferenceId: checkoutSession.client_reference_id === user.id,
    }

    console.log("Stripe verification checks:", checks)

    if (Object.values(checks).some((check) => !check)) {
      console.log("Stripe session details:", {
        mode: checkoutSession.mode,
        payment_status: checkoutSession.payment_status,
        amount_total: checkoutSession.amount_total,
        currency: checkoutSession.currency,
        metadata: checkoutSession.metadata,
        client_reference_id: checkoutSession.client_reference_id,
        loggedInUserId: user.id,
      })

      return NextResponse.json(
        {
          success: false,
          message: "Stripe payment validation failed",
          failedChecks: Object.keys(checks).filter(
            (key) => !checks[key as keyof typeof checks]
          ),
        },
        { status: 400 }
      )
    }

    // 6. Connect to PizzaHub MongoDB database
    const client = await clientPromise
    const database = client.db("pizzahubdb")

    const users = database.collection("user")

    // 7. Check MongoDB user ID
    if (!ObjectId.isValid(user.id)) {
      return NextResponse.json({ message: "Invalid user ID" }, { status: 400 })
    }

    // 8. Update vendor subscription
    const result = await users.updateOne(
      {
        _id: new ObjectId(user.id),
        role: "vendor",
      },
      {
        $set: {
          subscriptionPlan: "premium",
          subscriptionStatus: "active",
          stripePaymentId: String(checkoutSession.payment_intent),
          updatedAt: new Date(),
        },
      }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { message: "Vendor not found in MongoDB" },
        { status: 404 }
      )
    }

    // 9. Payment verified and Premium activated
    return NextResponse.json({
      success: true,
      message: "Premium activated successfully!",
    })
  } catch (error) {
    console.error("Payment verification error:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while verifying payment",
      },
      { status: 500 }
    )
  }
}
