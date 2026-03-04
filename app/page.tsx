"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import FAQSection from "./components/FAQSection";
import ProductDetailModal from "./components/ProductDetailModal";
import HeroCarousel from "./components/HeroCarousel";
import OrderLoader from "./components/OrderLoader";

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  description: string;
  off?: string; // e.g. "20% OFF"
}

const PIZZAS: Product[] = [
  {
    id: "p1",
    name: "Classic Margherita",
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    price: 12.99,
    description: "Traditional Italian pizza with fresh tomato sauce, mozzarella cheese, and aromatic basil leaves. Simple yet perfect.",
    off: "15% OFF",
  },
  {
    id: "p2",
    name: "Pepperoni Feast",
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    price: 14.5,
    description: "Loaded with spicy pepperoni and gooey mozzarella on our signature dough. A timeless favorite.",
    off: "20% OFF",
  },
  {
    id: "p3",
    name: "Veggie Supreme",
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    price: 13.99,
    description: "Packed with fresh bell peppers, onions, mushrooms, olives, and sweet corn. Healthy and delicious.",
    off: "10% OFF",
  },
  {
    id: "p4",
    name: "BBQ Meat Lovers",
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
    price: 15.99,
    description: "Smoky BBQ base with beef, bacon, and sausage. A meat lover's dream.",
    off: "18% OFF",
  },
];

const PASTAS: Product[] = [
  {
    id: "pa1",
    name: "Creamy Carbonara",
    category: "Pastas",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80",
    price: 11.5,
    description: "Classic Italian pasta with a creamy egg-based sauce, crispy pancetta, and lots of Parmesan cheese.",
    off: "25% OFF",
  },
  {
    id: "pa2",
    name: "Spicy Arrabbiata",
    category: "Pastas",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80",
    price: 10.99,
    description: "Fiery tomato sauce with garlic, chili peppers, and fresh herbs. Perfect for those who like it hot.",
    off: "15% OFF",
  },
  {
    id: "pa3",
    name: "Pesto Basil",
    category: "Pastas",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&q=80",
    price: 12.0,
    description: "Fresh basil pesto with pine nuts, Parmesan, and olive oil. Light and aromatic.",
    off: "20% OFF",
  },
];

const BURGERS: Product[] = [
  {
    id: "b1",
    name: "Classic Cheeseburger",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    price: 9.99,
    description: "Juicy beef patty topped with melted cheddar cheese, lettuce, tomato, and our secret sauce in a brioche bun.",
    off: "12% OFF",
  },
  {
    id: "b2",
    name: "BBQ Chicken Burger",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    price: 10.5,
    description: "Grilled chicken breast smothered in smoky BBQ sauce with crunchy slaw and pickles.",
    off: "10% OFF",
  },
  {
    id: "b3",
    name: "Double Bacon Burger",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80",
    price: 11.99,
    description: "Two beef patties, crispy bacon, cheese, and our special sauce. A hearty classic.",
    off: "15% OFF",
  },
  {
    id: "b4",
    name: "Veggie Burger",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80",
    price: 8.99,
    description: "Plant-based patty with avocado, lettuce, tomato, and vegan mayo.",
    off: "8% OFF",
  },
];

const DRINKS: Product[] = [
  {
    id: "d1",
    name: "Coca Cola",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80",
    price: 2.5,
    description: "The classic refreshing soda served ice cold.",
    off: "5% OFF",
  },
  {
    id: "d2",
    name: "Orange Juice",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80",
    price: 3.5,
    description: "100% freshly squeezed orange juice.",
    off: "10% OFF",
  },
  {
    id: "d3",
    name: "Iced Lemonade",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    price: 3.0,
    description: "Fresh lemonade with a hint of mint. Chilled and refreshing.",
    off: "8% OFF",
  },
  {
    id: "d4",
    name: "Iced Tea",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1556679343-c7306c6916cf?w=400&q=80",
    price: 2.99,
    description: "Fresh-brewed iced tea with lemon. Sweet or unsweet.",
    off: "6% OFF",
  },
];

const ALL_PRODUCTS = [...PIZZAS, ...PASTAS, ...BURGERS, ...DRINKS];

// 15 mixed items for All Menu section (pizzas, pastas, burgers, drinks)
const ALL_MENU_ITEMS: Product[] = [
  ...PIZZAS,
  ...PASTAS,
  ...BURGERS,
  ...DRINKS,
].slice(0, 15);

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const ProductCard = ({ product, showOff = false }: { product: Product; showOff?: boolean }) => (
    <button
      type="button"
      onClick={() => handleProductClick(product)}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border-color bg-secondary-bg transition-all hover:border-yellow-500/50 hover:ring-2 hover:ring-yellow-500/30"
    >
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-110"
          sizes="(max-width: 640px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
        {showOff && product.off && (
          <span className="absolute left-2 top-2 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-lg">
            {product.off}
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-lg bg-black/70 px-2 py-1 text-sm font-bold text-white backdrop-blur-sm">
          ${product.price.toFixed(2)}
        </span>
      </div>
      <div className="p-3 text-left">
        <h3 className="truncate font-semibold text-foreground group-hover:text-yellow-500 transition-colors">
          {product.name}
        </h3>
        <span className="mt-1 inline-block rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
          {product.category}
        </span>
      </div>
    </button>
  );

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <OrderLoader text="Baking your experience..." />
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-6">
      {/* Hero section */}
      <HeroCarousel />

      <section id="menu" className="mb-14" aria-labelledby="menu-gallery">
        <h2 id="menu-gallery" className="mb-8 text-2xl font-bold text-foreground">
          Explore Our Menu
        </h2>
        <p className="mb-10 text-sm text-zinc-500">Click any item to see details</p>

        {/* Pizzas */}
        <div className="mb-12">
          <h3 className="mb-4 text-xl font-bold text-foreground">Pizzas</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PIZZAS.map((product) => (
              <ProductCard key={product.id} product={product} showOff />
            ))}
          </div>
        </div>

        {/* Pastas */}
        <div className="mb-12">
          <h3 className="mb-4 text-xl font-bold text-foreground">Pastas</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PASTAS.map((product) => (
              <ProductCard key={product.id} product={product} showOff />
            ))}
          </div>
        </div>

        {/* Burger */}
        <div className="mb-12">
          <h3 className="mb-4 text-xl font-bold text-foreground">Burger</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BURGERS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Drinks */}
        <div className="mb-12">
          <h3 className="mb-4 text-xl font-bold text-foreground">Drinks</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DRINKS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* All Menu - 15 mixed items with off and price */}
        <div className="mb-12">
          <h3 className="mb-4 text-xl font-bold text-foreground">All Menu</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {ALL_MENU_ITEMS.map((product) => (
              <ProductCard key={product.id} product={product} showOff />
            ))}
          </div>
        </div>
      </section>

      <FAQSection />

      <ProductDetailModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </div>
  );
}
