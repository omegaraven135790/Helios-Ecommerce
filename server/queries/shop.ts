import "server-only";
import { db } from "../db/db";
import type {Prisma} from "@/lib/generated/prisma/client";
import {cacheLife, cacheTag} from 'next/cache'

const productCardFields = {
    id: true,
    name: true,
    description: true,
    category: true,
    price: true,
    image: true,
    stock: true,

} satisfies Prisma.productSelect;

export type productCardData = Prisma.productGetPayload<{ select: typeof productCardFields }>;

export async function getProducts(category?: string , page?: number): Promise<productCardData[]>
{
    "use cache"
    cacheTag("products");
    cacheLife("hours"); // 1 hour
    if (category && !["laptops", "desktops", "smartphones", "watches", "other", "tablets"].includes(category)) {
        throw new Error(`Invalid category: ${category}`);
    }
    if(category === "other") category = "mobile-accessories";
    return db.product.findMany({
        where: category ? { category: { contains: category } } : undefined,
        select: productCardFields,
        skip:page && page > 1 ? (page - 1) * 12 : 0,
        take: 12,
    });
}