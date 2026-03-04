"use client";

import { useCart } from "../context/CartContext";
import Image from "next/image";
import { useEffect } from "react";

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
    const { cart, removeFromCart, addToCart, totalPrice, clearCart } = useCart();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <div className="relative flex h-full w-full max-w-md flex-col bg-background border-l border-border-color shadow-2xl transition-colors">
                <div className="flex items-center justify-between border-b border-border-color p-6">
                    <h2 className="text-xl font-bold text-foreground uppercase tracking-tight">Your Cart</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-secondary-bg hover:text-foreground transition-all"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                    {cart.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="mb-4 rounded-full bg-secondary-bg p-6 border border-border-color">
                                <svg className="h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 11-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold text-foreground">Cart is empty</h3>
                            <p className="mt-2 text-sm text-muted-foreground">Looks like you haven't added any pizzas yet!</p>
                            <button
                                onClick={onClose}
                                className="mt-6 rounded-lg bg-yellow-500 px-6 py-2.5 font-black text-black hover:bg-yellow-400 transition-all shadow-lg"
                            >
                                Browse Menu
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {cart.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary-bg border border-border-color">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-foreground">{item.name}</h4>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-muted-foreground hover:text-red-500 transition-colors"
                                            >
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                        <p className="mt-1 text-sm text-yellow-500 font-black uppercase tracking-wider">${item.price.toFixed(2)}</p>
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="flex items-center rounded-lg border border-border-color bg-secondary-bg">
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="px-2 py-1 text-muted-foreground hover:text-foreground font-bold"
                                                >
                                                    −
                                                </button>
                                                <span className="px-2 text-sm font-bold text-foreground">{item.quantity}</span>
                                                <button
                                                    onClick={() => addToCart({ ...item, quantity: 1 })}
                                                    className="px-2 py-1 text-muted-foreground hover:text-foreground font-bold"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <span className="text-sm font-black text-foreground">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="border-t border-border-color p-6 space-y-4 shadow-2xl bg-secondary-bg">
                        <div className="flex justify-between text-muted-foreground font-medium">
                            <span>Subtotal</span>
                            <span className="text-foreground">${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground font-medium">
                            <span>Delivery</span>
                            <span className="text-green-500 font-bold uppercase text-xs">FREE</span>
                        </div>
                        <div className="flex justify-between border-t border-border-color pt-4 text-2xl font-black text-foreground">
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => {
                                alert("Proceeding to checkout...");
                                clearCart();
                                onClose();
                            }}
                            className="w-full rounded-xl bg-yellow-500 py-4 text-lg font-black text-black hover:bg-yellow-400 active:scale-[0.98] transition-all shadow-xl shadow-yellow-900/10"
                        >
                            Checkout Now
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
