import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/ui/navbar";
import ProductCard from "@/components/ui/shop-pages/product-card";
import { getProducts } from "@/server/queries/shop";

export const metadata: Metadata = {
  title: "Shop | Heloistore",
};

// Slugs must match the category slugs stored in your database
const categories = [
  { slug: "laptops", label: "Laptops" },
  { slug: "desktops", label: "Desktops" },
  { slug: "smartphones", label: "smartphones" },
  { slug: "tablets", label: "tablets" },
  { slug: "other", label: "Other" },
];

type ShopProps = {
  searchParams: Promise<{ category?: string , page?: number }>;
};

// Static shell: renders instantly, the products stream in below
export default function Shop({ searchParams }: ShopProps) {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<p className="pt-30 text-center">Loading products…</p>}>
        <ShopContent searchParams={searchParams} />
      </Suspense>
      <div className="pagination flex justify-center mt-10 gap-4">
          <Suspense fallback={<p className="pt-30 text-center">Loading pages...</p>}>
            <Pagination searchParams={searchParams} />
          </Suspense>
      </div>
      
    </main>
  );
}

// Reads the URL and queries the database, so it must live inside <Suspense>
async function ShopContent({ searchParams }: ShopProps) {
  const { category: raw ,page } = await searchParams;
  const curpage = page && page > 0 ? page : 1;

  // The URL is user input: only accept slugs we know about
  const category = categories.some((c) => c.slug === raw) ? raw : undefined;
  // <Suspense fallback={<p className="pt-30 text-center">Loading products…</p>}>
  const products = await getProducts(category,curpage);
  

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
        {/* add pagination */}
        
    </>
  );
}

async function Pagination({searchParams}:ShopProps) {
  const { category, page } = await searchParams;
  // Ensure page is a valid number
  let curpage = page && page > 0 ? page : 1;

  return (
    <>
    <Link href={`/shop?category=${category ?? ""}&page=${curpage ? curpage - 1 : 1}`}
      className={`px-4 py-2 rounded-md ${page && page > 1 ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
      aria-disabled={page && page > 1 ? undefined : true}
    >
      Previous
    </Link>

    <Link href={`/shop?category=${category ?? ""}&page=${curpage ? curpage + 1 : 2}`}
      className={`px-4 py-2 rounded-md ${page ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
      aria-disabled={page ? undefined : true}
    >
      Next
    </Link>
    </>
  )
}


