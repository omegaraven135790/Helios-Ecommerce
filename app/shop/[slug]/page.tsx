import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { GetProductBySlug } from "@/server/queries/shop";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

// If prices are stored in sen (integers), divide by 100 before formatting
const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-MY", { style: "currency", currency: "MYR" }).format(value);

const perks = [
  { icon: RotateCcw, label: "30-day returns" },
  { icon: Truck, label: "Tracked delivery" },
  { icon: ShieldCheck, label: "Warranty & support" },
];

// Static shell: the navbar appears instantly, the product streams in
export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="pb-16">
      <Navbar />
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}

// Reads the slug from the URL and queries the database, so it sits inside <Suspense>
async function ProductDetails({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await GetProductBySlug(slug);

  // A missing product is a 404, not a server error
  if (!product) notFound();

  const { name, description, category, price, image, stock } = product;
  const soldOut = stock <= 0;
  const lowStock = !soldOut && stock <= 5;

  return (
    <div className="mx-auto max-w-6xl px-6 pt-30">
      <Link href="/shop" className="inline-flex items-center gap-1 text-sm font-semibold text-text-color hover:underline">
        ← Back to shop
      </Link>

      <div className="mt-6 grid items-start gap-10 md:grid-cols-2 lg:gap-14">
        {/* Left: image, with the extras underneath it */}
        <div className="space-y-6 md:sticky md:top-28">
          <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-text-color bg-primary-color/30 shadow-[6px_6px_0_0_var(--secondary-color)]">
            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                sizes="(min-width: 500px) 50vw, 100vw"
                className={`object-cover ${soldOut ? "opacity-60 grayscale" : ""}`}
              />
            ) : (
              <div className="grid h-full place-items-center text-sm text-text-color/60">No image</div>
            )}
            {soldOut && (
              <span className="absolute right-4 top-4 rounded-full border-2 border-text-color bg-text-color px-3 py-1 text-xs font-bold text-background-color">
                Sold out
              </span>
            )}
          </div>

          <ul className="grid grid-cols-3 gap-3">
            {perks.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl border-2 border-text-color bg-surface-color px-2 py-3 text-center text-xs font-semibold text-text-color"
              >
                <Icon aria-hidden className="size-5" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: product information */}
        <div>
            <Card className="gap-5 rounded-2xl border-2 border-text-color bg-surface-color py-6 text-text-color shadow-[6px_6px_0_0_var(--accent-color)]">
          <CardHeader className="gap-3">
            <span className="justify-self-start rounded-full border-2 border-text-color bg-primary-color px-3 py-0.5 text-xs font-bold">
              {category}
            </span>
            <h1 className="font-header text-3xl leading-tight md:text-4xl">{name}</h1>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="font-header text-4xl">{formatPrice(price)}</p>
              <p
                className={`flex items-center gap-2 text-sm font-semibold ${
                  soldOut ? "text-text-color/60" : lowStock ? "text-text-color" : "text-green-800"
                }`}
              >
                <span
                  aria-hidden
                  className={`size-2.5 rounded-full ${
                    soldOut ? "bg-text-color/40" : lowStock ? "bg-secondary-color" : "bg-green-600"
                  }`}
                />
                {soldOut ? "Out of stock" : lowStock ? `Only ${stock} left` : "In stock"}
              </p>
            </div>

            <hr className="border-text-color/20" />

            <p className="leading-relaxed text-text-color/80">{description}</p>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3">
            {/* TODO: both become small client components / server actions later */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={soldOut}
                className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0"
              >
                Buy now
              </button>
              <button
                type="button"
                disabled={soldOut}
                className="btn-secondary flex-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0"
              >
                Add to cart
              </button>
            </div>
            <p className="text-center text-xs text-text-color/60">Secure checkout. Payments run in Stripe test mode.</p>
          </CardFooter>
        </Card>


        <div className = "reviewsSection mt-10 auto max-w-6xl rounded-2xl border-2 border-text-color bg-surface-color px-6 py-10 shadow-[6px_6px_0_0_var(--accent-color)]">
            <h2 className="font-header text-2xl font-bold leading-tight underline mb-10">Reviews</h2>
            <div className = "flex min-w-full flex-wrap gap-4">
                <div className = "reviewCard flex min-w-[200px] flex-col gap-3 rounded-2xl border-2 border-text-color bg-background-color px-6 py-4 shadow-[4px_4px_0_0_var(--secondary-color)]">
                    <div className = "flex items-center gap-3">
                        <div className = "h-10 w-10 rounded-full bg-text-color/20"></div>
                        <p className = "text-text-color/80">"Great product! Highly recommend."</p>
                    </div>
                    <p className = "mt-2 text-sm font-semibold text-text-color">- John Doe</p>
                </div>
                <div className = "reviewCard flex min-w-[300px] flex-col gap-3 rounded-2xl border-2 border-text-color bg-background-color px-6 py-4 shadow-[4px_4px_0_0_var(--secondary-color)]">
                    <div className = "flex items-center gap-3">
                        <div className = "h-10 w-10 rounded-full bg-text-color/20"></div>
                        <p className = "text-text-color/80">"Great product! Highly recommend."</p>
                    </div>
                    <p className = "mt-2 text-sm font-semibold text-text-color">- John Doe</p>
                </div>
            </div>
        </div>
        </div>
        
      </div>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div aria-hidden className="mx-auto mt-10 grid max-w-6xl gap-10 px-6 pt-30 md:grid-cols-2">
      <div className="aspect-square animate-pulse rounded-2xl bg-text-color/10" />
      <div className="h-96 animate-pulse rounded-2xl bg-text-color/10" />
    </div>
  );
}