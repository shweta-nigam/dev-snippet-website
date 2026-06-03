"use client";

import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#6F1D3A] text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold transition hover:opacity-90"
        >
          <Code2 size={28} />
          <span>Dev Snippets</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium transition hover:text-gray-200"
          >
            Home
          </Link>

          <Link
            href="/snippets"
            className="font-medium transition hover:text-gray-200"
          >
            Snippets
          </Link>

          <Link
            href="/featured"
            className="font-medium transition hover:text-gray-200"
          >
            Featured
          </Link>

          <Link
            href="/about"
            className="font-medium transition hover:text-gray-200"
          >
            About
          </Link>
        </div>

        {/* CTA Button */}
        <Link
          href="/create"
          className="rounded-lg bg-white px-4 py-2 font-semibold text-[#6F1D3A] transition hover:bg-gray-100"
        >
          Create Snippet
        </Link>
      </div>
    </nav>
  );
}