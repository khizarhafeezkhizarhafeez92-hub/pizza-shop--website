"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type OrderStatus = "Preparing" | "On the Way" | "Delivered";

interface Order {
    id: string;
    date: string;
    dateISO?: string;
    items: string[];
    total: number;
    status: OrderStatus;
    image: string;
}

interface OrderDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: Order | null;
}

const STEPS = ["Order Placed", "Preparing", "On the Way", "Delivered"];

export default function OrderDetailsModal({ isOpen, onClose, order }: OrderDetailsModalProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (order) {
            const statusIndex = STEPS.indexOf(order.status);
            // If status is 0 (Preparing), progress is at step 1. Delivered is step 3.
            // Let's refine the progress mapping
            const progressMap: Record<string, number> = {
                "Order Placed": 0,
                "Preparing": 33,
                "On the Way": 66,
                "Delivered": 100
            };

            // "Order Placed" isn't in our type but let's assume Preparing is the first "live" step
            const currentProgress = order.status === "Preparing" ? 33 :
                order.status === "On the Way" ? 66 :
                    order.status === "Delivered" ? 100 : 0;

            setProgress(currentProgress);
        }
    }, [order]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [isOpen]);

    if (!isOpen || !order) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-secondary-bg border border-border-color shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="flex items-center justify-between border-b border-border-color p-6">
                    <div>
                        <h2 className="text-2xl font-black text-foreground uppercase tracking-tight">Track Order</h2>
                        <p className="text-sm text-muted-foreground font-medium">{order.id} • {order.date}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-full bg-secondary-bg p-2 text-muted-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-foreground transition-all active:scale-90"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-8">
                    {/* Progress Bar Container */}
                    <div className="relative mb-12 px-2">
                        {/* Background Track */}
                        <div className="h-2 w-full rounded-full bg-background border border-border-color transition-colors" />

                        {/* Glowing Progress Line */}
                        <div
                            className="absolute top-0 left-2 h-2 rounded-full bg-yellow-500 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                            style={{ width: `calc(${progress}% - 16px)` }}
                        />

                        {/* Step Indicators */}
                        <div className="absolute -top-3 left-0 flex w-full justify-between items-center text-center">
                            {STEPS.map((step, idx) => {
                                const stepProgress = (idx / (STEPS.length - 1)) * 100;
                                const isCompleted = progress >= stepProgress;
                                const isActive = order.status === step || (idx === 0 && order.status === "Preparing");

                                return (
                                    <div key={step} className="flex flex-col items-center">
                                        <div
                                            className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 transition-all duration-500 ${isCompleted
                                                ? "bg-yellow-500 border-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                                                : "bg-background border-border-color text-muted-foreground"
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                                </svg>
                                            ) : (
                                                <span className="text-[10px] font-bold">{idx + 1}</span>
                                            )}

                                            {/* Pulse effect for active step */}
                                            {isActive && order.status !== "Delivered" && (
                                                <div className="absolute inset-x-0 inset-y-0 -m-2 rounded-full bg-yellow-500 opacity-20 animate-ping" />
                                            )}
                                        </div>
                                        <span className={`mt-3 text-[10px] font-black uppercase tracking-wider transition-colors duration-500 ${isCompleted ? "text-yellow-500" : "text-muted-foreground"
                                            }`}>
                                            {step}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Order Details Grid */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-5 mt-16">
                        <div className="md:col-span-2">
                            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border-color shadow-lg">
                                <Image
                                    src={order.image}
                                    alt="Order Item"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="md:col-span-3 flex flex-col">
                            <h3 className="text-lg font-bold text-foreground">Items in this order</h3>
                            <div className="mt-4 space-y-3 flex-1 overflow-y-auto max-h-[160px] pr-2 scrollbar-thin">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex items-center justify-between rounded-xl bg-background p-3 border border-border-color transition-colors">
                                        <span className="text-sm font-medium text-foreground">{item}</span>
                                        <span className="text-xs font-bold text-yellow-500 uppercase">x1</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 border-t border-border-color pt-6">
                                <div className="flex justify-between text-xl font-black text-foreground">
                                    <span className="uppercase tracking-tight">Total Paid</span>
                                    <span className="text-yellow-500">${order.total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-background/50 p-6 flex gap-4 border-t border-border-color transition-colors">
                    <button className="flex-1 rounded-xl bg-foreground text-background py-4 text-sm font-black uppercase tracking-widest hover:opacity-90 transition-all active:scale-95 shadow-lg">
                        Help Center
                    </button>
                    <button className="flex-1 rounded-xl bg-yellow-500 py-4 text-sm font-black uppercase tracking-widest text-black hover:bg-yellow-400 transition-all active:scale-95 shadow-lg shadow-yellow-900/10">
                        Rate Experience
                    </button>
                </div>
            </div>
        </div>
    );
}
