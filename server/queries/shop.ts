import "server-only";
import { db } from "../db/db";
import type { Prisma } from "@/lib/generated/prisma/client";
import { cacheLife, cacheTag } from "next/cache";

export const PAGE_SIZE = 12;

const VALID_CATEGORIES = ["laptops", "desktops", "smartphones", "watches", "other", "tablets"];

const productCardFields = {
  id: true,
  name: true,
  description: true,
  category: true,
  price: true,
  image: true,
  stock: true,
  slug: true,
} satisfies Prisma.productSelect;

export type productCardData = Prisma.productGetPayload<{ select: typeof productCardFields }>;

// One place for the filter, so the product list and the page count always agree
function buildWhere(category?: string): Prisma.productWhereInput | undefined {
  if (!category) return undefined;
  if (!VALID_CATEGORIES.includes(category)) {
    throw new Error(`Invalid category: ${category}`);
  }
  const slug = category === "other" ? "mobile-accessories" : category;
  return { category: { contains: slug } };
}

export async function getProducts(category?: string, page = 1): Promise<productCardData[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours"); // about 1 hour

  return db.product.findMany({
    where: buildWhere(category),
    select: productCardFields,
    orderBy: [{ name: "asc" }, { id: "asc" }], // stable order, so pages never repeat or skip rows
    skip: (Math.max(1, page) - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  });
}

export async function GetProductBySlug(slug: string): Promise<productCardData | null> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  return db.product.findUnique({
    where: { slug },
    select: productCardFields,
  });
}

// Cached separately so the pagination component can call it without sharing variables
export async function getTotalPages(category?: string): Promise<number> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  const total = await db.product.count({ where: buildWhere(category) });
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}