
"use client"

import { useState } from "react"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL

type UserProfile = {
  id: string
  name: string
  email: string
  role: string
  businessName?: string
  subscriptionPlan?: string
}

export default function VendorSettingsPage() {
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user as UserProfile | undefined

  if (isPending) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading profile...
        </p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="rounded-xl border p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Please log in to manage your profile.
        </p>
      </div>
    )
  }

  return <VendorSettingsForm user={user} />
}

function VendorSettingsForm({ user }: { user: UserProfile }) {
  const [name, setName] = useState(user.name || "")
  const [businessName, setBusinessName] = useState(
    user.businessName || ""
  )
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    if (!name.trim()) {
      toast.error("Please enter your name")
      return
    }

    if (!user.id) {
      toast.error("User ID is missing. Please log in again.")
      return
    }

    if (!API_URL) {
      toast.error("API URL is not configured")
      return
    }

    const requestBody = {
      userId: user.id,
      name: name.trim(),
      businessName: businessName.trim(),
    }

    console.log("Sending profile update:", requestBody)

    try {
      setSaving(true)

      const response = await fetch(`${API_URL}/users/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestBody),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update profile"
        )
      }

      toast.success("Profile updated successfully")
    } catch (error) {
      console.error("Profile update error:", error)

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Profile Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your personal and account information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border bg-card p-5 shadow-sm md:p-7"
      >
        <div>
          <h2 className="text-lg font-semibold">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update the information associated with your account.
          </p>
        </div>

        {/* Full Name */}
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-sm font-medium"
          >
            Full Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
            className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium"
          >
            Email Address
          </label>

          <input
            id="email"
            type="email"
            value={user.email}
            readOnly
            className="w-full cursor-not-allowed rounded-lg border bg-muted px-4 py-2.5 text-sm text-muted-foreground outline-none"
          />

          <p className="text-xs text-muted-foreground">
            Your email address cannot be changed here.
          </p>
        </div>

        {/* Business Name */}
        {user.role === "vendor" && (
          <div className="space-y-2">
            <label
              htmlFor="businessName"
              className="text-sm font-medium"
            >
              Business Name
            </label>

            <input
              id="businessName"
              type="text"
              value={businessName}
              onChange={(e) =>
                setBusinessName(e.target.value)
              }
              placeholder="Enter your business name"
              className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        )}

        {/* Account Information */}
        <div className="border-t pt-5">
          <h2 className="text-lg font-semibold">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            These details are managed by the system and cannot
            be changed here.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Account Role
              </label>

              <input
                value={user.role}
                readOnly
                className="w-full cursor-not-allowed rounded-lg border bg-muted px-4 py-2.5 text-sm capitalize text-muted-foreground"
              />
            </div>

            {user.role === "vendor" && (
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Subscription Plan
                </label>

                <input
                  value={user.subscriptionPlan || "free"}
                  readOnly
                  className="w-full cursor-not-allowed rounded-lg border bg-muted px-4 py-2.5 text-sm capitalize text-muted-foreground"
                />
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end border-t pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  )
}
