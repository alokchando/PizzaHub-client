
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  Crown,
  Star,
  UtensilsCrossed,
  Loader2,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

interface Vendor {
  _id: string;
  name: string;
  email: string;
  image?: string;
}

interface MenuItem {
  _id: string;
  itemName: string;
  category: string;
  description?: string;
  price: number;
  location: string;
  image: string;
  vendor: Vendor;
}

export default function FeaturedMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/featured-menu-items`
        );

        if (!response.ok) {
          throw new Error("Failed to load featured menu items");
        }

        const data = await response.json();

        setItems(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load featured menu items.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedItems();
  }, []);

  return (
    <section className="bg-white px-4 py-16 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
              <Crown size={16} />
              Premium Selection
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Featured Menu Items
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400 sm:text-base">
              Discover delicious meals from our trusted Premium vendors.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700"
          >
            Explore All Menu
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Loading featured meals...
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && items.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center dark:border-gray-700">
            <UtensilsCrossed className="mx-auto h-10 w-10 text-gray-400" />

            <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              No Featured Items Yet
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Premium vendor meals will appear here once available.
            </p>
          </div>
        )}

        {/* Menu Items Grid */}
        {!loading && !error && items.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {items.map((item) => (
              <div
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-gray-100 dark:bg-gray-800">

                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.itemName}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <UtensilsCrossed className="h-12 w-12 text-gray-400" />
                    </div>
                  )}

                  {/* Premium Badge */}
                  <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-gray-950 shadow-md">
                    <Crown size={14} />
                    Premium Vendor
                  </div>

                  {/* Category */}
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">

                  {/* Item Name */}
                  <h3 className="truncate text-lg font-bold text-gray-900 dark:text-white">
                    {item.itemName}
                  </h3>

                  {/* Location */}
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                    <MapPin size={15} className="shrink-0 text-orange-500" />
                    <span className="truncate">
                      {item.location || "Location unavailable"}
                    </span>
                  </div>

                  {/* Vendor Info */}
                  <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">

                    {item.vendor?.image ? (
                      <Image
                        src={item.vendor.image}
                        alt={item.vendor.name || "Vendor"}
                        width={38}
                        height={38}
                        className="h-10 w-10 rounded-full border border-gray-200 object-cover dark:border-gray-700"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600 dark:bg-orange-500/10">
                        {item.vendor?.name?.charAt(0)?.toUpperCase() || "V"}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-gray-400">
                        Provided by
                      </p>

                      <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {item.vendor?.name || "Premium Vendor"}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                      <Star size={13} fill="currentColor" />
                      Premium
                    </div>
                  </div>

                  {/* Price and Button */}
                  <div className="mt-5 flex items-center justify-between gap-3">

                    <div>
                      <p className="text-xs text-gray-400">
                        Price
                      </p>

                      <p className="text-xl font-bold text-orange-600">
                        ৳{Number(item.price).toLocaleString("en-BD")}
                      </p>
                    </div>

                    <Link
                      href={`/menu/${item._id}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}
