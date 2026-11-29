"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { authClient } from "@/lib/auth-client"
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
  UtensilsCrossed,
  X,
} from "lucide-react"
import { toast } from "sonner"

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL

type MenuItem = {
  _id: string
  vendorId: string
  itemName: string
  category: string
  description: string
  price: number
  location: string
  image: string
  status: "pending" | "approved" | "rejected"
  isActive: boolean
  createdAt: string
}

export default function MyMenuItemsPage() {
  const { data: session, isPending: sessionLoading } = authClient.useSession()

  const vendorId = session?.user?.id

  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    price: "",
    location: "",
    image: "",
  })

  // Fetch vendor menu items
  const fetchItems = useCallback(async () => {
    if (!vendorId) return

    try {
      setLoading(true)

      const response = await fetch(`${API_URL}/menu-items/vendor/${vendorId}`)

      if (!response.ok) {
        throw new Error("Failed to fetch menu items")
      }

      const data = await response.json()
      setItems(data)
    } catch (error) {
      console.error(error)
      toast.error("Could not load your menu items")
    } finally {
      setLoading(false)
    }
  }, [vendorId])

  useEffect(() => {
    if (vendorId) {
      const timeoutId = window.setTimeout(() => {
        void fetchItems()
      }, 0)

      return () => window.clearTimeout(timeoutId)
    } else if (!sessionLoading) {
      const timeoutId = window.setTimeout(() => {
        setLoading(false)
      }, 0)

      return () => window.clearTimeout(timeoutId)
    }
  }, [vendorId, sessionLoading, fetchItems])

  // Open edit modal
  const handleEdit = (item: MenuItem) => {
    setEditingItem(item)

    setFormData({
      itemName: item.itemName,
      category: item.category,
      description: item.description,
      price: String(item.price),
      location: item.location,
      image: item.image,
    })
  }

  // Update menu item
  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!editingItem || !vendorId) return

    try {
      setSaving(true)

      const response = await fetch(`${API_URL}/menu-items/${editingItem._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vendorId,
          ...formData,
          price: Number(formData.price),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Update failed")
      }

      toast.success("Menu item updated successfully")
      setEditingItem(null)
      fetchItems()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      )
    } finally {
      setSaving(false)
    }
  }

  // Delete menu item
  const handleDelete = async (itemId: string) => {
    if (!vendorId) return

    try {
      const response = await fetch(`${API_URL}/menu-items/${itemId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ vendorId }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Delete failed")
      }

      toast.success("Menu item deleted successfully")
      setSelectedItem(null)
      fetchItems()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      )
    }
  }

  // Toggle item availability
  const handleAvailability = async (item: MenuItem) => {
    if (!vendorId || item.status !== "approved") return

    try {
      const response = await fetch(
        `${API_URL}/menu-items/${item._id}/availability`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            vendorId,
            isActive: !item.isActive,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Availability update failed")
      }

      toast.success(
        item.isActive ? "Item is now unavailable" : "Item is now available"
      )

      fetchItems()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      )
    }
  }

  // Filter menu items
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.itemName.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === "all" ||
      item.status === filter ||
      (filter === "active" && item.isActive) ||
      (filter === "inactive" && !item.isActive)

    return matchesSearch && matchesFilter
  })

  const approvedCount = items.filter(
    (item) => item.status === "approved"
  ).length

  const pendingCount = items.filter((item) => item.status === "pending").length

  const rejectedCount = items.filter(
    (item) => item.status === "rejected"
  ).length

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
      </div>
    )
  }

  if (!vendorId) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center dark:bg-gray-900">
        <h2 className="text-xl font-semibold">Please log in</h2>
        <p className="mt-2 text-sm text-gray-500">
          Log in to manage your menu items.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold">My Menu Items</h1>
        <p className="mt-1 text-sm text-gray-500">
          View, update, delete and manage your menu items.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Items" value={items.length} />
        <StatCard title="Approved" value={approvedCount} />
        <StatCard title="Pending" value={pendingCount} />
        <StatCard title="Rejected" value={rejectedCount} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items..."
            className="w-full rounded-lg border bg-white py-2.5 pr-4 pl-10 outline-none focus:border-sky-500 dark:bg-gray-900"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2.5 outline-none dark:bg-gray-900"
        >
          <option value="all">All Items</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
          <option value="active">Available</option>
          <option value="inactive">Unavailable</option>
        </select>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <UtensilsCrossed className="mx-auto h-10 w-10 text-gray-400" />
          <h3 className="mt-3 font-semibold">No menu items found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try changing your search or filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-gray-900"
            >
              <div className="relative h-48 bg-gray-100 dark:bg-gray-800">
                <Image
                  src={item.image}
                  alt={item.itemName}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-full w-full object-cover"
                />

                <span
                  className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    item.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : item.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="space-y-3 p-4">
                <div>
                  <h3 className="text-lg font-semibold">{item.itemName}</h3>
                  <p className="text-sm text-gray-500">{item.category}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-sky-600">
                    ৳{item.price}
                  </p>

                  <span
                    className={`text-xs font-medium ${
                      item.isActive ? "text-green-600" : "text-gray-500"
                    }`}
                  >
                    {item.isActive ? "Available" : "Unavailable"}
                  </span>
                </div>

                <p className="line-clamp-2 text-sm text-gray-500">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2 border-t pt-3">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="flex flex-1 items-center justify-center gap-1 rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <Eye size={16} />
                    View
                  </button>

                  <button
                    onClick={() => handleEdit(item)}
                    className="flex flex-1 items-center justify-center gap-1 rounded-lg border px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex items-center justify-center rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                    aria-label="Delete menu item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {item.status === "approved" && (
                  <button
                    onClick={() => handleAvailability(item)}
                    className={`w-full rounded-lg px-3 py-2 text-sm font-medium ${
                      item.isActive
                        ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
                        : "bg-green-50 text-green-700 hover:bg-green-100"
                    }`}
                  >
                    {item.isActive ? "Mark as Unavailable" : "Make Available"}
                  </button>
                )}

                {item.status === "rejected" && (
                  <p className="text-center text-xs text-red-600">
                    This item is rejected and cannot be shown to customers.
                  </p>
                )}

                {item.status === "pending" && (
                  <p className="text-center text-xs text-yellow-600">
                    Waiting for admin approval.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedItem && (
        <Modal onClose={() => setSelectedItem(null)} title="Menu Item Details">
          <div className="relative h-52 w-full overflow-hidden rounded-lg">
            <Image
              src={selectedItem.image}
              alt={selectedItem.itemName}
              fill
              sizes="(max-width: 640px) 100vw, 512px"
              className="object-cover"
            />
          </div>

          <h2 className="mt-4 text-xl font-bold">{selectedItem.itemName}</h2>

          <p className="text-sm text-gray-500">{selectedItem.category}</p>

          <p className="mt-3 text-sm">{selectedItem.description}</p>

          <p className="mt-3 font-semibold text-sky-600">
            Price: ৳{selectedItem.price}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Location: {selectedItem.location}
          </p>

          <p className="mt-2 text-sm capitalize">
            Approval status: {selectedItem.status}
          </p>

          <p className="mt-1 text-sm">
            Availability: {selectedItem.isActive ? "Available" : "Unavailable"}
          </p>
        </Modal>
      )}

      {editingItem && (
        <Modal onClose={() => setEditingItem(null)} title="Update Menu Item">
          <form onSubmit={handleUpdate} className="space-y-4">
            <FormInput
              label="Item Name"
              value={formData.itemName}
              onChange={(value) =>
                setFormData({ ...formData, itemName: value })
              }
            />

            <div>
              <label className="mb-1 block text-sm font-medium">Category</label>
              <select
                required
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full rounded-lg border bg-white px-3 py-2.5 dark:bg-gray-900"
              >
                <option value="">Select category</option>
                <option value="Pizza">Pizza</option>
                <option value="Burger">Burger</option>
                <option value="Chicken">Chicken</option>
                <option value="Rice">Rice</option>
                <option value="Drinks">Drinks</option>
                <option value="Dessert">Dessert</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Description
              </label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-lg border bg-white px-3 py-2.5 dark:bg-gray-900"
              />
            </div>

            <FormInput
              label="Price"
              type="number"
              value={formData.price}
              onChange={(value) => setFormData({ ...formData, price: value })}
            />

            <FormInput
              label="Location"
              value={formData.location}
              onChange={(value) =>
                setFormData({ ...formData, location: value })
              }
            />

            <FormInput
              label="Image URL"
              value={formData.image}
              onChange={(value) => setFormData({ ...formData, image: value })}
            />

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-3 font-medium text-white hover:bg-sky-700 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? "Updating..." : "Update Menu Item"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl border bg-white p-5 dark:bg-gray-900">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="mt-2 text-2xl font-bold">{value}</h2>
    </div>
  )
}

function FormInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input
        required
        type={type}
        min={type === "number" ? "1" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border bg-white px-3 py-2.5 outline-none focus:border-sky-500 dark:bg-gray-900"
      />
    </div>
  )
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: React.ReactNode
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-5 shadow-xl dark:bg-gray-900">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}
