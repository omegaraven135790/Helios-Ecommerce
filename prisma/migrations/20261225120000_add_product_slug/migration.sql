-- Replace the generated migration.sql with this file's contents.
-- Table is "product" because your Prisma model is named `product` (adjust if you use @@map).

-- 1. Add the column as nullable so existing rows are allowed
ALTER TABLE "product" ADD COLUMN "slug" TEXT;

-- 2. Backfill: lowercase the name, turn runs of non-alphanumerics into one hyphen,
--    trim hyphens from the ends; fall back to the id if nothing is left
UPDATE "product"
SET "slug" = COALESCE(
  NULLIF(trim(both '-' from regexp_replace(lower("name"), '[^a-z0-9]+', '-', 'g')), ''),
  "id"::text
);

-- 3. Make duplicates unique: the first keeps its slug, later ones get -2, -3, ...
UPDATE "product" p
SET "slug" = p."slug" || '-' || d.rn
FROM (
  SELECT "id", row_number() OVER (PARTITION BY "slug" ORDER BY "id") AS rn
  FROM "product"
) d
WHERE p."id" = d."id" AND d.rn > 1;

-- 4. Lock it down: required and unique from now on
ALTER TABLE "product" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "product_slug_key" ON "product"("slug");