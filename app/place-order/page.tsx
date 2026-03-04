"use client";

import { useState, useRef, useEffect } from "react";
import DatePicker from "../components/ui/DatePicker";

const CATEGORIES = ["Pizzas", "Pastas", "Burger", "Cold Drinks"] as const;
type Category = (typeof CATEGORIES)[number];

const PIZZA_ITEMS = [
  { id: "p1", name: "Margherita", price: 12.99 },
  { id: "p2", name: "Pepperoni", price: 14.5 },
  { id: "p3", name: "BBQ Chicken", price: 15.99 },
  { id: "p4", name: "Veggie Supreme", price: 13.99 },
];

const PIZZA_SIZES = ["Small", "Medium", "Large"] as const;
type PizzaSize = (typeof PIZZA_SIZES)[number];

const PIZZA_FLAVOURS = ["Classic", "Thin Crust", "Thick Crust", "Stuffed Crust"];
const PIZZA_TOPPINGS = ["Extra Cheese", "Mushrooms", "Olives", "Jalapeños", "Onions", "Bell Peppers"];

const PASTA_ITEMS = [
  { id: "pa1", name: "Carbonara", price: 11.5 },
  { id: "pa2", name: "Arrabbiata", price: 10.99 },
  { id: "pa3", name: "Alfredo", price: 12.5 },
  { id: "pa4", name: "Bolognese", price: 11.99 },
];

const PASTA_FLAVOURS = ["Creamy", "Spicy", "Mild", "Garlic"];
const PASTA_TOPPINGS = ["Parmesan", "Basil", "Chili Flakes", "Olive Oil", "Grilled Chicken"];

const BURGER_ITEMS = [
  { id: "b1", name: "Classic Cheeseburger", price: 9.99 },
  { id: "b2", name: "BBQ Chicken Burger", price: 10.5 },
  { id: "b3", name: "Veggie Burger", price: 8.99 },
];

const DRINK_ITEMS = [
  { id: "d1", name: "Coca Cola", price: 2.5 },
  { id: "d2", name: "Orange Juice", price: 3.5 },
  { id: "d3", name: "Lemonade", price: 3.0 },
  { id: "d4", name: "Iced Tea", price: 2.99 },
];

export default function PlaceOrderPage() {
  const [isFutureOrder, setIsFutureOrder] = useState(false);
  const [futureDate, setFutureDate] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [selectedItemId, setSelectedItemId] = useState("");
  const [pizzaSize, setPizzaSize] = useState<PizzaSize>("Medium");
  const [pizzaFlavour, setPizzaFlavour] = useState("");
  const [pizzaToppings, setPizzaToppings] = useState<string[]>([]);
  const [pastaFlavour, setPastaFlavour] = useState("");
  const [pastaToppings, setPastaToppings] = useState<string[]>([]);
  const [deliveryInstant, setDeliveryInstant] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const getItems = () => {
    switch (category) {
      case "Pizzas":
        return PIZZA_ITEMS;
      case "Pastas":
        return PASTA_ITEMS;
      case "Burger":
        return BURGER_ITEMS;
      case "Cold Drinks":
        return DRINK_ITEMS;
      default:
        return [];
    }
  };

  const items = getItems();

  const toggleTopping = (top: string, list: string[], setList: (s: string[]) => void) => {
    if (list.includes(top)) setList(list.filter((t) => t !== top));
    else setList([...list, top]);
  };

  const scrollSlider = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const scroll = sliderRef.current;
    scroll.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  useEffect(() => {
    setSelectedItemId("");
    setPizzaSize("Medium");
    setPizzaFlavour("");
    setPizzaToppings([]);
    setPastaFlavour("");
    setPastaToppings([]);
  }, [category]);

  const minFutureDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  return (
    <div className="p-6 md:p-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold text-foreground">Place Order</h1>

        {/* Future order toggle + date picker */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setIsFutureOrder(!isFutureOrder)}
            className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-all ${isFutureOrder
              ? "border-yellow-500 bg-yellow-500 text-black"
              : "border-border-color bg-secondary-bg text-muted-foreground hover:border-yellow-500/50 hover:text-foreground"
              }`}
          >
            Order for later
          </button>
          {isFutureOrder && (
            <div className="min-w-[200px]">
              <DatePicker
                label="Schedule date"
                value={futureDate}
                onChange={setFutureDate}
                min={minFutureDate()}
                id="future-order-date"
              />
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-6 rounded-2xl border border-border-color bg-secondary-bg p-6"
        >
          {/* Address */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground" htmlFor="address">
              Address
            </label>
            <input
              type="text"
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. 123 Main St, City"
              className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-colors"
              required
            />
          </div>

          {/* Category dropdown */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground" htmlFor="category">
              Item selection
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category | "")}
              className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-foreground focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20"
              required
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Item slider */}
          {category && (
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">Choose item</p>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => scrollSlider("left")}
                  className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-secondary-bg p-2 text-foreground shadow-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors"
                  aria-label="Scroll left"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div
                  ref={sliderRef}
                  className="flex gap-3 overflow-x-auto scroll-smooth py-2 scrollbar-thin"
                  style={{ scrollbarWidth: "thin" }}
                >
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItemId(item.id)}
                      className={`flex shrink-0 flex-col items-center rounded-xl border-2 px-4 py-3 transition-all ${selectedItemId === item.id
                        ? "border-yellow-500 bg-yellow-500/10 text-yellow-500"
                        : "border-border-color bg-background text-foreground hover:border-yellow-500/50"
                        }`}
                    >
                      <span className="font-bold">{item.name}</span>
                      <span className="text-sm text-muted-foreground">${item.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => scrollSlider("right")}
                  className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-secondary-bg p-2 text-foreground shadow-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-40 transition-colors"
                  aria-label="Scroll right"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Pizzas: size progress bar + flavour + toppings */}
          {category === "Pizzas" && (
            <>
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Pizza size</p>
                <div className="space-y-3">
                  <div className="relative h-4 rounded-full overflow-hidden bg-zinc-700">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-yellow-500 transition-all duration-300"
                      style={{ width: `${((PIZZA_SIZES.indexOf(pizzaSize) + 1) / PIZZA_SIZES.length) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex">
                      {PIZZA_SIZES.map((size, index) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setPizzaSize(size)}
                          className="flex-1 z-10"
                          title={size}
                          aria-pressed={pizzaSize === size}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-foreground">
                    <button
                      type="button"
                      onClick={() => setPizzaSize("Small")}
                      className={pizzaSize === "Small" ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"}
                    >
                      Small
                    </button>
                    <button
                      type="button"
                      onClick={() => setPizzaSize("Medium")}
                      className={pizzaSize === "Medium" ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"}
                    >
                      Medium
                    </button>
                    <button
                      type="button"
                      onClick={() => setPizzaSize("Large")}
                      className={pizzaSize === "Large" ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"}
                    >
                      Large
                    </button>
                  </div>
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Flavour</p>
                <div className="flex flex-wrap gap-3">
                  {PIZZA_FLAVOURS.map((f) => (
                    <label key={f} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="pizza-flavour"
                        value={f}
                        checked={pizzaFlavour === f}
                        onChange={() => setPizzaFlavour(f)}
                        className="h-4 w-4 border-border-color text-yellow-500 focus:ring-yellow-500"
                      />
                      <span className="text-sm text-foreground">{f}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Toppings</p>
                <div className="flex flex-wrap gap-3">
                  {PIZZA_TOPPINGS.map((t) => (
                    <label key={t} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={pizzaToppings.includes(t)}
                        onChange={() => toggleTopping(t, pizzaToppings, setPizzaToppings)}
                        className="h-4 w-4 rounded border-border-color text-yellow-500 focus:ring-yellow-500"
                      />
                      <span className="text-sm text-foreground">{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Pastas: flavour (radio) + toppings (checkbox) */}
          {category === "Pastas" && (
            <>
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Flavour</p>
                <div className="flex flex-wrap gap-3">
                  {PASTA_FLAVOURS.map((f) => (
                    <label key={f} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="pasta-flavour"
                        value={f}
                        checked={pastaFlavour === f}
                        onChange={() => setPastaFlavour(f)}
                        className="h-4 w-4 border-border-color text-yellow-500 focus:ring-yellow-500"
                      />
                      <span className="text-sm text-foreground">{f}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Toppings</p>
                <div className="flex flex-wrap gap-3">
                  {PASTA_TOPPINGS.map((t) => (
                    <label key={t} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={pastaToppings.includes(t)}
                        onChange={() => toggleTopping(t, pastaToppings, setPastaToppings)}
                        className="h-4 w-4 rounded border-border-color text-yellow-500 focus:ring-yellow-500"
                      />
                      <span className="text-sm text-foreground">{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Delivery option: toggle */}
          <div>
            <p className="mb-2 text-sm font-medium text-muted-foreground">Delivery option</p>
            <div className="flex items-center gap-4">
              <span className={`text-sm ${!deliveryInstant ? "font-bold text-yellow-500" : "text-muted-foreground"}`}>
                Regular delivery
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={deliveryInstant}
                onClick={() => setDeliveryInstant(!deliveryInstant)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${deliveryInstant ? "bg-yellow-500" : "bg-zinc-300 dark:bg-zinc-700"
                  }`}
              >
                <span
                  className={`absolute top-1 rounded-full bg-white shadow transition-transform ${deliveryInstant ? "left-7 h-5 w-5" : "left-1 h-5 w-5"
                    }`}
                  style={{ width: "20px" }}
                />
              </button>
              <span className={`text-sm ${deliveryInstant ? "font-bold text-yellow-500" : "text-muted-foreground"}`}>
                Instant delivery
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-yellow-500 py-4 font-bold text-black transition-all hover:bg-yellow-400 active:scale-[0.98]"
          >
            {isFutureOrder ? "Schedule order" : "Place order"}
          </button>
        </form>
      </div>
    </div>
  );
}
