"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import ProductDetailModal from "../components/ProductDetailModal";
import OrderLoader from "../components/OrderLoader";

const PASTA_PRODUCTS = [
    {
        id: "pa1",
        name: "Classic Carbonara",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80",
        price: 14.99,
        description: "Traditional Italian pasta with a creamy egg-based sauce, crispy pancetta, and lots of Parmesan cheese."
    },
    {
        id: "pa2",
        name: "Spicy Arrabbiata",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80",
        price: 13.50,
        description: "Fiery tomato sauce with garlic, chili peppers, and fresh herbs. Perfect for those who like it hot."
    },
    {
        id: "pa3",
        name: "Pesto Genovese",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80",
        price: 15.99,
        description: "Fresh basil pesto, toasted pine nuts, and aged Pecorino Romano cheese served with al dente pasta."
    },
    {
        id: "pa4",
        name: "Seafood Linguine",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
        price: 19.50,
        description: "Linguine tossed with fresh shrimp, mussels, and calamari in a light white wine and garlic sauce."
    },
    {
        id: "pa5",
        name: "Mushroom Fettuccine",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1645112481338-3560e949987c?w=600&q=80",
        price: 16.99,
        description: "Creamy fettuccine with a variety of wild mushrooms, garlic, and freshly chopped parsley in a light cream sauce."
    },
    {
        id: "pa6",
        name: "Classic Lasagna",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80",
        price: 17.99,
        description: "Layered pasta with rich meat ragu, creamy béchamel, and melted mozzarella cheese. Baked to perfection."
    },
    {
        id: "pa7",
        name: "Spaghetti Bolognese",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80",
        price: 15.50,
        description: "The ultimate comfort food: spaghetti served with our slowly simmered, rich beef and tomato ragu."
    },
    {
        id: "pa8",
        name: "Vegetable Penne",
        category: "Pastas",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80",
        price: 14.50,
        description: "Healthy and delicious penne tossed with roasted seasonal vegetables and a light olive oil dressing."
    }
];

export default function PastasPage() {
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
                    <OrderLoader text="Preparing your pastas..." />
                </div>
            ) : (
                <>
                    {/* Page Header */}
                    <div className="mb-10 text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-yellow-500">Gourmet</span> Pastas
                        </h1>
                        <p className="mt-4 text-lg text-zinc-400">
                            Authentic Italian recipes crafted with the finest ingredients
                        </p>
                    </div>

                    <section className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {PASTA_PRODUCTS.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => setSelectedProduct(product)}
                                    className="group cursor-pointer overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl transition-all hover:-translate-y-1 hover:border-orange-500/50"
                                >
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                        />
                                        <div className="absolute top-4 right-4 rounded-full bg-gradient-to-r from-orange-300 to-yellow-600 px-3 py-1 text-sm font-black text-black shadow-lg">
                                            ${product.price}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                                                {product.name}
                                            </h3>
                                            <span className="rounded-full bg-orange-500/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange-400 border border-orange-500/20">
                                                {product.category}
                                            </span>
                                        </div>
                                        <p className="text-sm text-zinc-400 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <div className="mt-6">
                                            <button className="w-full rounded-xl bg-gradient-to-r from-orange-300 to-yellow-600 py-3 text-sm font-bold text-black transition-all hover:scale-[1.02] active:scale-95 shadow-md hover:shadow-lg">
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
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-300 to-yellow-600 px-6 py-3 text-sm font-bold text-black transition-all hover:scale-105 shadow-md hover:shadow-lg"
                >
                    ← Back to Menu
                </Link>
            </div>
        </div>
    );
}
