"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";
import OrderLoader from "../components/OrderLoader";

const PIZZA_PRODUCTS = [
    {
        id: "p1",
        name: "Classic Margherita",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
        price: 12.99,
        description: "Traditional Italian pizza with fresh tomato sauce, mozzarella cheese, and aromatic basil leaves. Simple yet perfect."
    },
    {
        id: "p2",
        name: "Pepperoni Feast",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
        price: 14.50,
        description: "Loaded with spicy pepperoni and gooey mozzarella on our signature dough. A timeless favorite."
    },
    {
        id: "p3",
        name: "Veggie Supreme",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
        price: 13.99,
        description: "Packed with fresh bell peppers, onions, mushrooms, olives, and sweet corn. Healthy and delicious."
    },
    {
        id: "p4",
        name: "BBQ Chicken",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
        price: 15.99,
        description: "Grilled chicken breast, smoky BBQ sauce, red onions, and cilantro on a bed of melted mozzarella."
    },
    {
        id: "p5",
        name: "Hawaiian Bliss",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
        price: 14.99,
        description: "A tropical mix of sweet pineapple slices, savory ham, and melty mozzarella cheese."
    },
    {
        id: "p6",
        name: "Meat Lovers",
        category: "Pizzas",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
        price: 17.50,
        description: "For the true carnivores: pepperoni, Italian sausage, ham, and crispy bacon."
    }
];

export default function PizzasPage() {
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-black px-4 py-8 sm:px-6">
            {isLoading ? (
                <div className="flex min-h-[80vh] items-center justify-center">
                    <OrderLoader text="Baking your pizzas..." />
                </div>
            ) : (
                <>
                    {/* Page Header */}
                    <div className="mb-10 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                            Our <span className="text-yellow-500">Premium</span> Pizzas
                        </h1>
                        <p className="mt-4 text-lg text-zinc-400">
                            Handcrafted with love and the freshest ingredients
                        </p>
                    </div>

                    <section className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {PIZZA_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => setSelectedProduct(product)}
                                    className="group cursor-pointer overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl transition-all hover:-translate-y-1 hover:border-yellow-500/50"
                                >
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                        />
                                        <div className="absolute top-4 right-4 rounded-full bg-yellow-500 px-3 py-1 text-sm font-black text-black shadow-lg">
                                            ${product.price}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors">
                                                {product.name}
                                            </h3>
                                            <span className="rounded-full bg-yellow-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-yellow-500 border border-yellow-500/20">
                                                {product.category}
                                            </span>
                                        </div>
                                        <p className="text-sm text-zinc-400 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-6">
                                            <button className="w-full rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 py-3 text-sm font-bold text-white transition-all hover:from-yellow-600 hover:to-orange-600 active:scale-95 shadow-md hover:shadow-lg">
                                                Order Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </>
            )}

            <ProductDetailModal
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                product={selectedProduct}
            />

            <div className="mt-16 text-center">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-3 text-sm font-bold text-white transition-all hover:from-yellow-600 hover:to-orange-600 shadow-md hover:shadow-lg"
                >
                    ← Back to Menu
                </Link>
            </div>
        </div>
    );
}
