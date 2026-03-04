"use client";

import { useState, useEffect } from "react";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: "login" | "signup";
}

export default function AuthModal({ isOpen, onClose, type: initialType }: AuthModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [currentType, setCurrentType] = useState<"login" | "signup">(initialType);

    useEffect(() => {
        setCurrentType(initialType);
    }, [initialType]);

    useEffect(() => {
        if (!isOpen) {
            setName("");
            setEmail("");
            setPassword("");
        }
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border-color bg-background p-8 shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Close modal"
                >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-2xl font-bold text-foreground mb-6 transition-all">
                    {currentType === "login" ? "Login to Your Account" : "Create New Account"}
                </h2>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    {currentType === "signup" && (
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1.5" htmlFor="name">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-border-color bg-secondary-bg px-4 py-3 text-foreground focus:border-yellow-500 focus:outline-none transition-colors"
                                placeholder="e.g. John Smith"
                                required={currentType === "signup"}
                                autoComplete="name"
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1.5" htmlFor="email">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-lg border border-border-color bg-secondary-bg px-4 py-3 text-foreground focus:border-yellow-500 focus:outline-none transition-colors"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1.5" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-lg border border-border-color bg-secondary-bg px-4 py-3 text-foreground focus:border-yellow-500 focus:outline-none transition-colors"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 py-3 font-bold text-black hover:opacity-90 active:scale-95 transition-all mt-4"
                    >
                        {currentType === "login" ? "Continue" : "Sign Up"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-muted-foreground">
                    {currentType === "login" ? (
                        <>
                            Don't have an account?{" "}
                            <button
                                onClick={() => setCurrentType("signup")}
                                className="text-yellow-500 hover:underline"
                            >
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <button
                                onClick={() => setCurrentType("login")}
                                className="text-yellow-500 hover:underline"
                            >
                                Login
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
