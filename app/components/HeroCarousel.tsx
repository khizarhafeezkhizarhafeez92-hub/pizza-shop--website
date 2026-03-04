"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const CAROUSEL_ITEMS = [
    {
        id: 1,
        image: "/hero-pizza.png",
        title: "Signature Pizzas",
        description: "Experience the authentic taste of wood-fired perfection.",
        color: "from-red-900/60"
    },
    {
        id: 2,
        image: "/hero-burger.png",
        title: "Gourmet Burgers",
        description: "Juicy patties, fresh toppings, and toasted brioche buns.",
        color: "from-yellow-900/60"
    },
    {
        id: 3,
        image: "/hero-pasta.png",
        title: "Classic Pastas",
        description: "Handcrafted pasta with our secret generational sauces.",
        color: "from-orange-900/60"
    },
    {
        id: 4,
        image: "/hero-drinks.png",
        title: "Refreshing Drinks",
        description: "Perfectly chilled beverages to complement your meal.",
        color: "from-blue-900/60"
    }
];

export default function HeroCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
    }, []);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <section className="relative h-[300px] w-full overflow-hidden rounded-2xl sm:h-[400px] md:h-[500px]">
            {CAROUSEL_ITEMS.map((item, index) => (
                <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                >
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="100vw"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} to-transparent flex items-center`}>
                        <div className="ml-12 max-w-xl text-white md:ml-20">
                            <h2 className="text-4xl font-black uppercase tracking-tighter sm:text-6xl md:text-7xl">
                                {item.title}
                            </h2>
                            <p className="mt-4 text-lg font-medium opacity-90 sm:text-xl md:text-2xl">
                                {item.description}
                            </p>
                            <button className="mt-8 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 px-8 py-3 text-sm font-black uppercase tracking-widest text-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-900/20">
                                Order Now
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Dots */}
            <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
                {CAROUSEL_ITEMS.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 transition-all duration-300 rounded-full ${index === currentIndex ? "w-10 bg-yellow-500" : "w-2 bg-white/40 hover:bg-white/60"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Arrow keys */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-3 text-white backdrop-blur-sm hover:bg-black/40 transition-colors hidden md:block"
                aria-label="Previous slide"
            >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/20 p-3 text-white backdrop-blur-sm hover:bg-black/40 transition-colors hidden md:block"
                aria-label="Next slide"
            >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </section>
    );
}
