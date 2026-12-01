ALTER TABLE "articles" ADD COLUMN "categories" text[] DEFAULT '{}'::text[] NOT NULL;--> statement-breakpoint
-- The articles that existed when categories arrived (Dec 1, 2026), tagged as agreed with the user. Publishing needs a category from now on.
UPDATE "articles" SET "categories" = '{leczenie,prawo}' WHERE "slug" = 'odwyk-na-nfz' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{dla-bliskich}' WHERE "slug" = 'jak-przekonac-osobe-uzalezniona-do-leczenia' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{dla-bliskich}' WHERE "slug" = 'jak-pomoc-osobie-uzaleznionej' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{alkohol,leczenie}' WHERE "slug" = 'wszywka-alkoholowa-esperal' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{leczenie}' WHERE "slug" = 'ile-kosztuje-odwyk' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{alkohol,dla-bliskich,prawo}' WHERE "slug" = 'przymusowe-leczenie-alkoholika' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{leczenie,prawo}' WHERE "slug" = 'zwolnienie-lekarskie-na-odwyk' AND "categories" = '{}';--> statement-breakpoint
UPDATE "articles" SET "categories" = '{po-leczeniu}' WHERE "slug" = 'co-po-wyjsciu-z-osrodka' AND "categories" = '{}';
