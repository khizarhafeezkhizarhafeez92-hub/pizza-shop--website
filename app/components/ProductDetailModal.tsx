"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useCart } from "../context/CartContext";

interface Product {
    id: string;
    name: string;
    category: string;
    image: string;
    price: number;
    description: string;
}

interface ProductDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product | null;
}

export default function ProductDetailModal({ isOpen, onClose, product }: ProductDetailModalProps) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        if (isOpen) {
            setQuantity(1);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [isOpen]);

    if (!isOpen || !product) return null;

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.image,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border-color bg-background shadow-2xl md:flex">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70 transition-colors"
                    aria-label="Close modal"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Image Section */}
                <div className="relative aspect-square w-full md:w-1/2">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Details Section */}
                <div className="flex flex-col p-6 md:w-1/2 md:p-8">
                    <div className="flex-1">
                        <div className="mb-2">
                            <span className="inline-block rounded-md bg-gradient-to-r from-orange-300 to-yellow-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-black shadow-sm">
                                {product.category}
                            </span>
                        </div>

                        <h2 className="mt-1 text-2xl font-bold text-foreground">
                            {product.name}
                        </h2>
                        <p className="mt-4 text-muted-foreground line-clamp-3">
                            {product.description}
                        </p>
                        <div className="mt-6 text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-600">
                            ${product.price.toFixed(2)}
                        </div>
                    </div>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="flex h-11 items-center rounded-lg border border-border-color bg-secondary-bg transition-colors">
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className="flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
                                >
                                    −
                                </button>
                                <div className="w-8 text-center font-medium text-foreground">{quantity}</div>
                                <button
                                    onClick={() => setQuantity(q => q + 1)}
                                    className="flex w-10 items-center justify-center text-muted-foreground hover:text-foreground"
                                >
                                    +
                                </button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 rounded-lg bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 h-11 font-bold text-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
