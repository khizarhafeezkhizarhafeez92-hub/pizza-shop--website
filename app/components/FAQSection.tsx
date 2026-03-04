"use client";

import { useState } from "react";

interface FAQItem {
    question: string;
    answer: string;
}

const FAQS: FAQItem[] = [
    {
        question: "How much time it taken to deliver?",
        answer: "Our standard delivery time is 30-45 minutes depending on your location. We always strive to get your pizza to you hot and fresh!",
    },
    {
        question: "What are the different flavour available?",
        answer: "We offer a wide variety of flavors including Classic Margherita, Pepperoni Feast, Veggie Supreme, BBQ Chicken, and our signature Flame and Flour special. Check our menu for the full list!",
    },
    {
        question: "What is opening and closing time?",
        answer: "We are open from 11:00 AM to 11:00 PM daily. On weekends, we stay open until midnight to satisfy those late-night pizza cravings!",
    },
    {
        question: "What is the helpline?",
        answer: "For any assistance or orders, you can reach our helpline at (123) 456-7890. We're here to help!",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="mb-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="mb-6 text-2xl font-bold text-white">
                Frequently Asked Questions
            </h2>
            <div className="space-y-3">
                {FAQS.map((faq, index) => (
                    <div
                        key={index}
                        className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition-all duration-200"
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-zinc-900"
                            aria-expanded={openIndex === index}
                        >
                            <span className="text-lg font-medium text-white">{faq.question}</span>
                            <svg
                                className={`h-5 w-5 text-orange-400 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""
                                    }`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40" : "max-h-0"
                                }`}
                        >
                            <div className="border-t border-zinc-900 p-5 text-zinc-400">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
