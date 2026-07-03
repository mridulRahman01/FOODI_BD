"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  User as UserIcon,
  LogOut,
  ReceiptText,
} from "lucide-react";
import Logo from "./Logo";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { cities } from "@/lib/data";

export default function Header() {
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState("Dhaka");
  const [query, setQuery] = useState("");

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/restaurants?search=${encodeURIComponent(query)}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center gap-3 lg:gap-6">
          <Logo />

          {/* Location selector */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setCityOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100 transition"
            >
              <MapPin size={16} />
              {city}
              <ChevronDown size={14} />
            </button>
            {cityOpen && (
              <div className="absolute left-0 top-12 w-44 rounded-xl border border-neutral-100 bg-white py-2 shadow-lg">
                {cities.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setCity(c.name);
                      setCityOpen(false);
                    }}
                    className="block w-full px-4 py-2 text-left text-sm hover:bg-neutral-50"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <form
            onSubmit={submitSearch}
            className="hidden flex-1 items-center lg:flex"
          >
            <div className="relative w-full max-w-md">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for restaurants or dishes"
                className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary-400 focus:bg-white"
              />
            </div>
          </form>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Link
              href="/restaurants"
              className="hidden md:block text-sm font-medium text-neutral-700 hover:text-primary-600"
            >
              Restaurants
            </Link>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/orders"
                  className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                >
                  <ReceiptText size={16} />
                  Orders
                </Link>
                <span className="flex items-center gap-1.5 text-sm text-neutral-600">
                  <UserIcon size={16} className="text-primary-600" />
                  {user.email?.split("@")[0]}
                </span>
                <button
                  onClick={signOut}
                  title="Log out"
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-primary-600"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden md:block rounded-full border border-primary-600 px-4 py-2 text-sm font-semibold text-primary-600 hover:bg-primary-50 transition"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="hidden md:block rounded-full bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 transition"
                >
                  Sign up
                </Link>
              </>
            )}

            <button
              onClick={openCart}
              className="relative rounded-full bg-primary-600 p-2.5 text-white hover:bg-primary-700 transition"
              aria-label="Open cart"
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden rounded-full p-2 hover:bg-neutral-100"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-neutral-100 bg-white px-4 py-4 md:hidden">
          <form onSubmit={submitSearch} className="mb-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for restaurants or dishes"
                className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary-400"
              />
            </div>
          </form>
          <nav className="flex flex-col gap-1">
            <Link
              href="/restaurants"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-neutral-50"
            >
              Restaurants
            </Link>
            {user ? (
              <>
                <Link
                  href="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-neutral-50"
                >
                  My Orders
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-primary-600 hover:bg-neutral-50"
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-primary-600 px-4 py-2.5 text-center text-sm font-semibold text-primary-600"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-primary-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign up
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
