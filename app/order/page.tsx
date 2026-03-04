"use client";

import { useState, useEffect } from "react";
import OrderDetailsModal from "../components/OrderDetailsModal";
import DatePicker from "../components/ui/DatePicker";
import OrderLoader from "../components/OrderLoader";

type OrderStatus = "Preparing" | "On the Way" | "Delivered";

interface Order {
    id: string;
    date: string;
    dateISO: string; // YYYY-MM-DD for filtering
    items: string[];
    total: number;
    status: OrderStatus;
    image: string;
}

const MOCK_ORDERS: Order[] = [
    {
        id: "#ORD-7281",
        date: "Today, 12:45 PM",
        dateISO: new Date().toISOString().slice(0, 10),
        items: ["Margherita Pizza", "Garlic Bread"],
        total: 24.50,
        status: "Preparing",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "#ORD-7280",
        date: "Today, 11:30 AM",
        dateISO: new Date().toISOString().slice(0, 10),
        items: ["Pepperoni Feast", "Coke 1.5L"],
        total: 32.00,
        status: "On the Way",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "#ORD-7275",
        date: "Yesterday, 7:15 PM",
        dateISO: new Date(Date.now() - 864e5).toISOString().slice(0, 10),
        items: ["BBQ Chicken Pizza", "Onion Rings"],
        total: 28.90,
        status: "Delivered",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: "#ORD-7270",
        date: "14 Feb, 6:30 PM",
        dateISO: "2025-02-14",
        items: ["Veggie Paradise", "Potato Wedges"],
        total: 22.00,
        status: "Delivered",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&auto=format&fit=crop&q=60"
    }
];

export default function OrderPage() {
    const [activeTab, setActiveTab] = useState<OrderStatus>("Preparing");
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [filterDate, setFilterDate] = useState<string>("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 4500);
        return () => clearTimeout(timer);
    }, []);

    const filteredOrders = MOCK_ORDERS.filter((order) => {
        const matchesStatus = order.status === activeTab;
        const matchesDate = !filterDate || order.dateISO === filterDate;
        return matchesStatus && matchesDate;
    });

    return (
        <div className="p-6 md:p-10">
            <div className="mx-auto max-w-4xl">
                        <header className="mb-8">
                            <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
                            <p className="mt-2 text-muted-foreground">Track your pizza cravings in real-time</p>
                        </header>

                        {isLoading ? (
                            <div className="flex h-[400px] items-center justify-center">
                                <OrderLoader text="Fetching your orders..." />
                            </div>
                        ) : (
                            <>
                                {/* Date filter */}
                                <div className="mb-6 max-w-xs">
                                    <DatePicker
                                        label="Filter by date"
                                        value={filterDate}
                                        onChange={setFilterDate}
                                        id="order-date-filter"
                                    />
                                </div>

                                {/* Status Tabs */}
                                <div className="mb-8 flex gap-2 rounded-xl bg-secondary-bg p-1.5 border border-border-color transition-colors">
                                    {(["Preparing", "On the Way", "Delivered"] as OrderStatus[]).map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`flex-1 rounded-lg py-3 text-sm font-bold transition-all ${activeTab === tab
                                                ? "bg-yellow-500 text-black shadow-lg"
                                                : "text-muted-foreground hover:text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                                }`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                {/* Orders List */}
                                <div className="space-y-4">
                                    {filteredOrders.length > 0 ? (
                                        filteredOrders.map((order) => (
                                            <div
                                                key={order.id}
                                                onClick={() => setSelectedOrder(order)}
                                                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-secondary-bg border border-border-color p-5 transition-all hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/5"
                                            >
                                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-border-color sm:h-28 sm:w-28">
                                                        <img
                                                            src={order.image}
                                                            alt="Order"
                                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                        />
                                                    </div>

                                                    <div className="flex flex-1 flex-col">
                                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                                            <div>
                                                                <h3 className="text-lg font-bold text-foreground">{order.id}</h3>
                                                                <p className="text-sm text-muted-foreground">{order.date}</p>
                                                            </div>
                                                            <div className="text-right text-xl font-black text-yellow-500">
                                                                ${order.total.toFixed(2)}
                                                            </div>
                                                        </div>

                                                        <div className="mt-3 flex flex-wrap gap-2">
                                                            {order.items.map((item, idx) => (
                                                                <span
                                                                    key={idx}
                                                                    className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground border border-border-color"
                                                                >
                                                                    {item}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        <div className="mt-5 flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <span className="flex h-2 w-2 rounded-full bg-yellow-500 animate-pulse" />
                                                                <span className="text-sm font-bold text-yellow-500 uppercase tracking-wider">
                                                                    {order.status}
                                                                </span>
                                                            </div>
                                                            <button className="text-sm font-bold text-foreground hover:text-yellow-500 transition-colors">
                                                                Order Details →
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-20 text-center">
                                            <div className="mb-6 rounded-full bg-secondary-bg p-8 border border-border-color">
                                                <svg className="h-12 w-12 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                                </svg>
                                            </div>
                                            <h3 className="text-xl font-bold text-foreground">No orders found</h3>
                                            <p className="mt-2 text-muted-foreground">You don't have any orders in the "{activeTab}" status yet.</p>
                                            <button className="mt-8 rounded-xl bg-yellow-500 px-8 py-3 font-black text-black hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-900/20">
                                                Start Ordering
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
            </div>

            <OrderDetailsModal
                isOpen={!!selectedOrder}
                onClose={() => setSelectedOrder(null)}
                order={selectedOrder}
            />
        </div>
    );
}
