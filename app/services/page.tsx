"use client";

import { useState, useEffect } from "react";
import OrderLoader from "../components/OrderLoader";

export default function ServicesPage() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 4500);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <OrderLoader text="Discovering our services..." />
            </div>
        );
    }

    return (
        <div className="p-6 md:p-10 bg-background min-h-screen">
            <div className="mx-auto max-w-4xl">
                <h1 className="text-3xl font-bold text-foreground mb-6">Our Services</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-6 rounded-2xl border border-border-color bg-secondary-bg hover:border-yellow-500 transition-all">
                        <h2 className="text-xl font-bold text-foreground mb-4 font-mono uppercase tracking-tight">Catering</h2>
                        <p className="text-muted-foreground">Planning a party or event? Our catering service brings the heat with fresh, artisanal pizzas delivered straight to your venue.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-border-color bg-secondary-bg hover:border-yellow-500 transition-all">
                        <h2 className="text-xl font-bold text-foreground mb-4 font-mono uppercase tracking-tight">Fast Delivery</h2>
                        <p className="text-muted-foreground">Experience our signature 30-minute delivery promise. Your pizza arrives piping hot or it's on the house.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
