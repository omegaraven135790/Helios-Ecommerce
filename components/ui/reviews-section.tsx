import { Star } from "lucide-react";

type Tone = "cream" | "yellow" | "orange";
type Review = { name: string; location: string; product: string; rating: 4 | 5; text: string; tone: Tone };

// Mock testimonials for the demo: replace with database reviews later
const reviews: Review[] = [
  { name: "Aisha Rahman", location: "Kuala Lumpur", product: "Laptop", rating: 5, tone: "cream",
    text: "I configured 32 GB of RAM and a bigger SSD in one chat with their team. It arrived in three days and handles my video editing without a hiccup." },
  { name: "Daniel Tan", location: "Penang", product: "Custom PC", rating: 5, tone: "yellow",
    text: "I wanted a quiet gaming PC on a budget. They talked me out of a flashy GPU and into a better cooler and case. Best advice I got, and it runs cool and silent." },
  { name: "Priya Nair", location: "Johor Bahru", product: "Smart watch", rating: 4, tone: "orange",
    text: "Battery lasts almost a week and the strap is comfortable. Setup instructions could be clearer, but support replied within the hour." },
  { name: "Farid Hamzah", location: "Seremban", product: "Phone", rating: 5, tone: "cream",
    text: "Ordered on Monday, delivered Wednesday, already updated and ready to use. Simple." },
  { name: "Mei Ling Chong", location: "Ipoh", product: "Desktop", rating: 5, tone: "yellow",
    text: "My last desktop lasted eight years, so durability matters to me. The team walked me through the parts and the warranty before I paid. That honesty is why I bought here." },
  { name: "Jason Lim", location: "Melaka", product: "Laptop", rating: 4, tone: "cream",
    text: "The first unit had a faulty key, but the return was painless and the replacement arrived in two days." },
];

const tones: Record<Tone, string> = {
  cream: "bg-background-color",
  yellow: "bg-primary-color",
  orange: "bg-secondary-color",
};

const average = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={`size-4 ${i < rating ? "fill-current" : "opacity-25"}`} />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section w-full bg-text-color px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary-color">Customer reviews</p>
            <h2 className="mt-2 font-header text-4xl text-background-color md:text-5xl">Real setups. Honest feedback.</h2>
          </div>
          <div className="flex items-center gap-4 text-primary-color">
            <span className="font-header text-6xl leading-none">{average}</span>
            <div>
              <Stars rating={5} />
              <p className="mt-1 text-sm text-background-color/80">Average across our sample reviews</p>
            </div>
          </div>
        </div>

        {/* CSS columns give a compact masonry layout with no gaps between cards */}
        <div className="mt-10 columns-1 gap-5 md:columns-2 lg:columns-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className={`mb-5 break-inside-avoid rounded-2xl border-2 border-text-color p-6 text-text-color shadow-[5px_5px_0_0_var(--accent-color)] ${tones[r.tone]}`}
            >
              <div className="flex items-center justify-between gap-3">
                <Stars rating={r.rating} />
                <span className="rounded-full border border-text-color/40 px-3 py-0.5 text-xs font-semibold">{r.product}</span>
              </div>
              <blockquote className="mt-4 text-base leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-text-color text-sm font-bold text-background-color">
                  {r.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span className="leading-tight">
                  <span className="block font-bold">{r.name}</span>
                  <span className="text-xs opacity-75">{r.location}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-background-color/60">Sample reviews for demonstration purposes.</p>
      </div>
    </section>
  );
}