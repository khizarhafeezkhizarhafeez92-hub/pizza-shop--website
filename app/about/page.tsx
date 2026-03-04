"use client";

import { useState, useEffect } from "react";
import Select from "../components/ui/Select";
import OrderLoader from "../components/OrderLoader";

const ABOUT_SECTIONS = [
  {
    label: "Welcome",
    value: "welcome",
    content: "Welcome to Pizza House! At Pizza House, we believe that pizza is more than just food — it’s a feeling. We serve freshly baked pizzas made with high-quality ingredients, homemade sauces, and delicious toppings."
  },
  {
    label: "Our Mission",
    value: "mission",
    content: "Our goal is to deliver tasty, hot, and fresh pizza to every customer. We focus on fresh ingredients, fast delivery, affordable prices, and great customer service."
  },
  {
    label: "Our Vision",
    value: "vision",
    content: "To become the most loved pizza brand by preparing every pizza with love and care, from classic thin crust to stuffed crust."
  },
  {
    label: "Why Choose Us",
    value: "why",
    content: "Fresh dough daily, special recipes, and fast delivery. Whether you love classic cheese or loaded toppings, we have something special for everyone."
  }
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("welcome");
  const [isLoading, setIsLoading] = useState(true);

  const activeContent = ABOUT_SECTIONS.find(s => s.value === activeTab)?.content;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <OrderLoader text="Learning about us..." />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background overflow-hidden transition-colors duration-500">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tighter mb-4">
            Pizza <span className="text-yellow-500">House</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Serving happiness in <span className="text-foreground font-bold underline decoration-yellow-500">Rawalpindi</span> since 2020.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="backdrop-blur-xl bg-secondary-bg/50 border border-border-color rounded-3xl p-8 shadow-2xl transition-all hover:border-yellow-500/30">
              <h2 className="text-2xl font-bold text-foreground mb-6">Explore Our Journey</h2>

              <Select
                options={ABOUT_SECTIONS}
                value={activeTab}
                onChange={setActiveTab}
                label="Learn More"
                className="mb-8"
              />

              <div className="transition-all duration-500 ease-in-out opacity-100 transform translate-y-0 min-h-[120px]">
                <p className="text-foreground/90 leading-relaxed text-lg font-medium italic">
                  "{activeContent}"
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 p-6 rounded-2xl bg-secondary-bg border border-border-color transition-colors">
                <div className="text-3xl font-bold text-yellow-500 mb-1">4+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Years of Experience</div>
              </div>
              <div className="flex-1 p-6 rounded-2xl bg-secondary-bg border border-border-color transition-colors">
                <div className="text-3xl font-bold text-orange-500 mb-1">Hot</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest font-bold">& Fresh Delivery</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative h-[450px] w-full bg-secondary-bg rounded-3xl overflow-hidden border border-border-color shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 bg-background/60 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <p className="text-foreground font-black text-2xl mb-2 uppercase tracking-tight">Visit Us</p>
                <p className="text-muted-foreground text-sm font-medium">Serving local customers in the heart of Rawalpindi.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values section */}
        <div className="mt-20 grid md:grid-cols-4 gap-6">
          {[
            { title: "Fresh Ingredients", icon: "🥬", color: "yellow" },
            { title: "Fast Delivery", icon: "⚡", color: "orange" },
            { title: "Affordable Prices", icon: "💰", color: "green" },
            { title: "Great Service", icon: "🤝", color: "blue" }
          ].map((feature) => (
            <div key={feature.title} className="text-center p-6 rounded-2xl bg-secondary-bg/30 border border-border-color hover:bg-secondary-bg/50 transition-all group hover:-translate-y-2">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-foreground font-bold text-sm uppercase tracking-wider">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
