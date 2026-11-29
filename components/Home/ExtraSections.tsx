import Image from "next/image"
import Link from "next/link"
import { Leaf, ChefHat, Clock, Heart, ArrowRight, Plus } from "lucide-react"

const benefits = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "We use fresh, quality ingredients to make every pizza delicious.",
  },
  {
    icon: ChefHat,
    title: "Made with Care",
    description: "Every pizza is prepared with attention to taste and quality.",
  },
  {
    icon: Clock,
    title: "Easy Ordering",
    description: "Browse menus and place your orders in just a few clicks.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Enjoy a convenient ordering experience designed around you.",
  },
]

const combos = [
  {
    name: "Classic Combo",
    description: "Classic pizza, crispy fries, and a refreshing drink.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    tag: "Popular Choice",
  },
  {
    name: "Family Feast",
    description:
      "Two delicious pizzas with sides to share with family and friends.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
    tag: "Family Favorite",
  },
  {
    name: "Party Combo",
    description:
      "Pizza, chicken wings, garlic bread, and drinks for a perfect gathering.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700",
    tag: "Perfect for Sharing",
  },
]

export default function ExtraSections() {
  return (
    <>
      {/* Why Choose PizzaHub */}
      <section className="bg-orange-50/60 py-20 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
              THE PIZZAHUB DIFFERENCE
            </span>

            <h2 className="text-3xl font-extrabold text-zinc-900 md:text-4xl dark:text-white">
              Why Choose <span className="text-orange-500">PizzaHub?</span>
            </h2>

            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              Great taste, fresh ingredients, and a better pizza experience.
              Here's why PizzaHub is the right choice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-orange-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white dark:bg-orange-500/10">
                    <Icon size={27} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Popular Pizza Combos */}
      <section className="bg-white py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                MORE TO LOVE
              </span>

              <h2 className="text-3xl font-extrabold text-zinc-900 md:text-4xl dark:text-white">
                Perfect Combos for{" "}
                <span className="text-orange-500">Every Craving</span>
              </h2>

              <p className="mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
                More deliciousness in every bite. Discover our popular pizza
                combinations.
              </p>
            </div>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-semibold text-orange-500 transition hover:gap-3"
            >
              View Full Menu <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {combos.map((combo) => (
              <div
                key={combo.name}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={combo.image}
                    alt={combo.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-2 text-xs font-bold text-orange-600 shadow">
                    {combo.tag}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {combo.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {combo.description}
                  </p>

                  <Link
                    href="/menu"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-500 transition hover:gap-3"
                  >
                    Explore Menu <Plus size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
