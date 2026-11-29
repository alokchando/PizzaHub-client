"use client"

import Link from "next/link"
import { Pizza, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">

        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500">
                <Pizza size={24} />
              </div>
              <span className="text-2xl font-extrabold">
                Pizza<span className="text-orange-500">Hub</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Great pizza brings people together. Enjoy freshly prepared
              pizzas, delicious flavors, and quality ingredients in every bite.
            </p>

            {/* Social Links - Text Only */}
            <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-gray-400">
              <Link href="#" className="transition hover:text-orange-500">
                Facebook
              </Link>
              <Link href="#" className="transition hover:text-orange-500">
                Instagram
              </Link>
              <Link href="#" className="transition hover:text-orange-500">
                Twitter
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold">Explore</h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/" className="transition hover:text-orange-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="transition hover:text-orange-500">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-orange-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-orange-500">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-6 text-lg font-bold">Customer Support</h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/faq" className="transition hover:text-orange-500">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/orders" className="transition hover:text-orange-500">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-orange-500">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-orange-500">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-lg font-bold">Get In Touch</h3>

            <ul className="space-y-5 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-orange-500" />
                <span>Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-orange-500" />
                <a href="tel:+8801700000000" className="transition hover:text-orange-500">
                  +880 1700-000000
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-orange-500" />
                <a href="mailto:hello@pizzahub.com" className="transition hover:text-orange-500">
                  hello@pizzahub.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} PizzaHub. All rights reserved.
          </p>

          <Link
            href="/menu"
            className="group flex items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-400"
          >
            Explore Our Menu
            <ArrowUpRight
              size={16}
              className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

      </div>
    </footer>
  )
}

export default Footer