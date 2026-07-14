const defaultItems = [
  "Restaurants",
  "Realtors",
  "Hotels",
  "Cafés",
  "Gyms",
  "Barbershops",
  "Hair Salons",
  "Clothing Brands",
  "Event Promoters",
  "Car Dealerships",
  "Airbnbs",
  "Construction",
];

const DOT_COLORS = ["bg-dot-red", "bg-dot-amber", "bg-dot-teal", "bg-dot-purple"];

const Marquee = ({ items = defaultItems }: { items?: string[] }) => {
  const loop = [...items, ...items];
  return (
    <div className="ticker-mask overflow-hidden border-y border-border py-5" aria-hidden="true">
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap">
        {loop.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-sans text-sm font-light uppercase tracking-[0.3em] text-muted-foreground"
          >
            {t}
            <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLORS[i % DOT_COLORS.length]}`} />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
