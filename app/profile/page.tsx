"use client";

import { useState } from "react";
import Link from "next/link";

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

export default function ProfilePage() {
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    return (
        <div className="p-6 md:p-10 bg-background min-h-screen">
            <div className="mx-auto max-w-2xl py-20">
                <div className="w-24 h-24 bg-yellow-500/10 border-2 border-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-4">Your Profile</h1>
                <p className="text-muted-foreground mb-8">Login to view your orders, saved addresses, and loyalty points.</p>
                <div className="flex flex-wrap justify-center gap-4 mb-10">
                    <button className="px-8 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-all">Sign In</button>
                    <button className="px-8 py-3 bg-secondary-bg text-foreground font-bold rounded-xl border border-border-color hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all">Create Account</button>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <Link
                        href="/place-order"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-all shadow-md"
                    >
                        <OrderNowIcon className="h-5 w-5 shrink-0" />
                        Order Now
                    </Link>
                    <Link
                        href="/future-booking"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-purple-500 text-white font-bold rounded-xl hover:bg-purple-600 transition-all shadow-md"
                    >
                        <FutureBookingIcon className="h-5 w-5 shrink-0" />
                        Future Booking
                    </Link>
                </div>

                {/* Email form */}
                <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 text-left">
                    <h2 className="mb-4 text-xl font-bold text-foreground">Order by email</h2>
                    <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-muted-foreground" htmlFor="profile-email">
                                Email
                            </label>
                            <input
                                type="email"
                                id="profile-email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-muted-foreground" htmlFor="profile-subject">
                                Subject
                            </label>
                            <input
                                type="text"
                                id="profile-subject"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Subject"
                                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
                            />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-muted-foreground" htmlFor="profile-message">
                                Message
                            </label>
                            <textarea
                                id="profile-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Write your order or message..."
                                rows={5}
                                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 resize-y"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-yellow-500 py-3 font-bold text-black transition-all hover:bg-yellow-400 active:scale-[0.98]"
                        >
                            Order Email
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
