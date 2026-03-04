"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";
import OrderLoader from "../components/OrderLoader";

const DRINK_PRODUCTS = [
    {
        id: "d5",
        name: "Sparkling Lemonade",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1523472721958-978152f4d69b?w=600&q=80",
        price: 3.99,
        description: "Zesty lemons and sparkling water with a hint of mint for ultimate refreshment."
    },
    {
        id: "d7",
        name: "Classic Mojito",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80",
        price: 6.50,
        description: "Fresh lime, mint leaves, and soda water. A non-alcoholic tropical delight."
    },
    {
        id: "d10",
        name: "Hot Chocolate",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
        price: 4.99,
        description: "Rich Belgian chocolate melted into steamed milk, topped with mini marshmallows."
    },
    {
        id: "d11",
        name: "Pineapple Punch",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1523472721958-978152f4d69b?w=600&q=80",
        price: 5.25,
        description: "A vibrant mix of pineapple juice, ginger ale, and a splash of grenadine."
    },
    {
        id: "d12",
        name: "Lemon Mint Cooler",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80",
        price: 3.99,
        description: "Zesty lemon juice with fresh mint leaves and a hint of honey."
    },
    {
        id: "d13",
        name: "Blueberry Lemonade",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1523472721958-978152f4d69b?w=600&q=80",
        price: 4.50,
        description: "Our signature lemonade infused with sweet, fresh blueberries."
    },
    {
        id: "d15",
        name: "Virgin Pina Colada",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1587883012610-e3df17d41270?w=600&q=80",
        price: 6.99,
        description: "Tropical blend of pineapple juice and coconut cream, served frozen."
    },
    {
        id: "d16",
        name: "Iced Green Tea",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
        price: 3.50,
        description: "Refreshing green tea brewed with a hint of honey and jasmine."
    },
    {
        id: "d17",
        name: "Passion Fruit Soda",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&q=80",
        price: 4.75,
        description: "Sparkling water with exotic passion fruit pulp and a splash of lime."
    },
    {
        id: "d18",
        name: "Cucumber Fresca",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
        price: 4.25,
        description: "Cool cucumber and lime water with a touch of agave syrup."
    },
    {
        id: "d19",
        name: "Watermelon Slushy",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?w=600&q=80",
        price: 4.99,
        description: "Fresh watermelon blended with ice for the ultimate summer treat."
    },
    {
        id: "d20",
        name: "Coconut Water",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&q=80",
        price: 3.75,
        description: "100% pure, natural coconut water served chilled."
    },
    {
        id: "d23",
        name: "Apple Cider",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=600&q=80",
        price: 4.50,
        description: "Warm or iced cloudy apple juice with a hint of cinnamon."
    },
    {
        id: "d24",
        name: "Chocolate Frappe",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
        price: 5.99,
        description: "Blended coffee and chocolate with whipped cream and cocoa drizzle."
    },
    {
        id: "d25",
        name: "Peach Iced Tea",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
        price: 3.99,
        description: "Sweet peach-infused black tea served over plenty of ice."
    },
    {
        id: "d26",
        name: "Pomegranate Fizz",
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=600&q=80",
        price: 5.50,
        description: "Tart pomegranate juice topped with sparkling club soda."
    }
];

export default function DrinksPage() {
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
                    <OrderLoader text="Mixing your drinks..." />
                </div>
            ) : (
                <>
                    {/* Page Header */}
                    <div className="mb-10 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
                            Refreshing <span className="text-white drop-shadow-md">Drinks</span>
                        </h1>
                        <p className="mt-4 text-lg text-black/70 font-medium">
                            Quench your thirst with our selection of premium beverages
                        </p>
                    </div>

                    <section className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {DRINK_PRODUCTS.map((product) => (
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
                                        <div className="absolute top-4 right-4 rounded-full bg-yellow-400 px-3 py-1 text-sm font-black text-black shadow-lg border-2 border-white">
                                            ${product.price.toFixed(2)}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-yellow-600 transition-colors">
                                                {product.name}
                                            </h3>
                                            <span className="rounded-full bg-yellow-100 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-yellow-600 border border-yellow-200">
                                                {product.category}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-6">
                                            <button className="w-full rounded-xl bg-yellow-400 py-3 text-sm font-bold text-black transition-all hover:bg-yellow-500 active:scale-95 shadow-md hover:shadow-lg border-b-4 border-yellow-600">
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
