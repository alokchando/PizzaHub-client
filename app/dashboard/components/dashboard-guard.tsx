"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { useSession } from "@/lib/auth-client"

export default function DashboardGuard({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (isPending) return

    if (!session) {
      router.replace("/sign-in")
      return
    }

    const role = session.user.role

    if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
      router.replace("/")
      return
    }

    if (pathname.startsWith("/dashboard/vendor") && role !== "vendor") {
      router.replace("/")
      return
    }

    if (pathname.startsWith("/dashboard/customer") && role !== "customer") {
      router.replace("/")
    }
  }, [pathname, session, isPending, router])

  if (isPending || !session) {
    return null
  }

  const role = session.user.role

  const isAllowed =
    (pathname.startsWith("/dashboard/admin") && role === "admin") ||
    (pathname.startsWith("/dashboard/vendor") && role === "vendor") ||
    (pathname.startsWith("/dashboard/customer") && role === "customer")

  if (!isAllowed) {
    return null
  }

  return <>{children}</>
}