
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Pizza,
  Leaf,
  Beef,
  ChefHat,
  Utensils,
  Coffee,
} from "lucide-react";

const categories = [
  {
    name: "Classic Pizzas",
    slug: "classic-pizzas",
    icon: Pizza,
  },
  {
    name: "Vegetarian Pizzas",
    slug: "vegetarian-pizzas",
    icon: Leaf,
  },
  {
    name: "Meat Lovers",
    slug: "meat-lovers",
    icon: Beef,
  },
  {
    name: "Specialty / Gourmet Pizzas",
    slug: "specialty-gourmet-pizzas",
    icon: ChefHat,
  },
  {
    name: "Sides & Appetizers",
    slug: "sides-appetizers",
    icon: Utensils,
  },
  {
    name: "Beverages & Desserts",
    slug: "beverages-desserts",
    icon: Coffee,
  },
];

export default function PizzaCategories() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Categories
          </h2>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:gap-3 transition-all"
          >
            View All Menu
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/menu`}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-orange-500 hover:shadow-md"
              >
                <div className="flex size-14 items-center justify-center rounded-full bg-orange-500/10 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                  <Icon size={26} />
                </div>

                <h3 className="text-sm font-semibold transition-colors group-hover:text-orange-500">
                  {category.name}
                </h3>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
