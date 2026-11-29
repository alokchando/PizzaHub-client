
"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, Flame, Heart, Sparkles } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Fresh Ingredients",
    description:
      "Only fresh vegetables, premium cheese, and quality ingredients make it to your pizza.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Oven Baked",
    description:
      "Every pizza is baked to perfection for a golden crust and irresistible flavor.",
    icon: Flame,
  },
  {
    number: "03",
    title: "Made With Love",
    description:
      "From preparation to delivery, every detail is made with care.",
    icon: Heart,
  },
];

export default function PizzaExperience() {
  return (
    <section className="relative overflow-hidden bg-[#17120f] py-24 text-white">
      {/* Background decoration */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-500/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-medium text-orange-400"
          >
            <Sparkles size={16} />
            THE PIZZAHUB EXPERIENCE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
          >
            Not Just Pizza.
            <span className="block text-orange-400">
              It's Happiness.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-8 text-white/60"
          >
            Great pizza brings people together. We combine fresh
            ingredients, delicious flavors, and passion to make
            every bite worth remembering.
          </motion.p>

          {/* Features */}
          <div className="mt-10 space-y-7">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.number}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group flex gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-400/10 text-orange-400 transition-colors group-hover:bg-orange-400 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-white/50">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.a
            href="/menu"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Explore Our Menu
            <ArrowUpRight size={19} />
          </motion.a>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute inset-5 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative aspect-square overflow-hidden rounded-[40px] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1000"
              alt="Freshly baked gourmet pizza"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-6 -left-5 rounded-2xl border border-white/10 bg-[#28201a] p-5 shadow-2xl sm:-left-10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                <Flame size={23} />
              </div>
              <div>
                <p className="font-bold">Fresh & Delicious</p>
                <p className="text-xs text-white/50">
                  Every single bite
                </p>
              </div>
            </div>
          </motion.div>

          {/* Top Badge */}
          <div className="absolute -right-3 -top-4 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold shadow-xl sm:-right-6">
            Made with Passion
          </div>
        </motion.div>
      </div>
    </section>
  );
}
