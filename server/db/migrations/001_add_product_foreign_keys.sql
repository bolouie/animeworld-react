-- D1: app.py declared these foreign keys, but the database never enforced them.
-- Applied to the local database on Dec 20, 2026.

ALTER TABLE "Reviews"
  ADD CONSTRAINT "Reviews_productId_fkey"
  FOREIGN KEY ("productId") REFERENCES "Products" (id);

ALTER TABLE "Order"
  ADD CONSTRAINT "Order_productOrdered_fkey"
  FOREIGN KEY ("productOrdered") REFERENCES "Products" (id);