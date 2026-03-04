"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AuthModal from "./AuthModal";
import CartSidebar from "./CartSidebar";
import { useCart } from "../context/CartContext";
import ToggleSwitch from "./ui/ToggleSwitch";
import { useTheme } from "../context/ThemeContext";

function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/place-order", label: "Order Now" },
  { href: "/future-booking", label: "Future Booking" },
  { href: "/contact", label: "Contact Us" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/order", label: "Orders" },
  { href: "/profile", label: "Profile" },
];

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function OrderNowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function FutureBookingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function isLinkActive(href: string, pathname: string, hash: string) {
  const path = href.split("#")[0] || "/";
  const linkHash = href.includes("#") ? href.split("#")[1] : null;
  if (pathname !== path) return false;
  if (linkHash) return hash === linkHash;
  return hash === "";
}

export default function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [hash, setHash] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{ open: boolean; type: "login" | "signup" }>({
    open: false,
    type: "login",
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setHash(typeof window !== "undefined" ? window.location.hash.slice(1) : "");
    const onHashChange = () => setHash(window.location.hash.slice(1));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [pathname]);



  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);



  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border-color bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <a
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-lg bg-black/10 px-2 py-1.5 text-black no-underline transition-colors hover:bg-black/20 sm:px-3"
          >
            <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-sm">
              <Image
                src="/favicon.svg"
                alt="Flame and Flour Logo"
                fill
                className="object-contain"
                priority
                sizes="40px"
              />
            </span>
            <span className="hidden text-lg font-bold tracking-tight text-black sm:inline">Flame and Flour</span>
          </a>

          <div className="hidden md:block flex-1" />

          {/* Desktop nav */}
          <nav
            className="flex flex-1 items-center justify-center gap-3 sm:gap-4"
            aria-label="Main"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const active = isLinkActive(href, pathname, hash);
              const isOrderNow = label === "Order Now";
              const isFutureBooking = label === "Future Booking";

              const linkClass = label === "Home"
                ? "bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 text-black border-orange-400 shadow-md hover:scale-105"
                : isOrderNow
                  ? "bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600 shadow-md"
                  : isFutureBooking
                    ? "bg-purple-500 text-white border-purple-500 hover:bg-purple-600 hover:border-purple-600 shadow-md"
                    : active
                      ? "bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 text-black border-orange-400 shadow-lg scale-105"
                      : "bg-transparent text-foreground border-transparent hover:bg-secondary-bg active:bg-zinc-200 dark:active:bg-zinc-800";

              return (
                <Link
                  key={href}
                  href={href}
                  className={`whitespace-nowrap flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-bold transition-all duration-200 border ${linkClass}`}
                >
                  {isOrderNow && <OrderNowIcon className="h-4 w-4 shrink-0 text-white" />}
                  {isFutureBooking && <FutureBookingIcon className="h-4 w-4 shrink-0 text-white" />}
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white shadow-lg transition-all hover:scale-110 active:scale-95"
              aria-label="User profile"
            >
              <UserIcon className="h-5 w-5" />
            </Link>

            <Link
              href="/order"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-black transition-colors hover:bg-black/10"
              aria-label="Cart"
            >
              <CartIcon className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500 text-[10px] font-bold text-black border border-black">
                  {totalItems}
                </span>
              )}
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              <button
                onClick={() => setAuthModal({ open: true, type: "login" })}
                className="text-sm font-medium text-foreground hover:text-yellow-500 transition-colors px-2"
              >
                Login
              </button>
              <div className="h-4 w-px bg-border-color" />
              <button
                onClick={() => setAuthModal({ open: true, type: "signup" })}
                className="text-sm font-medium text-foreground hover:text-yellow-500 transition-colors px-2"
              >
                Sign Up
              </button>
              <div className="h-4 w-px bg-border-color mx-2" />
              <ToggleSwitch
                className="ml-2"
                checked={theme === "dark"}
                onChange={toggleTheme}
                label={theme === "dark" ? "Dark" : "Lite"}
              />
            </div>


            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary-bg md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
      />

      <AuthModal
        isOpen={authModal.open}
        onClose={() => setAuthModal(prev => ({ ...prev, open: false }))}
        type={authModal.type}
      />

      {/* Mobile nav overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden
        onClick={() => setMobileMenuOpen(false)}
      />
      <div
        className={`fixed top-14 right-0 z-40 w-full max-w-xs border-b border-l border-border-color bg-background shadow-lg transition-transform duration-200 ease-out md:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Mobile menu"
      >
        <div className="md:hidden" />
        <nav className="flex flex-col py-4" aria-label="Main">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isLinkActive(href, pathname, hash);
            const isOrderNow = label === "Order Now";
            const isFutureBooking = label === "Future Booking";
            const mobileClass = isOrderNow
              ? "bg-green-500 text-white hover:bg-green-600"
              : isFutureBooking
                ? "bg-purple-500 text-white hover:bg-purple-600"
                : active
                  ? "bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 text-black"
                  : "bg-background text-foreground hover:bg-secondary-bg";
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`whitespace-nowrap flex items-center gap-2 border-b border-border-color px-4 py-3 text-base font-medium transition-colors ${mobileClass}`}
              >
                {isOrderNow && <OrderNowIcon className="h-5 w-5 shrink-0 text-white" />}
                {isFutureBooking && <FutureBookingIcon className="h-5 w-5 shrink-0 text-white" />}
                {label}
              </Link>
            );
          })}
          <div className="flex flex-col gap-2 mt-4 px-4 pt-4 border-t border-border-color">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModal({ open: true, type: "login" });
              }}
              className="w-full rounded-lg bg-secondary-bg py-3 text-center text-foreground font-medium hover:bg-zinc-200 dark:hover:bg-zinc-800"
            >
              Login
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModal({ open: true, type: "signup" });
              }}
              className="w-full rounded-lg bg-yellow-500 py-3 text-center text-black font-bold hover:bg-yellow-400"
            >
              Sign Up
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
