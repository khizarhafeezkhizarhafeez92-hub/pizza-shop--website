"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";
import OrderLoader from "../components/OrderLoader";

const BURGER_PRODUCTS = [
    {
        id: "b1",
        name: "Classic Cheeseburger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
        price: 8.99,
        description: "Juicy beef patty topped with melted cheddar, fresh lettuce, tomato, and our secret sauce."
    },
    {
        id: "b2",
        name: "Double Bacon Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80",
        price: 11.50,
        description: "Two beef patties, crispy bacon strips, American cheese, and caramelized onions."
    },
    {
        id: "b3",
        name: "Mushroom Swiss",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1547584370-2cc98b8b8dc8?w=600&q=80",
        price: 9.99,
        description: "Beef patty smothered in sautéed mushrooms and melted Swiss cheese on a brioche bun."
    },
    {
        id: "b4",
        name: "Spicy Jalapeño Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80",
        price: 10.50,
        description: "A fiery mix of spicy jalapeños, pepper jack cheese, and chipotle mayo."
    },
    {
        id: "b5",
        name: "Veggie Garden Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80",
        price: 9.50,
        description: "A plant-based patty with fresh avocado, sprouts, and vegan aioli."
    },
    {
        id: "b6",
        name: "BBQ Western Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?w=600&q=80",
        price: 12.00,
        description: "Topped with onion rings, BBQ sauce, bacon, and cheddar cheese."
    },
    {
        id: "b7",
        name: "Avocado Turkey Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=600&q=80",
        price: 10.99,
        description: "Lean turkey patty with fresh avocado slices and sprouts."
    },
    {
        id: "b8",
        name: "Blue Cheese Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", // Fallback
        price: 11.99,
        description: "Bold blue cheese crumbles, balsamic glaze, and arugula."
    },
    {
        id: "b9",
        name: "Teriyaki Pineapple Burger",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80", // Fallback
        price: 10.75,
        description: "Glazed in teriyaki sauce and topped with a grilled pineapple ring."
    },
    {
        id: "b10",
        name: "Slider Trio",
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&q=80", // Fallback
        price: 13.50,
        description: "Three mini burgers featuring cheeseburger, BBQ, and spicy styles."
    }
];

export default function BurgersPage() {
    const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-[#FFD700] px-4 py-8 sm:px-6">
            {isLoading ? (
                <div className="flex min-h-[80vh] items-center justify-center">
                    <OrderLoader text="Grilling your burgers..." />
                </div>
            ) : (
                <>
                    {/* Page Header */}
                    <div className="mb-10 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
                            Gourmet <span className="text-white drop-shadow-md">Burgers</span>
                        </h1>
                        <p className="mt-4 text-lg text-black/70 font-medium">
                            Juicy, flavorful, and grilled to perfection
                        </p>
                    </div>

                    <section className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {BURGER_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => setSelectedProduct(product)}
                                    className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
                                >
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-yellow-100">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute top-4 right-4 rounded-full bg-gradient-to-r from-orange-300 to-yellow-600 px-3 py-1 text-sm font-black text-black shadow-lg border-2 border-white">
                                            ${product.price.toFixed(2)}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                                                {product.name}
                                            </h3>
                                            <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange-600 border border-orange-200">
                                                {product.category}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-6">
                                            <button className="w-full rounded-xl bg-gradient-to-r from-orange-300 to-yellow-600 py-3 text-sm font-bold text-black transition-all hover:scale-[1.02] active:scale-95 shadow-md hover:shadow-lg border-b-4 border-yellow-700">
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
                    className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-all hover:scale-105 shadow-md"
                >
                    ← Back to Menu
                </Link>
            </div>
        </div>
    );
}
