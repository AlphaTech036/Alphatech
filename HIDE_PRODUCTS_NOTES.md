# Hide / Show products

1. Add the field from PRISMA_SCHEMA_ADD_HIDDEN.md to the Product model, then run:
   npx prisma migrate dev --name add_product_hidden
2. Copy the files in this zip into your project (overwrite matching paths).
3. Make two small edits in files that are NOT in this zip (I haven't seen them):

   a) Product detail page  (app/product/[slug]/page.tsx)
      After the product is loaded, change the not-found check to:
        if (!product || product.isHidden) notFound();
      If the page also loads "related products", add  isHidden: false  to that query's where.

   b) Public product list API  (app/api/products/route.ts)
      Add  isHidden: false  to the where object of the findMany query.

4. Push:
   git add . && git commit -m "Add hide/show for products" && git push origin main2

How it works
- Admin > Products: each product has a Hide / Show button (eye icon). Hidden products are dimmed with an amber "Hidden" badge, and the header shows how many are hidden.
- Hidden products disappear from the store, search, category counts and the homepage Featured section. You can still edit them in admin, and show them again any time.
