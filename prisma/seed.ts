import "dotenv/config";
import { createHash } from "node:crypto";
import { db } from "../server/db/db";

type DummyJsonProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  stock: number;
};

type DummyJsonResponse = {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
};

const searchTerms = ["phone", "desktop", "smartwatch", "headphones", "speakers"];
const categorySlugs = [
  "laptops",
  "smartphones",
  "tablets",
];
const pageSize = 30;
const dummyJsonNamespace = Buffer.from(
  "6ba7b8119dad11d180b400c04fd430c8",
  "hex",
);

function getSeedId(productId: number): string {
  const hash = createHash("sha1")
    .update(Buffer.concat([dummyJsonNamespace, Buffer.from(`product:${productId}`)]))
    .digest();

  hash[6] = (hash[6] & 0x0f) | 0x50;
  hash[8] = (hash[8] & 0x3f) | 0x80;

  const hex = hash.subarray(0, 16).toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function getProductSlug(title: string, productId: number): string {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `${base || "product"}-${productId}`;
}

async function fetchProducts(
  query: string,
  type: "search" | "category",
): Promise<DummyJsonProduct[]> {
  const products: DummyJsonProduct[] = [];
  let skip = 0;
  let total = 0;

  do {
    const url =
      type === "category"
        ? new URL(
            `https://dummyjson.com/products/category/${encodeURIComponent(query)}`,
          )
        : new URL("https://dummyjson.com/products/search");
    if (type === "search") {
      url.searchParams.set("q", query);
    }
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("skip", String(skip));

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `DummyJSON ${type} for "${query}" failed: ${response.status} ${response.statusText}`,
      );
    }

    const result = (await response.json()) as DummyJsonResponse;
    if (!Array.isArray(result.products) || typeof result.total !== "number") {
      throw new Error(`DummyJSON returned an invalid response for "${query}".`);
    }

    products.push(...result.products);
    total = result.total;
    skip += result.limit || result.products.length;

    if (result.products.length === 0) {
      break;
    }
  } while (skip < total);

  return products;
}

async function seed() {
  const results = await Promise.all([
    ...searchTerms.map((term) => fetchProducts(term, "search")),
    ...categorySlugs.map((slug) => fetchProducts(slug, "category")),
  ]);

  
  const products = new Map<number, DummyJsonProduct>();

  for (const product of results.flat()) {
    products.set(product.id, product);
  }

  for (const product of products.values()) {
    const id = getSeedId(product.id);
    await db.product.upsert({
      where: { id },
      create: {
        id,
        slug: getProductSlug(product.title, product.id),
        name: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        image: product.thumbnail,
        stock: product.stock,
      },
      update: {
        name: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        image: product.thumbnail,
        stock: product.stock,
      },
    });
  }

  console.log(`Seeded ${products.size} products from DummyJSON.`);
}

seed()
  .catch((error: unknown) => {
    console.error("Product seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });

// fetch('https://dummyjson.com/products/categories')
// .then(res => res.json())
// .then(console.log);