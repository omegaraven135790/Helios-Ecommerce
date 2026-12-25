"use client";

import Image from "next/image";
import type { productCardData } from "@/server/queries/shop";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/dist/client/link";


type ProductCardProps = {
  product: productCardData;
};

// If prices are stored in sen (integers), divide by 100 before formatting
const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-MY", { style: "currency", currency: "MYR" }).format(value);

function ProductCard({ product }: ProductCardProps) {
  const { name, description, category, price, image, stock,slug} = product;
  const soldOut = stock <= 0;
  const lowStock = !soldOut && stock <= 5;

  return (
    // gap-0 / py-0 remove the Card's default spacing so the image can sit edge to edge
    <Card className="group h-full gap-0 overflow-hidden rounded-2xl border-2 border-text-color bg-surface-color py-0 text-text-color shadow-[5px_5px_0_0_var(--secondary-color)] transition duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--accent-color)] motion-reduce:transition-none max-w-[400px]">
      {/* Image area with badges */}
      <Link href={`/shop/${slug}`} className="relative block">
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-text-color bg-primary-color/30 justify-center align-center pt-3">
        {image ? (
          <Image
            src={image}
            alt={name}
            width={400}
            height={300}
            className={`object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none ${
              soldOut ? "opacity-60 grayscale" : ""
            }`}
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-text-color/60">No image</div>
        )}

        {/* If category is an object in your query, use {category.name} */}
        <span className="absolute left-3 top-3 rounded-full border-2 border-text-color bg-primary-color px-3 py-0.5 text-xs font-bold">
          {category}
        </span>

        {(soldOut || lowStock) && (
          <span
            className={`absolute right-3 top-3 rounded-full border-2 border-text-color px-3 py-0.5 text-xs font-bold ${
              soldOut ? "bg-text-color text-background-color" : "bg-secondary-color"
            }`}
          >
            {soldOut ? "Sold out" : `Only ${stock} left`}
          </span>
        )}
      </div>
      </Link>
      
      <Link href={`/shop/${slug}`} className="relative block">
      <CardHeader className="gap-2 px-5 pt-5">
        <CardTitle className="text-lg font-bold leading-snug">{name}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm leading-relaxed text-text-color/75">
          {description}
        </CardDescription>
      </CardHeader>
      </Link>

      {/* mt-auto pushes price and button to the bottom so cards in a row line up */}
       <Link href={`/shop/${slug}`} className="relative block">
      <CardContent className="mt-auto flex items-end justify-between gap-3 px-5 pt-4">
        <p className="font-header text-2xl">{formatPrice(price)}</p>
        <p
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            soldOut ? "text-text-color/60" : "text-green-800"
          }`}
        >
          <span
            aria-hidden
            className={`size-2 rounded-full ${soldOut ? "bg-text-color/40" : "bg-green-600"}`}
          />
          {soldOut ? "Out of stock" : "In stock"}
        </p>
      </CardContent>
      </Link>

      <CardFooter className="px-5 pb-5 pt-4">
        {/* TODO: becomes a small "use client" AddToCartButton that receives the product id */}
        <button
          type="button"
          disabled={soldOut}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0"
        >
          {soldOut ? "Unavailable" : "Add to cart"}
        </button>
      </CardFooter>
    </Card>
  );
}

export default ProductCard;