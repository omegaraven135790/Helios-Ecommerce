import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/ui/navbar";
import ProductCard from "@/components/ui/shop-pages/product-card";
import { getProducts, getTotalPages } from "@/server/queries/shop";

export const metadata: Metadata = {
  title: "Shop | Heloistore",
};

// Slugs must match the category slugs stored in your database
const categories = [
  { slug: "laptops", label: "Laptops" },
  { slug: "desktops", label: "Desktops" },
  { slug: "smartphones", label: "Smartphones" },
  { slug: "tablets", label: "Tablets" },
  { slug: "other", label: "Other" },
];

// URL parameters are always strings, never numbers
type ShopProps = {
  searchParams: Promise<{ category?: string; page?: string }>;
};

/* ---------- helpers ---------- */

// The URL is user input: only accept slugs we know about
function parseCategory(raw?: string) {
  return categories.some((c) => c.slug === raw) ? raw : undefined;
}

// No page argument, junk, zero or negative all become page 1
function parsePage(raw?: string) {
  const n = Number.parseInt(raw ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function pageHref(page: number, category?: string) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}

// Which five page numbers to show:
//  - few pages: show them all
//  - room to slide: current page, the next three, then the last page
//  - near the end: the numbers stop changing (last five pages) and the current one is underlined
function getPageWindow(current: number, total: number): number[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= total - 4) return [current, current + 1, current + 2, current + 3, total];
  return [total - 4, total - 3, total - 2, total - 1, total];
}

/* ---------- page ---------- */

// Static shell: renders instantly, the products stream in below
export default function Shop({ searchParams }: ShopProps) {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<p className="pt-30 text-center">Loading products…</p>}>
        <ShopContent searchParams={searchParams} />
      </Suspense>
      <div className="pagination mt-10 flex flex-wrap items-center justify-center gap-2 px-6 pb-10">
        <Suspense fallback={<div className="h-10" />}>
          <Pagination searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

// Reads the URL and queries the database, so it must live inside <Suspense>
async function ShopContent({ searchParams }: ShopProps) {
  const { category: rawCategory, page: rawPage } = await searchParams;
  const category = parseCategory(rawCategory);
  const page = parsePage(rawPage);

  // Both are cached, so asking for them here and in <Pagination> costs nothing extra
  const [products, totalPages] = await Promise.all([
    getProducts(category, page),
    getTotalPages(category),
  ]);

  // ?page=999 on a 5-page category: send them to the last page
  if (page > totalPages) redirect(pageHref(totalPages, category));

  return (
    <>
      <nav
        aria-label="Product categories"
        className="search-bar-container flex flex-wrap items-center justify-center gap-5 pt-30"
      >
        <Link
          href="/shop"
          aria-current={!category ? "page" : undefined}
          className={!category ? "font-bold underline" : "hover:underline"}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/shop?category=${c.slug}`}
            aria-current={category === c.slug ? "page" : undefined}
            className={category === c.slug ? "font-bold underline" : "hover:underline"}
          >
            {c.label}
          </Link>
        ))}
      </nav>

      {products.length === 0 ? (
        <p className="mt-10 text-center">No products found in this category.</p>
      ) : (
        <div className="product-grid mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

const pill =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-full border-2 border-text-color px-4 text-sm font-bold transition-colors";
const idle = "bg-background-color text-text-color hover:bg-primary-color";
const currentStyle = "bg-text-color text-background-color underline underline-offset-4";
const disabledStyle = "bg-background-color text-text-color opacity-40";

async function Pagination({ searchParams }: ShopProps) {
  const { category: rawCategory, page: rawPage } = await searchParams;
  const category = parseCategory(rawCategory);
  const totalPages = await getTotalPages(category);
  const current = Math.min(parsePage(rawPage), totalPages); // stays between 1 and totalPages

  if (totalPages <= 1) return null;

  const pages = getPageWindow(current, totalPages);
  // Small "…" when the last page is not directly after the fourth number
  const hasGap = pages.length === 5 && pages[4] - pages[3] > 1;

  return (
    <>
      {current > 1 ? (
        <Link href={pageHref(current - 1, category)} rel="prev" className={`${pill} ${idle}`}>
          ← Previous
        </Link>
      ) : (
        <span aria-disabled="true" className={`${pill} ${disabledStyle}`}>
          ← Previous
        </span>
      )}

      <nav aria-label="Pagination" className="flex items-center gap-2">
        {pages.map((p, i) => (
          <span key={p} className="flex items-center gap-2">
            {hasGap && i === 4 && <span aria-hidden className="text-text-color/60">…</span>}
            <Link
              href={pageHref(p, category)}
              aria-current={p === current ? "page" : undefined}
              aria-label={`Page ${p}`}
              className={`${pill} ${p === current ? currentStyle : idle}`}
            >
              {p}
            </Link>
          </span>
        ))}
      </nav>

      {current < totalPages ? (
        <Link href={pageHref(current + 1, category)} rel="next" className={`${pill} ${idle}`}>
          Next →
        </Link>
      ) : (
        <span aria-disabled="true" className={`${pill} ${disabledStyle}`}>
          Next →
        </span>
      )}
    </>
  );
}