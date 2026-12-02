ALTER TABLE "comments"
ALTER COLUMN "ticketId" DROP DEFAULT;
--> statement-breakpoint

ALTER TABLE "tickets"
ALTER COLUMN "userId" DROP DEFAULT;
--> statement-breakpoint

ALTER TABLE "tickets"
ALTER COLUMN "categoryId" DROP DEFAULT;
--> statement-breakpoint

DROP SEQUENCE IF EXISTS "comments_ticketId_seq";
--> statement-breakpoint

DROP SEQUENCE IF EXISTS "tickets_userId_seq";
--> statement-breakpoint

DROP SEQUENCE IF EXISTS "tickets_categoryId_seq";