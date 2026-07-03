import Link from "next/link";
import { AtSign, Globe, MessageCircle, Share2 } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-12 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Delicious food, groceries and daily needs — delivered to your
              doorstep, anywhere in Bangladesh.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, AtSign, MessageCircle, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-full bg-neutral-800 p-2.5 transition hover:bg-primary-600 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-primary-400">About Us</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Careers</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Blog</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              For You
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/restaurants?type=delivery" className="hover:text-primary-400">Food Delivery</Link></li>
              <li><Link href="/restaurants?type=pickup" className="hover:text-primary-400">Pick-up</Link></li>
              <li><Link href="/restaurants?type=dinein" className="hover:text-primary-400">Dine-in</Link></li>
              <li><Link href="/signup" className="hover:text-primary-400">Become a Partner</Link></li>
              <li><Link href="/signup" className="hover:text-primary-400">Become a Hero</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Help
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-primary-400">FAQ</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Terms &amp; Conditions</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-primary-400">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Foodi Clone. Built for learning purposes.</p>
          <p>Made with Next.js, Supabase &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
