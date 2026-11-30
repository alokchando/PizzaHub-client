
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Loader2,
  XCircle,
} from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();

  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState(
    "Verifying your payment..."
  );

  useEffect(() => {
    async function verifyPayment() {
      if (!sessionId) {
        setMessage("Payment session not found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/verify-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessionId }),
        });

        // Safely read API response
        const responseText = await response.text();

        let data: {
          success?: boolean;
          message?: string;
        };

        try {
          data = responseText
            ? JSON.parse(responseText)
            : {};
        } catch {
          throw new Error(
            "Server returned an invalid response. Check your API route."
          );
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Payment verification failed."
          );
        }

        setSuccess(true);
        setMessage(
          "Your Premium membership is now active!"
        );

      } catch (error) {
        console.error("Payment verification error:", error);

        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      } finally {
        setLoading(false);
      }
    }

    verifyPayment();
  }, [sessionId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-4 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-zinc-900 p-8 text-center">

        {loading ? (
          <Loader2
            className="mx-auto animate-spin text-orange-400"
            size={55}
          />
        ) : success ? (
          <CheckCircle2
            className="mx-auto text-green-400"
            size={60}
          />
        ) : (
          <XCircle
            className="mx-auto text-red-400"
            size={60}
          />
        )}

        <h1 className="mt-6 text-2xl font-bold">
          {loading
            ? "Verifying Payment"
            : success
              ? "Payment Successful!"
              : "Payment Verification Failed"}
        </h1>

        <p className="mt-3 text-sm text-zinc-400">
          {message}
        </p>

        {!loading && success && (
          <Link
            href="/subscription"
            className="mt-8 block rounded-xl bg-orange-500 px-5 py-3 font-semibold hover:bg-orange-600"
          >
            Go to Subscription
          </Link>
        )}

        {!loading && !success && (
          <Link
            href="/dashboard/vendor/subscription"
            className="mt-8 block rounded-xl border border-white/10 px-5 py-3 hover:bg-white/5"
          >
            Back to Subscription
          </Link>
        )}

      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
          <Loader2 className="animate-spin" size={32} />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
