"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function PizzaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12L4 4a8 8 0 0116 0L12 12z" />
    </svg>
  );
}

function PastaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h18M3 12h18M3 16h18" />
    </svg>
  );
}

function BurgerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function DrinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 2v4m8-4v4M5 8h14l-1.5 12H6.5L5 8z" />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "/pizzas", label: "Pizzas", icon: PizzaIcon },
  { href: "/pastas", label: "Pastas", icon: PastaIcon },
  { href: "/burgers", label: "Burgers", icon: BurgerIcon },
  { href: "/drinks", label: "Drinks", icon: DrinkIcon },
];

export default function Sidebar({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside
      className={`flex w-52 shrink-0 flex-col bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 border-r border-border-color py-6 ${className}`.trim()}
      aria-label="Sidebar"
    >
      <nav className="flex flex-col gap-1 px-3" aria-label="Main">
        {NAV_LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-bold transition-all duration-200 ${active
                ? "bg-black text-white shadow-lg scale-105"
                : "text-black/70 hover:bg-black/10 hover:text-black"
                }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
