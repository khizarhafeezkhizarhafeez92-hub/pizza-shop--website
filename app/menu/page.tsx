import Image from "next/image";

const PIZZAS = [
  {
    id: 1,
    name: "Margherita",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    price: 12.99,
  },
  {
    id: 2,
    name: "Pepperoni Classic",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    price: 14.99,
  },
  {
    id: 3,
    name: "Veggie Supreme",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    price: 13.99,
  },
];

const PASTAS = [
  {
    id: 4,
    name: "Spaghetti Bolognese",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80",
    price: 11.99,
  },
  {
    id: 5,
    name: "Creamy Alfredo",
    image: "/Gemini_Generated_Image_b4y8r2b4y8r2b4y8.png",
    price: 12.49,
  },
  {
    id: 6,
    name: "Penne Arrabiata",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80",
    price: 10.99,
  },
];

const BURGERS = [
  {
    id: 7,
    name: "Classic Beef Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    price: 9.99,
  },
  {
    id: 8,
    name: "Cheese Burger",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
    price: 10.49,
  },
  {
    id: 9,
    name: "Gourmet BBQ Burger",
    image: "/Gemini_Generated_Image_b4y8r2b4y8r2b4y8.png",
    price: 11.99,
  },
];

const DRINKS = [
  {
    id: 10,
    name: "Fresh Lemonade",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80",
    price: 3.99,
  },
  {
    id: 11,
    name: "Iced Coffee",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80",
    price: 4.49,
  },
  {
    id: 12,
    name: "Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
    price: 5.99,
  },
];

function MenuCard({
  name,
  image,
  price,
}: {
  name: string;
  image: string;
  price: number;
}) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border-color bg-secondary-bg shadow-sm transition-all hover:shadow-md sm:w-[280px]">
      <div className="relative aspect-[4/3] overflow-hidden bg-background">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 280px"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        <p className="mt-1 text-xl font-bold text-orange-600">
          ${price.toFixed(2)}
        </p>
        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-orange-400 px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-orange-500"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="px-4 py-8 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold text-foreground">Our Menu</h1>
      <p className="mb-8 text-muted-foreground">All items with prices – order what you like</p>

      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900">Pizzas</h2>
        <div className="flex flex-wrap gap-6">
          {PIZZAS.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900">Pastas</h2>
        <div className="flex flex-wrap gap-6">
          {PASTAS.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900">Burgers</h2>
        <div className="flex flex-wrap gap-6">
          {BURGERS.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900">Drinks</h2>
        <div className="flex flex-wrap gap-6">
          {DRINKS.map((item) => (
            <MenuCard
              key={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      </section>
    </div>
  );
}





